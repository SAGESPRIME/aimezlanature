// @ts-check
/**
 * Paiement intégré au site (Stripe Embedded Checkout, page /paiement/) ou page
 * Stripe hébergée : options communes aux paiements clients (/api/checkout) et
 * revendeurs (/api/pro/checkout). Module PUR, testé par tests/paiement-integre.test.mjs.
 *
 * Intégré seulement si le navigateur le demande ET si la clé PUBLIQUE
 * (STRIPE_PUBLISHABLE_KEY) est valide et du même mode (test / live) que la clé
 * secrète : sinon page hébergée, comme avant — jamais de paiement cassé.
 */

/** @param {string} k */
const modeCle = (k) => (/_live_/.test(k) ? 'live' : /_test_/.test(k) ? 'test' : '?');

/**
 * @param {URLSearchParams} form  paramètres de la session Stripe en construction
 * @param {{ demande: boolean, cleSecrete: string, clePublique?: string, origine: string, annulation: string }} o
 * @returns {{ integre: boolean, clePublique: string }}
 */
export function optionsPaiement(form, { demande, cleSecrete, clePublique = '', origine, annulation }) {
  const retour = `${origine}/commande-confirmee/?session_id={CHECKOUT_SESSION_ID}`;
  const integre =
    demande === true &&
    /^pk_(live|test)_[A-Za-z0-9]+$/.test(clePublique) &&
    modeCle(clePublique) === modeCle(cleSecrete);
  if (integre) {
    form.set('ui_mode', 'embedded');
    form.set('return_url', retour);
  } else {
    form.set('success_url', retour);
    form.set('cancel_url', `${origine}${annulation}`);
  }
  // Carte bancaire uniquement (choix du marchand) : saisie, Apple Pay ou
  // Google Pay (cartes enregistrées dans le téléphone). Ni Link, ni Bancontact,
  // ni EPS, quels que soient les réglages du tableau de bord Stripe.
  form.set('payment_method_types[0]', 'card');
  // Link (paiement en 1 clic de Stripe) est rattaché à la carte : il faut le
  // masquer explicitement, sinon son bouton vert s'affiche en tête du formulaire.
  form.set('wallet_options[link][display]', 'never');
  // Pas d'adresse de facturation obligatoire : Stripe ne la demande que si le
  // moyen de paiement l'exige (un bloc de champs de moins pour le client).
  return { integre, clePublique: integre ? clePublique : '' };
}
