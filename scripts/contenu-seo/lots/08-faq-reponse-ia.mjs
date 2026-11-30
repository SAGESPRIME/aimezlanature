/**
 * Lot 8 (01/12/2026) — 3 questions FAQ de la page collection, pour la réponse IA de
 * Google sur « perles de céramique » (prix, où acheter, couleur). Brouillons : le
 * marchand relit et publie. Couleur : consigne du marchand « mettez que grise » ;
 * rien n'est affirmé sur les perles d'autres couleurs (pas de source).
 */
const faq = (n, question, reponse) => ({ _id: `drafts.faq-collection-0${n}`, _type: 'faq', ordre: n, page: 'collection', question, reponse });

export const brouillons = [
  faq(
    6,
    'Quel est le prix des perles de céramique EM ?',
    'Chez nous, le Pack 55 coûte 19,90 € et le Pack 100 29,90 €, soit environ 0,30 € la perle dans le Pack 100. Une carafe d’un litre demande 15 perles, et les perles se régénèrent par ébullition au lieu d’être remplacées : il n’y a ni cartouche ni abonnement à prévoir.'
  ),
  faq(
    7,
    'Où acheter des perles de céramique EM authentiques ?',
    'Sur notre site, ou chez un revendeur agréé EM. Nos perles sont fabriquées au Japon et nous les achetons en tant que revendeur agréé. Des billes de céramique sans EM se vendent sous des noms proches, sur les places de marché notamment : vérifiez l’origine japonaise et le revendeur avant d’acheter.'
  ),
  faq(
    8,
    'De quelle couleur sont les perles de céramique EM ?',
    'Nos perles de céramique EM sont grises. Ce sont de petites billes d’argile cuite, de la taille d’un pois, fabriquées au Japon avec les micro-organismes EM. Si l’on vous propose une autre couleur, demandez au vendeur le fabricant et l’origine des perles.'
  ),
];
