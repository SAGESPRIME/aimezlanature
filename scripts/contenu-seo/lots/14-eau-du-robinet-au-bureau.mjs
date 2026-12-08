/**
 * Lot 14 (08/12/2026) — article « Boire l'eau du robinet au bureau », en brouillon.
 * Sujet 3 du plan de visibilité (docs/visibilite/contenus-a-valider.md, section 5),
 * validé par le marchand. Écrit avec le skill ecriture-blog ; sources déjà lues
 * (sources.mjs) ; aucun effet santé, effets des perles attribués au fabricant.
 * Le marchand relit et publie dans le Studio.
 */
import { brouillonArticle, tempsDeLecture } from '../redaction.mjs';
import { S, P, LIMITE, ENTRETIEN } from '../sources.mjs';

const DOSAGE = '/blog/combien-de-perles-de-ceramique-par-litre/';

const bureau = {
  slug: 'eau-du-robinet-au-bureau',
  titre: 'Boire l’eau du robinet au bureau : l’équipement simple',
  titreCarte: 'Boire l’eau du robinet au bureau',
  libelleCourt: 'Eau au bureau',
  categorie: 'Usages',
  datePublication: '2026-12-08',
  extrait: 'Une gourde, une carafe et quelques gestes : comment remplacer les bouteilles d’eau au bureau par l’eau du robinet, sans contrainte.',
  chapo: 'Au bureau, la bouteille d’eau est souvent un réflexe d’achat plus qu’un choix. Avec une gourde, une carafe partagée et deux ou trois habitudes, l’eau du robinet prend facilement sa place.',
  reponseCourte: 'Pour boire l’eau du robinet au bureau, il suffit d’une gourde en verre ou en inox et, si possible, d’une carafe partagée remplie chaque matin. Contre le goût de chlore, laissez la carafe ouverte au frais ou ajoutez 15 perles de céramique EM par litre. Rincez la gourde chaque soir.',
  metaTitle: 'Boire l’eau du robinet au bureau : l’équipement simple',
  metaDescription: 'Gourde, carafe partagée, goût de chlore, entretien : comment remplacer les bouteilles d’eau au bureau par l’eau du robinet, sans contrainte.',
  sections: [
    {
      titre: 'Ce qu’il faut pour commencer',
      blocs: [
        'Une gourde personnelle suffit pour démarrer. Choisissez-la en verre ou en inox : l’Anses recommande ces matériaux pour conserver l’eau du robinet, et ils ne gardent pas les odeurs. Une contenance de 500 ml tient dans un sac et sur un coin de bureau.',
        'Si l’équipe est partante, une carafe en verre posée dans la salle de pause change beaucoup de choses. Elle se remplit le matin, se finit dans la journée, et personne ne va plus chercher de pack au supermarché.',
        'Pour comparer les gourdes, du simple contenant au modèle à filtre, nous avons écrit un guide sur [la gourde filtrante](' + P.gourdeFiltrante + ').',
      ],
    },
    {
      titre: 'Où remplir, et à quel moment',
      blocs: [
        'Le robinet de la kitchenette fait très bien l’affaire. L’eau du robinet est contrôlée en France par l’exploitant du réseau et par les Agences régionales de santé, avec des résultats publics commune par commune. ' + LIMITE,
        'Le meilleur moment pour remplir, c’est le matin en arrivant : l’eau a le temps de se mettre à température, et la gourde est prête pour la première réunion. En fin de journée, videz ce qui reste plutôt que de le garder pour le lendemain.',
      ],
    },
    {
      titre: 'Le goût de chlore, au bureau aussi',
      blocs: [
        'C’est souvent lui qui fait revenir aux bouteilles. Le chlore est ajouté en petite quantité pour que l’eau reste de qualité jusqu’au robinet, et son goût s’atténue si l’on laisse la carafe ouverte quelques heures, idéalement au réfrigérateur de la salle de pause.',
        'Certains ajoutent des perles de céramique EM dans la carafe ou dans leur gourde. Selon le guide du fabricant, elles atténuent le goût et l’odeur de chlore : comptez 15 perles par litre et 30 minutes à une heure avant de servir. Le détail par contenant est dans notre article sur [le dosage des perles](' + DOSAGE + ').',
        'Pour une gourde de 500 ml, 8 à 10 perles suffisent. Notre [Gourde Écologique](' + P.gourde + ') a un compartiment au fond qui les garde en place quand on boit.',
      ],
    },
    {
      titre: 'L’entretien, sans y penser',
      blocs: [
        'Une gourde se rince chaque soir et se lave à l’eau tiède savonneuse une ou deux fois par semaine. Si elle contient des perles, retirez-les avant le lavage : un reste de savon donne un goût à l’eau.',
        'Les perles, elles, demandent peu : ' + ENTRETIEN + '. Une casserole d’eau à la maison suffit, pas besoin de le faire au bureau.',
        'La carafe partagée se lave comme la vaisselle de la salle de pause. Le plus simple est de désigner un jour fixe dans la semaine, par exemple le lundi matin.',
      ],
    },
    {
      titre: 'Ce que l’équipe y gagne',
      blocs: [
        'Moins de packs à porter depuis la voiture, moins de bouteilles vides dans la poubelle de tri, et un budget d’achat d’eau qui disparaît. Nous avons fait le calcul pour un foyer dans [notre comparatif bouteille et robinet](' + P.ecologique + ') ; au bureau, la logique est la même, multipliée par le nombre de personnes.',
        'Le changement prend en général une à deux semaines. Passé ce délai, la carafe du matin devient une habitude comme une autre.',
      ],
    },
  ],
  faq: [
    { question: 'Peut-on boire l’eau du robinet au bureau ?', reponse: 'Oui. En France, l’eau du robinet est contrôlée par l’exploitant du réseau et par les Agences régionales de santé, avec des résultats publics par commune. Les perles de céramique s’utilisent avec cette eau du robinet, déjà potable.' },
    { question: 'Quelle gourde choisir pour le bureau ?', reponse: 'Une gourde en verre ou en inox de 500 ml environ : ces matériaux ne gardent pas les odeurs, et cette contenance tient dans un sac. En verre double paroi, elle protège mieux des chocs et garde la boisson à température.' },
    { question: 'Combien de perles de céramique pour une carafe de bureau ?', reponse: 'Comptez 15 perles par litre : 30 perles pour une carafe de 2 litres. Servez 30 minutes à une heure après le remplissage, et faites bouillir les perles 10 à 15 minutes tous les 3 à 6 mois.' },
  ],
  sources: [S.ansesBouteille, S.santeControle, S.ansesChlore, S.guide],
};

export const brouillons = [{ ...bureau, tempsLecture: tempsDeLecture(bureau) }].map(brouillonArticle);
