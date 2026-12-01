// @ts-check
/**
 * Jeton anti-robot des formulaires publics (contact). Module PUR, testé par
 * tests/contact-spam.test.mjs.
 *
 * La page du formulaire est statique : le serveur ne peut pas y écrire un
 * jeton. Le script de la page le demande donc à /api/formulaire/jeton et le
 * renvoie avec le message. Un robot qui poste directement sur /api/contact,
 * sans charger la page, n'a pas de jeton valide : il ne peut pas le fabriquer
 * (HMAC-SHA256 avec PRO_SECRET) ni le réutiliser au-delà de sa durée.
 * L'âge minimal remplace l'horodatage posé par le navigateur, falsifiable.
 *
 * Séparation de domaine : la signature porte sur « formulaire: » + contenu, et
 * le contenu n'a pas la forme d'un jeton revendeur (src/data/jeton-pro.mjs) :
 * aucun des deux jetons ne peut servir à la place de l'autre.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

/** Durée de validité : une page restée ouverte une journée reste utilisable. */
export const DUREE_JETON_MS = 24 * 3600 * 1000;
/** En dessous de ce délai entre l'ouverture de la page et l'envoi : un script. */
export const AGE_MINIMUM_MS = 3000;

/** @param {string} corps @param {string} secret */
const signer = (corps, secret) => createHmac('sha256', secret).update(`formulaire:${corps}`).digest('base64url');

/** @param {string | undefined} secret */
export const secretUtilisable = (secret) => typeof secret === 'string' && secret.length >= 32;

/**
 * @param {string} secret
 * @param {number} [maintenant]
 */
export function signerJetonFormulaire(secret, maintenant = Date.now()) {
  if (!secretUtilisable(secret)) throw new Error('PRO_SECRET absent ou trop court (32 caractères minimum).');
  const corps = Buffer.from(JSON.stringify({ t: 'formulaire', iat: maintenant }), 'utf8').toString('base64url');
  return `${corps}.${signer(corps, secret)}`;
}

/**
 * @param {string | undefined | null} jeton
 * @param {string} secret
 * @param {number} [maintenant]
 * @returns {'ok' | 'absent' | 'invalide' | 'expire' | 'trop-rapide'}
 */
export function verifierJetonFormulaire(jeton, secret, maintenant = Date.now()) {
  if (!jeton) return 'absent';
  if (!secretUtilisable(secret) || jeton.length > 400) return 'invalide';
  const [corps, sig, ...reste] = jeton.split('.');
  if (!corps || !sig || reste.length > 0) return 'invalide';
  const attendu = Buffer.from(signer(corps, secret));
  const recu = Buffer.from(sig);
  if (attendu.length !== recu.length || !timingSafeEqual(attendu, recu)) return 'invalide';
  try {
    const d = JSON.parse(Buffer.from(corps, 'base64url').toString('utf8'));
    if (d?.t !== 'formulaire' || typeof d.iat !== 'number') return 'invalide';
    if (maintenant - d.iat > DUREE_JETON_MS) return 'expire';
    if (maintenant - d.iat < AGE_MINIMUM_MS) return 'trop-rapide';
    return 'ok';
  } catch {
    return 'invalide';
  }
}
