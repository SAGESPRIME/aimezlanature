/**
 * Lot 10 (01/12/2026) — « eau dynamisée » et fiches produit orientées conversion.
 *
 *   brouillon  article eau-dynamisee-perles-de-ceramique (relu puis publié par le marchand)
 *   patches    descriptions des 4 produits (scène d'usage en tête, effets attribués
 *              au fabricant, plus de « Véritable » ni d'« eau purifiée ») ;
 *              une question « dynamiser son eau » sur les Packs 55 et 100 ;
 *              méta-description du Pack 55 sans « Purifie l'eau » ;
 *              seed aligné sur les méta-titres et descriptions déjà corrigés dans Sanity.
 *
 * Le texte source du marchand (« dynamiser l'eau avec l'argile ») annonçait une
 * eau « restructurée », des « fréquences » et une « meilleure hydratation
 * cellulaire » : non prouvé (le texte le disait lui-même) et sans source lisible.
 * On ne garde que le mot recherché et l'effet documenté par le fabricant (le goût).
 * Sources : uniquement celles déjà lues (sources.mjs). Écrit avec les skills
 * ecriture-blog et copywriting ; `npm run check:style` bloque le brouillon s'il
 * n'est pas propre. Annulation des patches : appliquer.mjs … --annuler.
 */
import { readFileSync } from 'node:fs';
import { brouillonArticle, tempsDeLecture } from '../redaction.mjs';
import { S, P, LIMITE, ENTRETIEN } from '../sources.mjs';

const DATE = '2026-12-01';
const ORIGINE = '/blog/origine-perles-de-ceramique-em/';

