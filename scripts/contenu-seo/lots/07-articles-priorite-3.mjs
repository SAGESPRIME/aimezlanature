/**
 * Lot 7 (30/11/2026) — les 4 articles de priorité 3 du plan SEO, en brouillon.
 * Écrits avec le skill .claude/skills/ecriture-blog (règles WP:AISIGNS du marchand) :
 * vérifiés par `npm run check:style` (bloquant pour les brouillons).
 *   origine-perles-de-ceramique-em        origine des perles EM, Teruo Higa, EMRO
 *   perles-de-ceramique-restaurant-hotel  carafes d'eau en restauration (B2B, /revendeurs/)
 *   perles-de-ceramique-animaux           gamelle, fontaine, aquarium
 *   eau-aromatisee-maison                 eaux aromatisées faites maison
 * Faits sourcés uniquement par des pages déjà lues (sources.mjs) ou par le guide du
 * fabricant ; le reste est notre expérience, dite comme telle.
 * Rien sur le droit (carafe gratuite au restaurant) : Légifrance et Service-public
 * n'ont pas pu être lus d'ici, donc aucune règle n'est citée.
 */
import { brouillonArticle, tempsDeLecture } from '../redaction.mjs';
import { S, P, LIMITE, ENTRETIEN } from '../sources.mjs';

const DATE = '2026-11-30';
const article = (a) => ({ datePublication: DATE, ...a, tempsLecture: tempsDeLecture(a) });

const origine = article({
  slug: 'origine-perles-de-ceramique-em',
  titre: 'D’où viennent les perles de céramique EM ?',
  titreCarte: 'D’où viennent les perles de céramique EM ?',
  libelleCourt: 'Origine des perles EM',
  categorie: 'Science',
  extrait: 'Un agronome d’Okinawa, des micro-organismes pensés pour les sols, puis de l’argile cuite : l’histoire des perles EM, et ce qu’elle permet de vérifier avant d’acheter.',
  chapo: 'Les perles de céramique EM viennent d’un laboratoire d’agronomie au Japon, au début des années 1980. Connaître cette origine aide surtout à une chose : reconnaître les vraies perles des copies.',
  reponseCourte: 'Les perles de céramique EM sont faites d’argile cuite et de micro-organismes EM (Effective Micro-organisms), mis au point en 1982 par le Professeur Teruo Higa, agronome à l’Université des Ryukyus à Okinawa. Ils ont d’abord servi à l’agriculture ; l’EMRO, qui les diffuse, certifie fabricants et revendeurs.',
  metaTitle: 'Origine des perles de céramique EM : Teruo Higa et l’EMRO',
  metaDescription: 'Teruo Higa, l’Université des Ryukyus, les micro-organismes EM et l’EMRO : d’où viennent les perles de céramique EM et comment vérifier leur origine.',
  sections: [
    {
      titre: 'Okinawa, 1982 : des micro-organismes pour les champs',
      blocs: [
        'Tout part de Teruo Higa, professeur d’agronomie à l’Université des Ryukyus, sur l’île d’Okinawa. En 1982, il met au point un mélange de micro-organismes qu’il appelle EM, pour Effective Micro-organisms. Son objectif est agricole : améliorer les sols et les cultures avec moins d’intrants chimiques.',
        'L’EMRO, l’organisation qui diffuse les EM, décrit le mélange comme une association de groupes que l’on trouve dans la nature et dans l’alimentation, notamment des bactéries lactiques, des levures et des bactéries photosynthétiques. Rien d’exotique : ce sont des familles connues, ici réunies dans une même culture.',
        'Les perles sont venues après. Il s’agit d’argile mélangée aux EM, mise en forme puis cuite. On obtient une petite bille dure, de la taille d’un pois, qui ne se dissout pas dans l’eau.',
      ],
    },
    {
      titre: 'Ce que le fabricant annonce, et ce que nous en disons',
      blocs: [
        'Selon le guide du fabricant, les perles atténuent le goût de chlore de l’eau du robinet et limitent les dépôts de calcaire dans les petits appareils. Le dosage du guide est de 15 perles pour une carafe de 1 litre, avec 30 minutes à une heure de contact. Le goût est aussi ce dont nos clients parlent le plus dans leurs avis.',
        'Le reste des affirmations que l’on lit sur Internet ne se vérifie pas, et nous ne les reprenons pas. Nous faisons le point, sources à l’appui, dans notre article [avis sur les perles de céramique](' + P.avis + ').',
        LIMITE,
      ],
    },
    {
      titre: 'Pourquoi l’origine compte au moment d’acheter',
      blocs: [
        'Des billes de céramique sans EM se vendent pour quelques euros le kilo. À l’œil, rien ne les distingue d’une perle EM. Le seul repère fiable est la chaîne d’origine : un fabricant et des revendeurs reconnus par l’EMRO, qui a mis en place une certification pour les identifier.',
        'Nos perles sont fabriquées au Japon et nous les achetons en tant que revendeur agréé. Nous expliquons comment repérer une imitation, y compris sur les places de marché, dans le guide [reconnaître des perles EM authentiques](' + P.authentiques + ').',
        'Si vous découvrez les perles, commencez par [la mise en route pas à pas](' + P.ccm + ') : rinçage, dosage, temps de contact. Le [Pack 55](' + P.pack55 + ') suffit pour une carafe et une bouilloire.',
      ],
    },
  ],
  faq: [
    { question: 'Qui a inventé les micro-organismes EM ?', reponse: 'Le Professeur Teruo Higa, agronome à l’Université des Ryukyus à Okinawa (Japon), en 1982. Ils étaient d’abord destinés à l’agriculture.' },
    { question: 'Les perles de céramique EM sont-elles fabriquées au Japon ?', reponse: 'Les nôtres, oui : nous les importons du Japon en tant que revendeur agréé. Des billes de céramique fabriquées ailleurs, sans EM, se vendent sous des noms proches ; elles ne sont pas des perles EM.' },
    { question: 'Que contiennent les perles de céramique EM ?', reponse: 'De l’argile cuite et des micro-organismes EM. Selon l’EMRO, ce mélange associe notamment des bactéries lactiques, des levures et des bactéries photosynthétiques.' },
  ],
  sources: [S.higa, S.emro, S.emroCertif, S.guide],
});

