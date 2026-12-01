// @ts-check
/**
 * Signaux de spam dans le CONTENU d'un message de contact. Module PUR, testé
 * par tests/contact-spam.test.mjs.
 *
 * On ne supprime jamais un message sur ces signaux : un client peut écrire en
 * anglais ou coller deux liens. Le message part quand même, avec le sujet
 * préfixé « [Spam probable] », et le marchand le range par une règle de sa
 * messagerie. Seuls les signaux de ROBOT (piège, jeton) bloquent l'envoi.
 */

// Lien : protocole, « www. », ou domaine suivi d'un chemin sans protocole (« u.to/abc »,
// « telegra.ph/… »). Une adresse email (sans « / ») n'est pas un lien.
// Chaque alternative consomme le lien entier : un lien compte pour un.
const MOTIF_LIEN = String.raw`https?:\/\/\S+|\bwww\.\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,10}\/\S*`;
const LIENS = new RegExp(MOTIF_LIEN, 'gi');
const LIEN = new RegExp(MOTIF_LIEN, 'i');
const ALPHABET_ETRANGER = /[Ѐ-ӿ֐-׿؀-ۿ぀-ヿ一-鿿가-힯]/;
const VOCABULAIRE =
  /\b(seo|backlinks?|crypto(currency)?|bitcoin|casino|viagra|cialis|forex|loans?|guest ?posts?|first page of google|google ranking|rank(ing)? (higher|your)|web ?design(er|ing)?|lead generation|marketing agency|outsourc\w*|porn\w*|escort|unsubscribe)\b/i;
const MOTS_ANGLAIS = /\b(the|and|you|your|we|our|with|this|that|business|website|offer|services?|hello|hi|please|interested)\b/gi;
const MOTS_FRANCAIS = /\b(le|la|les|des|et|je|vous|nous|bonjour|merci|pour|est|une|perles?|commande|carafe)\b/i;

/**
 * @param {{ nom: string, message: string, commande?: string }} d
 * @returns {string[]} raisons (vide = message ordinaire)
 */
export function signauxSpam({ nom, message, commande = '' }) {
  const raisons = [];
  if ((message.match(LIENS) ?? []).length >= 2) raisons.push('liens');
  // « Ma commande » garde le droit à un lien : marqué si aucun vrai n° ALN-…
  else if (LIEN.test(message) && !/^ALN-/i.test(commande.trim())) raisons.push('lien');
  if (LIEN.test(nom) || /\.(com|net|org|ru|io|xyz|top|online|site|shop)\b/i.test(nom)) raisons.push('lien dans le nom');
  if (ALPHABET_ETRANGER.test(`${nom} ${message}`)) raisons.push('alphabet étranger');
  if (VOCABULAIRE.test(`${nom} ${message}`)) raisons.push('vocabulaire de spam');
  if ((message.match(MOTS_ANGLAIS) ?? []).length >= 4 && !MOTS_FRANCAIS.test(message)) raisons.push('message en anglais');
  return raisons;
}

/**
 * Refus VISIBLE (le client voit un message d'erreur et peut corriger) : ce que
 * les spams reçus le 01/12/2026 avaient en commun.
 *   - un lien dans le message, sauf pour « Ma commande » (lien de suivi, photo
 *     du colis) : nos clients n'en mettent presque jamais ;
 *   - le nom recopié dans « N° de commande » (robot qui remplit tous les champs).
 * @param {{ sujet: string, nom: string, commande: string, message: string }} d  sujet = clé (« commande »…)
 * @returns {'lien' | 'commande-nom' | null}
 */
export function refusContenu({ sujet, nom, commande, message }) {
  if (commande && commande.trim().toLowerCase() === nom.trim().toLowerCase()) return 'commande-nom';
  if (sujet !== 'commande' && LIEN.test(message)) return 'lien';
  return null;
}