const eauDynamisee = {
  slug: 'eau-dynamisee-perles-de-ceramique',
  titre: 'Eau dynamisée : ce que les perles de céramique changent dans la carafe',
  titreCarte: 'Eau dynamisée : ce que font les perles de céramique',
  libelleCourt: 'Eau dynamisée',
  categorie: 'Science',
  datePublication: DATE,
  extrait: 'D’où vient l’expression « eau dynamisée », ce que l’on remarque dans la carafe, et comment dynamiser son eau avec des perles de céramique EM.',
  chapo: '« Eau dynamisée » : l’expression revient dès qu’on parle de perles de céramique. Derrière le mot, il y a un geste très simple, et un effet que chacun peut juger au premier verre.',
  reponseCourte: '« Eau dynamisée » est le nom courant de l’eau du robinet dans laquelle on a déposé des perles d’argile EM. Selon le fabricant, le goût et l’odeur de chlore s’atténuent. Le geste : 15 perles par litre, 30 minutes à une heure avant de boire, et une ébullition des perles tous les 3 à 6 mois.',
  metaTitle: 'Eau dynamisée : le guide des perles de céramique EM',
  metaDescription: 'Eau dynamisée avec des perles de céramique EM : d’où vient le terme, ce que l’on remarque dans la carafe, et le geste pas à pas (15 perles par litre).',
  sections: [
    {
      titre: 'D’où vient l’expression « eau dynamisée »',
      blocs: [
        'Le mot vient du vocabulaire du bien-être. Dans les magasins bio et sur les forums, on parle d’eau dynamisée pour l’eau du robinet dans laquelle on a mis des perles de céramique EM, ou d’autres objets en argile.',
        'Les perles, elles, ont une histoire précise. Elles associent de l’argile cuite et les micro-organismes EM, mis au point en 1982 par le Professeur Teruo Higa, agronome à l’Université des Ryukyus, à Okinawa. Nous racontons cette histoire dans [d’où viennent les perles de céramique EM](' + ORIGINE + ').',
        'Nous employons le mot parce que c’est celui que vous tapez dans les moteurs de recherche. Dans cet article, nous nous en tenons à ce qui se voit et se goûte.',
      ],
    },
    {
      titre: 'Ce que vous remarquerez dans votre carafe',
      blocs: [
        'Selon le guide du fabricant, les perles atténuent le goût et l’odeur de chlore de l’eau du robinet, et limitent les dépôts de calcaire dans la bouilloire ou la cafetière. C’est aussi ce que nos clients décrivent le plus souvent dans leurs avis : une eau plus agréable, qu’on se sert sans y penser.',
        'Le goût de chlore, lui, est normal. Le chlore est ajouté en petite quantité pour que l’eau reste de qualité tout au long du réseau, jusqu’à votre robinet. Nous expliquons d’où vient ce goût, et comment l’atténuer, dans notre guide sur [le goût de chlore de l’eau du robinet](' + P.chlore + ').',
        LIMITE,
      ],
    },
    {
      titre: 'Et l’hydratation ?',
      blocs: [
        'Une eau agréable donne envie d’en boire, et c’est déjà beaucoup. L’EFSA considère comme adéquat un apport total en eau de 2 litres par jour pour une femme et de 2,5 litres pour un homme, aliments compris. Le détail est dans notre article [combien d’eau boire par jour](' + P.hydratation + ').',
        'Vous lirez parfois que les perles transforment l’eau en profondeur. Aucune étude publiée ne le confirme, et nous ne le promettons pas. Notre expérience est plus terre à terre : une carafe au goût agréable se vide plus vite.',
      ],
    },
    {
      titre: 'Dynamiser son eau avec des perles, pas à pas',
      blocs: [
        '1. Déposez 15 perles par litre au fond de la carafe : 30 perles pour une carafe de 2 litres, 8 à 10 pour une gourde de 500 ml.',
        '2. Remplissez au robinet et attendez 30 minutes à une heure avant de servir.',
        '3. Laissez les perles en place : vous remplissez la carafe comme d’habitude.',
        '4. Pour l’entretien, ' + ENTRETIEN + '.',
        'La première mise en route est détaillée dans [comment ça marche](' + P.ccm + '). Pour une carafe et une bouilloire, le [Pack 55](' + P.pack55 + ') suffit ; le [Pack 100](' + P.pack100 + ') équipe aussi le lave-vaisselle, avec 40 perles dans le panier à couverts.',
      ],
    },
  ],
  faq: [
    { question: 'Qu’est-ce qu’une eau dynamisée ?', reponse: 'C’est le nom courant de l’eau du robinet dans laquelle on a déposé des perles de céramique EM ou d’autres objets en argile. Selon le guide du fabricant des perles EM, le goût et l’odeur de chlore s’atténuent.' },
    { question: 'Combien de temps faut-il pour dynamiser son eau avec des perles ?', reponse: 'Comptez 30 minutes à une heure après avoir rempli la carafe, avec 15 perles par litre, selon le guide du fabricant. Les perles restent ensuite dans la carafe.' },
    { question: 'Peut-on dynamiser l’eau d’une gourde ?', reponse: 'Oui : 8 à 10 perles suffisent pour une gourde de 500 ml, à raison de 15 perles par litre. Notre Gourde Écologique en verre a un compartiment prévu pour elles.' },
  ],
  sources: [S.higa, S.emro, S.guide, S.ansesChlore, S.efsa],
};

export const brouillons = [{ ...eauDynamisee, tempsLecture: tempsDeLecture(eauDynamisee) }].map(brouillonArticle);

// ── Fiches produit ──────────────────────────────────────────────────────────

const desc = (...paragraphes) => paragraphes.join('\n\n');