const restaurant = article({
  slug: 'perles-de-ceramique-restaurant-hotel',
  titre: 'Perles de céramique EM pour les carafes d’un restaurant ou d’un hôtel',
  titreCarte: 'Carafes d’eau en restaurant et en hôtel',
  libelleCourt: 'Restaurants et hôtels',
  categorie: 'Usages',
  extrait: 'Combien de perles par carafe, comment les entretenir au rythme d’un service, et ce que coûte l’équipement d’une salle de 40 couverts.',
  chapo: 'En salle, la question revient à chaque service : « une carafe d’eau, s’il vous plaît ». Servir l’eau du robinet sans son goût de chlore change la façon dont elle est reçue. Voici comment des restaurateurs utilisent les perles, et ce que cela coûte.',
  reponseCourte: 'Comptez 15 perles par litre de carafe, laissez la carafe remplie au frais au moins 30 minutes avant le service, et régénérez les perles par ébullition tous les 3 à 6 mois. Pour une salle de 40 couverts avec 20 carafes d’un litre, il faut environ 300 perles, achetées une fois.',
  metaTitle: 'Perles de céramique EM en restaurant : carafes d’eau du robinet',
  metaDescription: 'Restaurant, hôtel, chambre d’hôtes : combien de perles de céramique EM par carafe, entretien au rythme du service et budget pour équiper une salle.',
  sections: [
    {
      titre: 'Le problème : une eau gratuite qui a mauvaise réputation',
      blocs: [
        'L’eau du robinet est contrôlée tout au long de son parcours ; Santé.fr, le site du ministère de la Santé, détaille ces contrôles. À table pourtant, on la juge sur son goût. Le chlore ajouté par le réseau se sent davantage dans une carafe servie froide, juste après remplissage.',
        'Un client qui sent le chlore à la première gorgée repose son verre. Parfois il commande une bouteille ; souvent la carafe repart pleine en plonge.',
      ],
    },
    {
      titre: 'Combien de perles par carafe, et quand les mettre',
      blocs: [
        'La base est celle du guide du fabricant : 15 perles par litre d’eau, et 30 minutes à une heure de contact. En restauration, le plus simple est de préparer les carafes à la mise en place, à les garder au réfrigérateur, puis à les servir. Les perles restent dans la carafe.',
        'Une carafe d’un litre garde donc ses 15 perles en permanence. Quand elle revient vide, on la rince et on la remplit à nouveau, sans sortir les perles. Pour les carafes de 50 cl, 8 perles suffisent.',
        'Les perles ne remplacent ni le lavage des carafes ni les règles d’hygiène de votre établissement. ' + LIMITE,
      ],
    },
    {
      titre: 'L’entretien au rythme d’un service',
      blocs: [
        'Une fois par semaine, à la plonge, rincez les perles à l’eau claire pendant que la carafe passe au lave-vaisselle. Les perles, elles, ne vont pas au lave-vaisselle avec le détergent.',
        'Tous les 3 à 6 mois, ' + ENTRETIEN + '. Nous détaillons la méthode dans [comment entretenir les perles de céramique](' + P.entretien + ').',
        'Côté cuisine, les mêmes perles servent dans la bouilloire et le réservoir de la machine à café, à raison d’environ 25 perles par appareil selon le guide. Nos autres usages sont listés sur la page [utilisations](' + P.usages + ').',
      ],
    },
    {
      titre: 'Le budget pour une salle de 40 couverts',
      blocs: [
        'Prenons 20 carafes d’un litre en rotation. À 15 perles par carafe, il faut 300 perles, soit trois [Pack 100](' + P.pack100 + '). Au prix public, cela fait 89,70 € ; avec un compte professionnel, nos tarifs sont 30 % plus bas.',
        'Les perles se régénèrent et durent plus de 10 ans selon le fabricant. Il n’y a ni cartouche ni abonnement. Pour comparer avec un filtre de comptoir ou une fontaine, notre [comparatif des solutions pour l’eau du robinet](' + P.comparatif + ') donne les ordres de grandeur.',
        'Restaurants, hôtels, chambres d’hôtes, cantines : vous pouvez ouvrir un compte sur la page [revendeurs et professionnels](/revendeurs/). Nous validons la demande, puis vous commandez à −30 % à partir de 300 € d’achat, livraison Colissimo au poids.',
      ],
    },
  ],
  faq: [
    { question: 'Combien de perles de céramique faut-il pour une carafe de restaurant ?', reponse: '15 perles par litre, selon le guide du fabricant : 15 pour une carafe d’un litre, 8 pour une carafe de 50 cl. Laissez agir au moins 30 minutes au frais avant le service.' },
    { question: 'Peut-on laver les carafes au lave-vaisselle avec les perles ?', reponse: 'Lavez la carafe au lave-vaisselle, mais sortez les perles avant et rincez-les à l’eau claire, sans détergent. Tous les 3 à 6 mois, faites-les bouillir 10 à 15 minutes.' },
    { question: 'Un restaurant peut-il acheter les perles au tarif professionnel ?', reponse: 'Oui. Après validation de votre compte sur la page revendeurs, vous commandez à −30 % sur les prix publics, à partir de 300 € d’achat, avec une livraison Colissimo calculée au poids.' },
  ],
  sources: [S.guide, S.santeControle],
});

