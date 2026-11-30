import type { APIRoute } from 'astro';
import { CHAMP_PIEGE, CHAMP_HORODATAGE, envoiTropRapide } from '../../lib/antispam';
import { verifierLimite, PLAFONDS } from '../../lib/rateLimit';
import { envoyerEmail, echapperHtml, EMAIL_MARCHAND } from '../../lib/email';

export const prerender = false;

/**
 * Formulaire de contact (/contact/) → email à contact@aimezlanature.fr, avec
 * l'adresse du client en « Répondre à » : le marchand répond depuis sa boîte.
 * Formulaire HTML natif (fonctionne sans JavaScript : redirection 303), amélioré
 * par public/js/contact.js (envoi sans rechargement, réponse JSON).
 * Protections : piège + délai (lib/antispam), limite de débit, contrôle
 * d'origine d'Astro, champs bornés, rien n'est stocké.
 */
export const SUJETS: Record<string, string> = {
  produit: 'Question sur nos produits',
  commande: 'Ma commande',
  revendeur: 'Professionnels et revendeurs',
  autre: 'Autre demande',
};
const LIMITES: Record<string, number> = { nom: 80, email: 120, sujet: 20, commande: 30, message: 3000 };

function lire(form: FormData, nom: string): string {
  const brut = form.get(nom);
  return typeof brut === 'string' ? brut.trim().slice(0, LIMITES[nom] ?? 200) : '';
}

function pageErreur(message: string, status: number): Response {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Message non envoyé</title></head>
<body><h1>Votre message n'a pas pu être envoyé</h1><p>${echapperHtml(message)}</p>
<p>Écrivez-nous directement à <a href="mailto:${EMAIL_MARCHAND}">${EMAIL_MARCHAND}</a>.</p>
<p><a href="/contact/">Revenir au formulaire</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

export const POST: APIRoute = async ({ request }) => {
  const veutJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reussite = () =>
    veutJson
      ? new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } })
      : new Response(null, { status: 303, headers: { Location: '/contact/merci/' } });
  const echec = (message: string, status: number) =>
    veutJson
      ? new Response(JSON.stringify({ error: message }), { status, headers: { 'Content-Type': 'application/json' } })
      : pageErreur(message, status);

  const limite = verifierLimite(request, 'contact', PLAFONDS.formulaire.max, PLAFONDS.formulaire.fenetreS);
  if (!limite.autorise) return echec('Trop de messages envoyés. Merci de réessayer dans un instant.', 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return echec('Formulaire illisible.', 400);
  }
  // Robot : on fait comme si tout allait bien, sans rien envoyer.
  if (lire(form, CHAMP_PIEGE)) return reussite();
  if (envoiTropRapide(lire(form, CHAMP_HORODATAGE))) return echec('Formulaire envoyé trop vite. Merci de réessayer.', 400);

  const d = {
    nom: lire(form, 'nom'),
    email: lire(form, 'email'),
    sujet: SUJETS[lire(form, 'sujet')] ?? SUJETS.autre,
    commande: lire(form, 'commande'),
    message: lire(form, 'message'),
  };
  if (!d.nom || !d.email || !d.message) return echec('Merci de remplir votre nom, votre email et votre message.', 400);
  if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(d.email)) return echec('Adresse email invalide.', 400);
  if (d.message.length < 10) return echec('Votre message est un peu court : pouvez-vous préciser votre demande ?', 400);

  const lignes: [string, string][] = [
    ['Nom', d.nom],
    ['Email', d.email],
    ['Sujet', d.sujet],
    ['N° de commande', d.commande || '—'],
    ['Message', d.message],
  ];
  const envoi = await envoyerEmail({
    to: EMAIL_MARCHAND,
    replyTo: d.email,
    subject: `Contact site — ${d.sujet} — ${d.nom}`.replace(/[\r\n\t]+/g, ' '),
    text: lignes.map(([k, v]) => `${k} : ${v}`).join('\n') + '\n\nRépondez directement à cet email : la réponse part au client.',
    html: `<h2>Nouveau message depuis le site</h2><table cellpadding="6">${lignes
      .map(([k, v]) => `<tr><td valign="top"><strong>${echapperHtml(k)}</strong></td><td>${echapperHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table><p>Répondez directement à cet email : la réponse part au client.</p>`,
  });
  if (!envoi.ok) {
    return envoi.raison === 'config'
      ? echec("Notre service d'envoi n'est pas encore activé.", 503)
      : echec("L'envoi a échoué.", 502);
  }
  return reussite();
};