/** Valeurs actuelles (Sanity = seed), pour vérifier et pouvoir annuler. */
const AVANT = {
  'produit-pack-55-perles': desc(
    "Le Pack 55 Perles de Céramique EM® est notre format d'entrée, conçu pour une carafe de 1,5 à 2 litres, une bouilloire, une machine à café ou à thé. C'est le choix idéal pour découvrir les perles ou équiper les usages quotidiens d'une personne ou d'un couple.",
    "Fabriquées au Japon selon le procédé EM® original (Effective Microorganisms), ces perles d'argile naturelle agissent sans produit chimique pour améliorer le goût de l'eau du robinet, réduire la sensation de chlore et limiter les dépôts calcaires sur vos appareils. Utilisées comme billes anti calcaire dans la bouilloire, elles réduisent visiblement le tartre sur la résistance.",
    'Conditionnées dans un emballage biodégradable avec sachet coton BIO, les 55 perles se glissent dans votre carafe ou directement dans le réservoir d\'eau de votre cafetière ou machine à thé.',
    'Entretien simple : ébullition 10 à 15 minutes tous les 3 à 6 mois.',
  ),
  'produit-pack-100-perles': desc(
    "Le Pack 100 Perles de Céramique EM® est notre best-seller — le format famille qui couvre toutes les utilisations à la maison : carafe, bouilloire et cafetière pour l'eau de boisson, puis lave-vaisselle, machine à laver, bonbonne, vase ou bassine. C'est aussi le choix le plus économique : le coût par perle est le plus bas de la gamme, et c'est notre produit le mieux noté (4,94/5 sur 51 avis).",
    "100 perles d'argile japonaise enrichies en EM® (Micro-organismes Efficaces) pour traiter de grands volumes d'eau. Véritable anti-calcaire naturel pour le lave-vaisselle et la machine à laver, elles réduisent aussi le chlore et améliorent le goût — testées et plébiscitées avec une note de 4,94/5 sur 51 avis clients vérifiés.",
    'Idéal pour les foyers de 3 personnes et plus, les adeptes du zéro déchet souhaitant supprimer totalement les bouteilles plastique, ou pour équiper plusieurs usages simultanément.',
    'Emballage : tube biodégradable + sachet coton BIO. Régénération : ébullition 10-15 min tous les 3-6 mois.',
  ),
  'produit-pack-gourde-ceramique-em': desc(
    'Le Pack Gourde regroupe notre Pack 100 Perles de Céramique EM® et la Gourde Écologique en verre double paroi conçue pour accueillir les perles. Le duo parfait pour boire une eau purifiée, sans plastique, à la maison comme en déplacement.',
    'La gourde de 500 ml est en verre borosilicate double paroi, sans plastique au contact de l\'eau, avec un compartiment intégré qui reçoit directement les perles. Plus besoin de cartouche à remplacer : les perles se régénèrent par simple ébullition.',
    'Avec 100 perles, vous équipez la gourde et gardez de quoi traiter une carafe, une bouilloire ou un lave-vaisselle en parallèle. C\'est la formule la plus complète de la gamme.',
    'Emballage biodégradable, sans plastique.',
  ),
  'produit-gourde-ecologique': desc(
    'La Gourde Écologique de 500 ml est pensée pour emporter votre eau purifiée partout : au bureau, en voyage, au sport. Elle est livrée avec des Perles de Céramique EM® logées dans son compartiment intégré.',
    'Le corps est en verre borosilicate double paroi : aucun plastique au contact de l\'eau, pas de goût parasite, et une paroi isolante qui garde la boisson à température plus longtemps. Le bouchon et la base sont protégés par un revêtement antidérapant.',
    'Le compartiment inférieur reçoit les perles et les maintient en place quand vous buvez. Comme pour tous nos formats, les perles se régénèrent par ébullition de 10 à 15 minutes tous les 3 à 6 mois — rien à racheter.',
    'Vous avez déjà des perles ? Cette gourde seule vous suffit. Sinon, le Pack Gourde ajoute 100 perles pour équiper aussi votre carafe ou votre bouilloire.',
  ),
};

