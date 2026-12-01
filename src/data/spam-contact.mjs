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

const LIENS = /https?:\/\/|\bwww\./gi;
const LIEN = /https?:\/\/|\bwww\./i;
const ALPHABET_ETRANGER = /[Ѐ-ӿ֐-׿؀-ۿ぀-ヿ一-鿿가-힯]/;
const VOCABULAIRE =
  /\b(seo|backlinks?|crypto(currency)?|bitcoin|casino|viagra|cialis|forex|loans?|guest ?posts?|first page of google|google ranking|rank(ing)? (higher|your)|web ?design(er|ing)?|lead generation|marketing agency|outsourc\w*|porn\w*|escort|unsubscribe)\b/i;
const MOTS_ANGLAIS = /\b(the|and|you|your|we|our|with|this|that|business|website|offer|services?|hello|hi|please|interested)\b/gi;
const MOTS_FRANCAIS = /\b(le|la|les|des|et|je|vous|nous|bonjour|merci|pour|est|une|perles?|commande|carafe)\b/i;

/**
 * @param {{ nom: string, message: string }} d
 * @returns {string[]} raisons (vide = message ordinaire)
 */
export function signauxSpam({ nom, message }) {
  const raisons = [];
  if ((message.match(LIENS) ?? []).length >= 2) raisons.push('liens');
  if (LIEN.test(nom) || /\.(com|net|org|ru|io|xyz|top|online|site|shop)\b/i.test(nom)) raisons.push('lien dans le nom');
  if (ALPHABET_ETRANGER.test(`${nom} ${message}`)) raisons.push('alphabet étranger');
  if (VOCABULAIRE.test(`${nom} ${message}`)) raisons.push('vocabulaire de spam');
  if ((message.match(MOTS_ANGLAIS) ?? []).length >= 4 && !MOTS_FRANCAIS.test(message)) raisons.push('message en anglais');
  return raisons;
}
