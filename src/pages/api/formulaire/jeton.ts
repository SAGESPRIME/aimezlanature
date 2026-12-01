import type { APIRoute } from 'astro';
import { signerJetonFormulaire, secretUtilisable } from '../../../data/jeton-formulaire.mjs';
import { verifierLimite, reponseTropDAppels } from '../../../lib/rateLimit';

export const prerender = false;

/**
 * Jeton anti-robot demandé par le script du formulaire de contact
 * (src/data/jeton-formulaire.mjs). Sans PRO_SECRET, renvoie `null` : le
 * formulaire fonctionne alors sans ce contrôle (journal d'avertissement côté
 * /api/contact), plutôt que de bloquer les clients.
 */
export const GET: APIRoute = ({ request }) => {
  const limite = verifierLimite(request, 'jeton-formulaire', 30, 60);
  if (!limite.autorise) return reponseTropDAppels(limite.attendreS);
  const secret = process.env.PRO_SECRET ?? '';
  const jeton = secretUtilisable(secret) ? signerJetonFormulaire(secret) : null;
  return new Response(JSON.stringify({ jeton }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};