const animaux = article({
  slug: 'perles-de-ceramique-animaux',
  titre: 'Perles de céramique EM pour les animaux : gamelle, fontaine, aquarium',
  titreCarte: 'Perles EM pour les animaux',
  libelleCourt: 'Animaux',
  categorie: 'Usages',
  extrait: 'Fontaine à chat, gamelle de chien, aquarium : où mettre les perles, combien, et la seule précaution qui compte vraiment.',
  chapo: 'Peut-on mettre des perles dans l’eau d’un chat ou d’un chien ? Oui, en les plaçant hors de sa portée. Voici où les placer, combien en mettre, et ce qu’il ne faut pas en attendre.',
  reponseCourte: 'Placez les perles hors de portée de l’animal : dans le réservoir d’une fontaine à eau, ou dans la carafe qui sert à remplir la gamelle, jamais en vrac dans la gamelle. Pour un aquarium, le guide du fabricant indique 40 à 80 perles au fond selon sa taille.',
  metaTitle: 'Perles de céramique EM pour chat, chien et aquarium',
  metaDescription: 'Fontaine à chat, gamelle de chien, aquarium : où placer les perles de céramique EM, combien en mettre et pourquoi ne jamais les laisser en vrac dans la gamelle.',
  sections: [
    {
      titre: 'Le bon geste : des perles hors de portée de l’animal',
      blocs: [
        'Une perle de céramique a à peu près la taille d’un pois. Comme tout petit objet, elle n’a rien à faire dans la gueule d’un chiot qui mâchonne tout : on ne met donc pas de perles en vrac dans la gamelle.',
        'Deux solutions simples. La première : laisser les perles dans la carafe d’eau du foyer et remplir la gamelle avec cette eau. La seconde : les placer dans le réservoir d’une fontaine, sous le filtre, là où l’animal n’a pas accès.',
      ],
    },
    {
      titre: 'Chat : la fontaine à eau',
      blocs: [
        'Les fontaines pour chat ont presque toutes un réservoir et une petite pompe. Une dizaine de perles au fond du réservoir, côté opposé à l’aspiration de la pompe, suffisent pour une fontaine de 1,5 à 2 litres. Vérifiez qu’elles ne peuvent pas remonter vers la pompe.',
        'Si votre chat boit au robinet mais boude sa gamelle, essayez une eau qui a reposé : d’après l’Anses, le goût de chlore s’atténue quand l’eau reste au réfrigérateur dans un récipient ouvert. Nous ne promettons pas qu’il changera d’habitude.',
        'Nettoyez la fontaine comme d’habitude. Les perles se rincent à l’eau claire au même moment, et ' + ENTRETIEN + '.',
      ],
    },
    {
      titre: 'Chien : la carafe qui remplit la gamelle',
      blocs: [
        'Pour un chien, gardez une carafe ou une bouteille en verre avec 15 perles par litre, au frais ou à température ambiante, et servez-vous-en pour remplir la gamelle. Changez l’eau de la gamelle chaque jour, perles ou pas.',
        'En balade, la [gourde écologique](' + P.gourde + ') fonctionne de la même façon : les perles restent dans la gourde, vous versez l’eau dans un bol de voyage.',
      ],
    },
    {
      titre: 'Aquarium : la dose du fabricant',
      blocs: [
        'C’est le seul usage animal que décrit le guide du fabricant : 40 à 80 perles au fond de l’aquarium, en fonction de sa taille. Elles se posent sur le sable ou le gravier.',
        'Les perles ne remplacent ni le filtre de l’aquarium ni les changements d’eau, et ne règlent pas un problème de qualité d’eau. Au moindre doute sur vos poissons, voyez un vétérinaire ou un aquariophile. ' + LIMITE,
      ],
    },
    {
      titre: 'Ce qu’il ne faut pas attendre des perles',
      blocs: [
        'On lit en ligne que les perles éloigneraient les tiques ou rendraient le poil plus brillant. Rien ne le montre et nous ne le disons pas. Les perles agissent sur l’eau, sur son goût et son odeur, et c’est tout ce que nous leur demandons.',
        'Pour savoir combien en acheter : un [Pack 55](' + P.pack55 + ') couvre une fontaine et une carafe. Tous les autres usages, à la maison, sont sur la page [utilisations](' + P.usages + ').',
      ],
    },
  ],
  faq: [
    { question: 'Peut-on mettre des perles de céramique dans la gamelle d’un chien ?', reponse: 'Pas en vrac : comme tout petit objet, une perle n’a rien à faire dans la gueule d’un chien. Laissez les perles dans la carafe qui sert à remplir la gamelle, ou au fond du réservoir d’une fontaine.' },
    { question: 'Combien de perles pour une fontaine à chat ?', reponse: 'Une dizaine pour une fontaine de 1,5 à 2 litres, au fond du réservoir et loin de l’aspiration de la pompe. Rincez-les à chaque nettoyage de la fontaine.' },
    { question: 'Combien de perles de céramique dans un aquarium ?', reponse: 'Le guide du fabricant indique 40 à 80 perles au fond de l’aquarium, selon sa taille. Elles ne remplacent ni le filtre ni les changements d’eau.' },
  ],
  sources: [S.guide, S.ansesChlore],
});