const APRES = {
  'produit-pack-55-perles': desc(
    "Le soir, vous remplissez la carafe au robinet et vous y glissez 30 perles. Au petit-déjeuner, l'eau se sert fraîche, avec un goût de chlore atténué selon le fabricant. Le Pack 55 est notre format d'entrée : 30 perles pour une carafe de 2 litres, 25 pour la bouilloire ou la cafetière.",
    "Ces perles d'argile sont fabriquées au Japon selon le procédé EM® original du Pr Teruo Higa. Le fabricant leur attribue trois effets sur l'eau du robinet : moins de goût et d'odeur de chlore, un goût plus rond, moins de dépôts de calcaire dans les appareils. C'est le pack pour découvrir les perles, seul ou à deux.",
    "Les 55 perles arrivent dans un tube biodégradable, avec un sachet en coton BIO et le guide d'utilisation.",
    "Entretien : une ébullition de 10 à 15 minutes tous les 3 à 6 mois. Plus de 10 ans d'usage selon le fabricant.",
  ),
  'produit-pack-100-perles': desc(
    'Une carafe sur la table, la bouilloire, le lave-vaisselle : avec 100 perles, toute la maison est équipée en une fois. Une répartition courante : 30 perles dans une carafe de 2 litres, 25 dans la bouilloire et 40 dans le lave-vaisselle.',
    "C'est notre best-seller, et le prix par perle le plus bas de la gamme. Les perles sont fabriquées au Japon selon le procédé EM® original. Le fabricant leur attribue trois effets sur l'eau : moins de goût et d'odeur de chlore, un goût plus rond, moins de calcaire dans la bouilloire, le lave-vaisselle et la machine à laver.",
    "Pour un foyer de 3 personnes et plus, ou pour qui veut arrêter l'eau en bouteille pour de bon. Tube biodégradable, sachet en coton BIO et guide d'utilisation.",
    'Entretien : une ébullition de 10 à 15 minutes tous les 3 à 6 mois.',
  ),
  'produit-pack-gourde-ceramique-em': desc(
    'Au bureau, en randonnée, dans le train : la gourde part avec vous, ses perles dans leur compartiment, et se remplit au premier robinet venu. Le Pack Gourde réunit la Gourde Écologique en verre et 100 Perles de Céramique EM®.',
    "La gourde de 500 ml est en verre borosilicate double paroi, sans plastique au contact de l'eau. Son compartiment intégré reçoit directement les perles, qui se régénèrent par simple ébullition : il n'y a aucune cartouche à racheter.",
    "Avec 100 perles, vous équipez la gourde (8 à 10 perles) et il en reste pour la carafe, la bouilloire ou le lave-vaisselle. C'est la formule la plus complète de la gamme.",
    'Emballage biodégradable, sans plastique.',
  ),
  'produit-gourde-ecologique': desc(
    "La Gourde Écologique de 500 ml est pensée pour emporter l'eau du robinet partout : au bureau, en voyage, au sport. Elle est livrée avec des Perles de Céramique EM® logées dans son compartiment intégré.",
    "Le corps est en verre borosilicate double paroi : aucun plastique au contact de l'eau, pas de goût parasite, et une paroi isolante qui garde la boisson à température plus longtemps. Le bouchon et la base sont protégés par un revêtement antidérapant.",
    'Le compartiment inférieur reçoit les perles et les maintient en place quand vous buvez. Comme pour tous nos formats, les perles se régénèrent par ébullition de 10 à 15 minutes tous les 3 à 6 mois : rien à racheter.',
    'Vous avez déjà des perles ? Cette gourde seule vous suffit. Sinon, le Pack Gourde ajoute 100 perles pour équiper aussi votre carafe ou votre bouilloire.',
  ),
};

const descriptions = Object.keys(APRES).map((id) => ({ id, set: { description: APRES[id] }, avant: { description: AVANT[id] } }));

