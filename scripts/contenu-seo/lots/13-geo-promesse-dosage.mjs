/**
 * Lot 13 (04/12/2026) — GEO « perles de céramique » (audit du 04/12).
 *   patch      reglages : description du site sans « purifier » ; chaîne YouTube
 *              ajoutée aux profils de la marque (sameAs) ;
 *   brouillons FAQ collection « Les perles de céramique sont-elles un filtre ? »
 *              (la nuance que l'aperçu IA de Google reprend, dite sans inquiéter) ;
 *              article « Combien de perles de céramique par litre ? ».
 * Dosages : guide d'utilisation fourni avec nos perles (sources.mjs « guide ») ;
 * aucune source nouvelle. Le marchand relit et publie les deux brouillons.
 * Annulation du patch : appliquer.mjs … --annuler.
 */
import { brouillonArticle, tempsDeLecture } from '../redaction.mjs';
import { S, P, LIMITE, ENTRETIEN } from '../sources.mjs';

const YOUTUBE = 'https://www.youtube.com/@aimezlanature1873';
const AMAZON = 'https://www.amazon.fr/Aimez-Nature-Ecologique-Purificateur-Filtration/dp/B09J4Y2C1H';

export const patches = [
  {
    id: 'reglages',
    set: {
      description: 'Perles de Céramique EM® japonaises pour une eau du robinet bonne à boire, sans cartouche ni plastique.',
      profils: [AMAZON, YOUTUBE],
    },
    avant: {
      description: 'Perles de Céramique EM® japonaises pour purifier l\'eau du robinet naturellement.',
      profils: [AMAZON],
    },
  },
];

const faqFiltre = {
  _id: 'drafts.faq-collection-09',
  _type: 'faq',
  ordre: 9,
  page: 'collection',
  question: 'Les perles de céramique sont-elles un filtre ?',
  reponse: 'Non, et c’est voulu : elles ne retiennent rien et n’ont pas de cartouche à changer. Elles améliorent l’eau du robinet, déjà contrôlée et potable en France : moins de goût et d’odeur de chlore, moins de tartre dans les appareils. Pour une eau de source ou de puits, il faut un équipement de traitement prévu pour cet usage.',
};

const dosage = {
  slug: 'combien-de-perles-de-ceramique-par-litre',
  titre: 'Combien de perles de céramique par litre d’eau ?',
  titreCarte: 'Combien de perles de céramique par litre ?',
  libelleCourt: 'Dosage par litre',
  categorie: 'Guides',
  datePublication: '2026-12-04',
  extrait: '15 perles par litre, 30 minutes à une heure : le dosage des perles de céramique EM pour la carafe, la gourde, la bouilloire, le lave-vaisselle et le lave-linge.',
  chapo: 'La question revient dans presque tous les messages que nous recevons. La réponse tient en un chiffre, 15 perles par litre, et en un tableau pour les autres usages de la maison.',
  reponseCourte: 'Comptez 15 perles de céramique EM par litre d’eau : 15 pour une carafe d’un litre, 30 pour deux litres, 8 à 10 pour une gourde de 500 ml. Servez après 30 minutes à une heure et laissez les perles en place. Pour la bouilloire ou la cafetière, 25 perles suffisent.',
  metaTitle: 'Combien de perles de céramique par litre ? Le dosage',
  metaDescription: 'Combien de perles de céramique par litre d’eau ? 15 perles par litre, 30 minutes à une heure. Dosage pour carafe, gourde, bouilloire et lave-vaisselle.',
  sections: [
    {
      titre: 'La règle : 15 perles par litre',
      blocs: [
        'Le guide d’utilisation fourni avec nos perles retient 15 perles par litre d’eau de boisson. On les dépose au fond de la carafe, on remplit au robinet, et l’eau se sert 30 minutes à une heure plus tard.',
        'Les perles restent ensuite dans la carafe. Vous la remplissez comme d’habitude, sans rien ajouter : le même dosage sert pendant des mois.',
        LIMITE,
      ],
    },
    {
      titre: 'Le dosage, usage par usage',
      blocs: [
        '- Carafe d’un litre : 15 perles.',
        '- Carafe de deux litres : 30 perles.',
        '- Gourde de 500 ml : 8 à 10 perles ; 75 cl : 11 à 12 perles.',
        '- Fontaine ou bonbonne de 10 litres : 150 perles, soit un Pack 100 et un Pack 55.',
        '- Bouilloire ou cafetière : environ 25 perles, dans le réservoir.',
        '- Lave-vaisselle : 40 perles dans un filet, en permanence dans le panier à couverts.',
        '- Lave-linge : 50 perles dans un filet de lavage, directement dans le tambour.',
        '- Vase de fleurs : 10 à 15 perles.',
        'Le [Pack 55](' + P.pack55 + ') couvre une carafe de deux litres et la bouilloire. Le [Pack 100](' + P.pack100 + ') équipe aussi le lave-vaisselle, avec 30 perles pour la carafe, 25 pour la bouilloire et 40 pour le lave-vaisselle.',
      ],
    },
    {
      titre: 'Les erreurs qui faussent le résultat',
      blocs: [
        'La plus fréquente est de goûter trop tôt. Cinq minutes après le remplissage, l’eau a encore son goût de chlore : attendez au moins une demi-heure.',
        'La deuxième est de diviser le dosage entre trop de contenants. Mieux vaut une carafe bien dosée que trois carafes à cinq perles chacune.',
        'La troisième est d’oublier l’entretien : ' + ENTRETIEN + '. Tout est expliqué dans notre guide [entretenir ses perles de céramique](' + P.entretien + ').',
        'Pour la mise en route, le rinçage et le reste du mode d’emploi, voyez [comment ça marche](' + P.ccm + ').',
      ],
    },
  ],
  faq: [
    { question: 'Combien de perles pour une carafe de 2 litres ?', reponse: '30 perles de céramique EM, à raison de 15 par litre. Servez après 30 minutes à une heure et laissez les perles dans la carafe.' },
    { question: 'Combien de perles faut-il pour une gourde de 75 cl ?', reponse: '11 à 12 perles, toujours sur la base de 15 perles par litre. Pour une gourde de 500 ml, comptez 8 à 10 perles.' },
    { question: 'Combien de temps laisser les perles de céramique dans la carafe ?', reponse: 'En permanence. L’eau se sert 30 minutes à une heure après le remplissage, et les perles restent au fond de la carafe jusqu’à leur entretien, tous les 3 à 6 mois.' },
  ],
  sources: [S.guide, S.santeControle],
};

export const brouillons = [
  faqFiltre,
  brouillonArticle({ ...dosage, tempsLecture: tempsDeLecture(dosage) }),
];