const aromatisee = article({
  slug: 'eau-aromatisee-maison',
  titre: 'Eau aromatisée maison : 6 recettes simples avec l’eau du robinet',
  titreCarte: 'Eau aromatisée maison : 6 recettes',
  libelleCourt: 'Eau aromatisée maison',
  categorie: 'Guides',
  extrait: 'Concombre-menthe, fraise-basilic, citron-gingembre : six eaux aromatisées faites avec l’eau du robinet, les temps d’infusion et la façon de les conserver.',
  chapo: 'L’été, la carafe de la maison se vide deux fois plus vite si quelque chose flotte dedans. Une eau aromatisée maison, c’est de l’eau du robinet, des fruits ou des herbes, et du temps au réfrigérateur. Voici six recettes simples, pour une carafe d’un litre.',
  reponseCourte: 'Coupez fruits ou herbes, mettez-les dans une carafe d’un litre d’eau du robinet, et laissez infuser 2 à 4 heures au réfrigérateur. Gardez la carafe au frais et buvez-la dans les 24 heures. Les agrumes s’enlèvent au bout de 4 heures, sinon l’eau devient amère.',
  metaTitle: 'Eau aromatisée maison : 6 recettes avec l’eau du robinet',
  metaDescription: 'Six recettes d’eau aromatisée maison avec l’eau du robinet : concombre-menthe, fraise-basilic, citron-gingembre… temps d’infusion et conservation au frais.',
  sections: [
    {
      titre: 'La base : de l’eau sans goût de chlore',
      blocs: [
        'Une eau aromatisée révèle le goût de l’eau qui la porte. Si votre robinet sent le chlore, ni le concombre ni la menthe ne le cacheront : on boit une eau au concombre qui sent la piscine, et la carafe finit dans l’évier. L’Anses explique que ce goût s’atténue quand l’eau repose au réfrigérateur dans une carafe ouverte.',
        'Avec des perles de céramique, comptez 15 perles par litre et une heure de repos avant d’ajouter les fruits. Sans perles, laissez l’eau une nuit au réfrigérateur. Nous comparons les méthodes dans [goût de chlore de l’eau du robinet : 4 solutions](' + P.chlore + ').',
      ],
    },
    {
      titre: 'Six recettes pour une carafe d’un litre',
      blocs: [
        '### Concombre et menthe',
        'Un tiers de concombre en rondelles fines, huit feuilles de menthe froissées entre les doigts. Deux heures suffisent.',
        '### Fraise et basilic',
        'Six fraises coupées en quatre et quatre feuilles de basilic. Laissez trois heures : l’eau prend une couleur rose pâle et un goût sucré, sans sucre ajouté.',
        '### Citron et gingembre',
        'Un demi-citron bio en rondelles et trois fines lamelles de gingembre frais. Retirez le citron au bout de 4 heures. Au-delà, l’écorce rend l’eau amère.',
        '### Pomme et cannelle',
        'Une demi-pomme en lamelles et un bâton de cannelle. Une recette d’hiver, qui se boit aussi tiède, sans faire bouillir les fruits.',
        '### Pastèque et romarin',
        'Une tranche de pastèque en cubes et une petite branche de romarin. Deux heures, pas plus. La pastèque se défait.',
        '### Orange et clou de girofle',
        'Une demi-orange en rondelles, deux clous de girofle. Même règle que le citron : on retire l’orange au bout de 4 heures.',
      ],
    },
    {
      titre: 'Infusion et conservation',
      blocs: [
        'Lavez les fruits, surtout ceux dont on garde la peau. Infusez toujours au réfrigérateur, jamais sur le plan de travail : des fruits coupés dans l’eau à température ambiante ne se gardent pas.',
        'Buvez la carafe dans la journée et jetez les fruits le soir, même s’ils ont l’air encore beaux, puis lavez la carafe pour repartir le lendemain sur une base propre. Ne rajoutez pas d’eau sur les fruits de la veille. Les perles, elles, restent dans la carafe ; ' + ENTRETIEN + '.',
        'Pour emporter votre eau, la [gourde écologique](' + P.gourde + ') accepte quelques rondelles de concombre ou de citron ; videz-la et rincez-la le soir même.',
      ],
    },
    {
      titre: 'Ce que coûte une eau aromatisée maison',
      blocs: [
        'Un litre d’eau du robinet coûte quelques centimes. Ajoutez un tiers de concombre et un peu de menthe du jardin : moins de 50 centimes la carafe.',
        'Si vous cherchez surtout à quitter les packs d’eau, nous faisons le calcul complet dans [remplacer l’eau en bouteille](' + P.ecologique + '). Pour démarrer avec les perles, le [Pack 55](' + P.pack55 + ') équipe une carafe et une gourde.',
      ],
    },
  ],
  faq: [
    { question: 'Combien de temps laisser infuser une eau aromatisée ?', reponse: 'Deux à quatre heures au réfrigérateur pour une carafe d’un litre. Retirez les agrumes au bout de 4 heures, sinon l’écorce rend l’eau amère.' },
    { question: 'Combien de temps se conserve une eau aromatisée maison ?', reponse: 'Buvez-la dans les 24 heures, en la gardant au réfrigérateur, puis jetez les fruits et lavez la carafe.' },
    { question: 'Peut-on faire une eau aromatisée avec l’eau du robinet ?', reponse: 'Oui, c’est même la base de nos six recettes. Si l’eau a un goût de chlore, laissez-la reposer au frais dans une carafe ouverte, ou avec des perles de céramique, avant d’ajouter les fruits.' },
  ],
  sources: [S.ansesChlore, S.guide],
});

// « origine » est publié depuis le 30/11 : il ne fait plus partie des brouillons du lot.
export const brouillons = [restaurant, animaux, aromatisee].map(brouillonArticle);