// Méta-titres et descriptions : déjà corrigés dans Sanity le 25/11 (règle de
// livraison au poids), restés anciens dans le seed. Sanity est déjà à jour
// (patch ignoré), le seed est aligné.
const METAS_SANITY = {
  'produit-pack-55-perles': ['Perles de Céramique EM® Pack 55 | Aimez la Nature', '55 Perles de Céramique EM® japonaises : note 4,91/5. Idéal carafe 2 L, bouilloire, cafetière. Purifie l\'eau naturellement. Livraison 4,90 €.'],
  'produit-pack-100-perles': ['Perles de Céramique EM® Pack 100 | Aimez la Nature', '100 Perles de Céramique EM® japonaises, note 4,94/5. Lave-vaisselle, machine à laver, bonbonne. Meilleur rapport qualité/prix. Livraison offerte.'],
  'produit-pack-gourde-ceramique-em': ['Pack Gourde + 100 Perles de Céramique EM® | Aimez la Nature', 'Gourde écologique 500 ml en verre + 100 Perles de Céramique EM® japonaises. Eau pure en déplacement, zéro plastique. Livraison offerte.'],
  'produit-gourde-ecologique': ['Gourde Écologique 500 ml avec Perles de Céramique EM®', 'Gourde 500 ml en verre double paroi avec Perles de Céramique EM®. Zéro plastique au contact de l\'eau, perles régénérables. Livraison 4,90 €.'],
};
const metasSeed = Object.entries(METAS_SANITY).map(([id, [metaTitle, metaDescription]]) => ({ id, set: { metaTitle, metaDescription } }));

const metaPack55 = {
  id: 'produit-pack-55-perles',
  set: { metaDescription: '55 Perles de Céramique EM® japonaises : note 4,91/5. Pour une carafe de 2 L et la bouilloire ou la cafetière. Livraison 4,90 €.' },
  avant: { metaDescription: METAS_SANITY['produit-pack-55-perles'][1] },
};

// Une question « dynamiser son eau » (expression recherchée) sur les Packs 55 et 100,
// ajoutée à la fin des questions existantes (inchangées).
const dynamiser = {
  'produit-pack-55-perles': {
    _key: 'dynamiser-pack-55',
    _type: 'questionReponse',
    question: 'Comment dynamiser son eau avec le Pack 55 ?',
    reponse: "« Dynamiser son eau », c'est le nom courant de ce geste : 30 perles dans une carafe de 2 litres, 30 minutes avant de servir. Selon le fabricant, le goût et l'odeur de chlore s'atténuent. Les perles s'utilisent avec l'eau du robinet, contrôlée et potable en France.",
  },
  'produit-pack-100-perles': {
    _key: 'dynamiser-pack-100',
    _type: 'questionReponse',
    question: "Comment dynamiser l'eau de toute la maison avec le Pack 100 ?",
    reponse: "C'est le même geste partout : 15 perles par litre et 30 minutes d'attente pour la carafe, 25 perles dans la bouilloire, 40 dans le lave-vaisselle. Selon le fabricant, le goût et l'odeur de chlore s'atténuent et le tartre se dépose moins. Les perles s'utilisent avec l'eau du robinet, contrôlée et potable en France.",
  },
};
/**
 * Les questions actuelles sont relues dans le seed au chargement du lot (identiques
 * à Sanity, vérifié le 01/12) : « avant » = liste actuelle, « set » = liste + 1.
 */
const seed = readFileSync(new URL('../../../contenu/seed.ndjson', import.meta.url), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
// Ordre des clés de Sanity (_key, _type, question, reponse) : appliquer.mjs compare en JSON.
const ordonner = ({ _key, _type, question, reponse }) => ({ _key, _type, question, reponse });
const questionsActuelles = (id) => seed.find((d) => d._id === id).questions.filter((q) => q._key !== dynamiser[id]._key).map(ordonner);
const questions = Object.keys(dynamiser).map((id) => {
  const avant = questionsActuelles(id);
  return { id, set: { questions: [...avant, dynamiser[id]] }, avant: { questions: avant } };
});

export const patches = [...metasSeed, metaPack55, ...descriptions, ...questions];
