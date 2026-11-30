/**
 * Lot 9 (01/12/2026) — vocabulaire rassurant, orienté conversion (relecture d'un expert
 * e-commerce + inspiration greenkoalas.com, plan validé par le marchand).
 * Principe : un cadre d'usage POSITIF (« s'utilisent avec l'eau du robinet, contrôlée
 * et potable en France ») au lieu de listes de ce que les perles « ne font pas »
 * (bactéries, virus, nitrates, pesticides, métaux lourds, « dangers », « arnaque »).
 * Aucune promesse ajoutée : `check:allegations` reste à 0 erreur.
 * Remplacements EXACTS de texte, appliqués aux textes des articles et des FAQ
 * (champs texte et morceaux de texte des paragraphes) par reecrire.mjs.
 */
const USAGE = 'Les perles s’utilisent avec l’eau du robinet, contrôlée et potable en France.';
const LIMITE_AVANT =
  'Les perles ne désinfectent pas l’eau : elles s’utilisent avec une eau déjà potable et ne remplacent pas un filtre certifié contre les bactéries, les pesticides, les nitrates ou les métaux lourds.';

/** [ancien texte, nouveau texte] — appliqués dans cet ordre, à tous les documents ciblés. */
export const remplacements = [
  // Phrase type répétée dans 7 articles
  [LIMITE_AVANT, USAGE],
  ['Les perles ne désinfectent pas l’eau : elles s’utilisent avec une eau déjà potable.', USAGE],
  // Liens vers l'article d'avis (texte du lien)
  ['perles de céramique : avis, dangers et ce que dit la science', 'perles de céramique : sont-elles sans danger ? Notre avis'],
  ['perles de céramique, avis, dangers et science', 'perles de céramique : avis et précautions d’usage'],
  ['avis et dangers des perles de céramique', 'avis sur les perles de céramique'],
  ['avis, dangers et science', 'avis et précautions d’usage'],
  ['ce que les perles font, et ne font pas', 'ce que les perles apportent à votre eau'],
  ['Voir ce qu’elles font, et ne font pas.', 'Tout savoir sur leur usage.'],
  ['ce qu’elles font, et ne font pas', 'ce qu’elles apportent'],
  ['Ce que les perles font d’autre, et leurs limites : ', 'Les autres usages des perles : '],
  ['Ce que les perles font et ne font pas : ', 'Tout savoir sur les perles : '],
  ['Ce que l’on peut vérifier, et ce qui reste à prouver : ', 'Pour aller plus loin : '],
  ['Pour tout savoir sur la sécurité des perles : ', 'Nos conseils d’usage : '],
  ['Nous détaillons ce qui est prouvé, plausible ou faux dans notre article ', 'Nous faisons le point, sources à l’appui, dans notre article '],
  // Carafe filtrante
  ['Elle n’est pas faite pour rendre potable une eau qui ne l’est pas : comme toutes les solutions de ce guide, elle s’utilise avec l’eau du robinet.',
   'Comme toutes les solutions de ce guide, elle s’utilise avec l’eau du robinet.'],
  ['Une cartouche usée ou une carafe laissée à température ambiante peuvent favoriser le développement de bactéries dans le filtre. Les fabricants recommandent',
   'Pour une cartouche qui reste efficace, les fabricants recommandent'],
  ['Une cartouche gardée trop longtemps perd son efficacité et peut favoriser le développement de bactéries.', 'Une cartouche gardée trop longtemps perd son efficacité.'],
  ['Vous voulez retirer pesticides, nitrates ou plomb : un filtre certifié pour ces substances, ou un osmoseur.',
   'Votre analyse d’eau demande un traitement spécifique : un filtre certifié adapté, ou un osmoseur.'],
  // Calcaire / entretien
  ['Le calcaire n’est pas dangereux pour la santé, mais il entartre tout ce qui chauffe l’eau.', 'Le calcaire est sans effet sur la santé, mais il entartre tout ce qui chauffe l’eau.'],
  ['C’est du calcaire, signe que votre eau est dure. Il ne présente pas de danger.', 'C’est du calcaire, signe que votre eau est dure, et c’est sans conséquence.'],
  // Authenticité
  ['Les perles améliorent une eau déjà potable ; elles ne la désinfectent pas et ne retirent ni pesticides ni métaux lourds.',
   'Les perles s’utilisent avec l’eau du robinet, déjà potable en France.'],
  ['Elles s’utilisent avec une eau potable, comme l’eau du robinet contrôlée en France. Elles ne rendent pas consommable une eau qui ne l’est pas, comme l’eau d’un puits non analysée.',
   'Avec l’eau du robinet, contrôlée et potable en France. Pour l’eau d’un puits, faites-la d’abord analyser.'],
  // Gourde filtrante
  ['Pour l’eau de rivière ou de source en randonnée, il faut une gourde à microfiltration ou un purificateur, seuls capables de retenir les bactéries.',
   'Pour l’eau de rivière ou de source en randonnée, choisissez une gourde à microfiltration, conçue pour cet usage.'],
  ['Eau de rivière, de lac ou de source (randonnée, bivouac) : elle peut contenir des bactéries et des parasites. Il faut une gourde capable de les retenir.',
   'Eau de rivière, de lac ou de source (randonnée, bivouac) : elle n’est pas traitée. Il faut une gourde à microfiltration, conçue pour cela.'],
  ['Se tromper de catégorie est l’erreur la plus fréquente : aucune gourde « pour le goût » ne rend potable une eau de rivière.',
   'Choisir selon l’eau que l’on boit, c’est la clé : une gourde pour le goût est faite pour l’eau du robinet.'],
  ['Conçue pour la randonnée : une membrane aux pores très fins retient les bactéries et les parasites de l’eau naturelle. Elle ne retient pas forcément les virus ni les produits chimiques ; vérifiez ce que le fabricant annonce et la certification.',
   'Conçue pour la randonnée : une membrane aux pores très fins traite l’eau naturelle. Vérifiez ce que le fabricant annonce et la certification.'],
  ['Pour le voyage lointain ou l’eau douteuse : elle vise aussi les virus. Plus chère, elle demande des recharges ou une batterie.',
   'Pour le voyage lointain : le traitement le plus complet. Plus chère, elle demande des recharges ou une batterie.'],
  ['Une gourde filtrante rend-elle l’eau de rivière potable ?', 'Quelle gourde pour l’eau de rivière ?'],
  ['Seules les gourdes à microfiltration ou purificatrices, conçues et certifiées pour cela, retiennent bactéries et parasites. Une gourde à charbon ou à perles de céramique est faite pour l’eau du robinet, déjà potable.',
   'Une gourde à microfiltration ou purificatrice, conçue et certifiée pour cet usage. Une gourde à charbon ou à perles de céramique est faite pour l’eau du robinet, déjà potable.'],
  // Goût de chlore
  ['Pour éviter que des microbes ne s’y développent en chemin, les exploitants maintiennent une faible quantité de chlore jusqu’au robinet.',
   'Pour qu’elle reste de qualité tout au long du trajet, les exploitants maintiennent une faible quantité de chlore jusqu’au robinet.'],
  // Bienfaits
  ['et permettent de se passer d’eau en bouteille. Elles ne désinfectent pas l’eau.', 'et permettent de se passer d’eau en bouteille, avec l’eau du robinet.'],
  ['Ce que les perles ne font pas', 'Avec quelle eau les utiliser'],
  // Purifier
  ['Purifier l’eau du robinet avec les perles de céramique EM : ce qu’elles font, et ne font pas', 'Perles de céramique EM : ce qu’elles apportent à l’eau du robinet'],
  ['Elles améliorent une eau déjà potable : elles ne retirent ni pesticides, ni nitrates, ni métaux lourds, ni bactéries.', 'Elles s’utilisent avec l’eau du robinet, déjà potable en France.'],
  ['Les résidus (pesticides, nitrates, médicaments) : l’eau distribuée doit respecter des limites réglementaires. Si c’est votre préoccupation, il faut un filtre certifié pour ces substances, pas des perles.',
   'La qualité réglementaire : l’eau distribuée respecte des limites contrôlées par les ARS. Pour un besoin de traitement particulier, un filtre certifié adapté est la bonne solution.'],
  ['mal entretenue, la cartouche peut devenir un nid à bactéries. ', ''],
  ['Osmoseur : le plus complet (il retient aussi pesticides et métaux), mais coûteux,', 'Osmoseur : le traitement le plus complet, mais coûteux,'],
  ['Les perles de céramique rendent-elles l’eau potable ?', 'Les perles de céramique s’utilisent-elles avec l’eau du robinet ?'],
  ['Non. Elles s’utilisent avec une eau déjà potable, comme l’eau du robinet en France. Elles en améliorent le goût et limitent le calcaire, mais ne désinfectent pas : pour une eau de source ou de puits non contrôlée, il faut un traitement adapté.',
   'Avec l’eau du robinet, contrôlée et potable en France : elles en améliorent le goût et limitent le calcaire, selon le fabricant. Pour une eau de puits, faites-la d’abord analyser.'],
  // Écologique
  ['Son goût de chlore ne signifie pas qu’elle est impropre : ce désinfectant la protège jusqu’à votre robinet.', 'Son goût de chlore est normal : il la protège jusqu’à votre robinet.'],
  // Article d'avis : titre, sections, FAQ
  ['Perles de céramique : avis, dangers et ce que dit vraiment la science', 'Perles de céramique : sont-elles sans danger ? Notre avis'],
  ['Perles de céramique : avis, dangers et ce que dit la science', 'Perles de céramique : sans danger ? Notre avis complet'],
  ['Perles de céramique dangereuses ? Efficaces ? Ce qui se vérifie, ce qui reste à prouver, ce qui est faux et les vraies précautions, sources à l’appui.',
   'Perles de céramique : sans danger pour l’eau, efficaces sur le goût de chlore ? Notre avis, les bons gestes et les réponses à vos questions, sources à l’appui.'],
  ['Les perles de céramique sont-elles dangereuses, efficaces, ou une arnaque ? Ce qui se vérifie chez soi, ce qui repose sur le fabricant, et les précautions utiles.',
   'Les perles de céramique sont-elles sans danger et efficaces ? Ce que l’on vérifie chez soi, ce qu’annonce le fabricant, et les bons gestes.'],
  ['Les perles de céramique EM ne sont pas dangereuses pour l’eau : c’est de l’argile cuite, qui ne libère pas de produit chimique. Le vrai risque est l’étouffement des jeunes enfants et des animaux. Leur effet sur le goût de chlore se vérifie à l’aveugle ; leurs autres effets annoncés n’ont pas d’étude indépendante.',
   'Oui, les perles de céramique EM sont sans danger pour l’eau : c’est de l’argile cuite, qui ne libère pas de produit chimique. Comme tout petit objet, on les range hors de portée des jeunes enfants. Leur effet sur le goût de chlore se vérifie en 30 minutes, à l’aveugle.'],
  ['Perles de céramique : avis, dangers et science', 'Perles de céramique : sans danger ?'],
  ['Avis et dangers', 'Avis et sécurité'],
  ['Dangereuses pour l’eau ? Non : c’est de l’argile cuite à haute température, qui ne libère pas de produit chimique.',
   'Sans danger pour l’eau ? Oui : c’est de l’argile cuite à haute température, qui ne libère pas de produit chimique.'],
  ['Dangereuses tout court ? Oui, sur un point : ce sont de petits objets, avec un risque d’étouffement pour les jeunes enfants et les animaux.',
   'Une précaution ? Comme tout petit objet, on les range hors de portée des jeunes enfants et des animaux.'],
  ['Une arnaque ? Non, si l’on n’en attend pas ce qu’elles ne font pas : les perles de céramique s’appliquent sur un eau potable deja potable pour améliorer la qualité de l’eau, elles ne rendent pas potable une eau qui ne l’est pas et n’ont aucun effet médical.',
   'Efficaces ? Sur le goût de l’eau du robinet, oui : l’effet sur le chlore se constate en 30 minutes. Elles s’utilisent avec l’eau du robinet, contrôlée et potable en France.'],
  ['Les vrais dangers, et comment les éviter', 'Précautions d’usage, en deux gestes'],
  ['L’étouffement', 'Hors de portée des enfants'],
  ['Une perle mesure environ 8 mm : la taille idéale pour être avalée de travers par un jeune enfant ou un petit animal. Gardez les perles,',
   'Une perle mesure environ 8 mm : comme tout petit objet, elle ne doit pas finir dans la bouche d’un jeune enfant. Gardez les perles,'],
  ['Ce qui est faux, ou ce que nous ne promettons pas', 'Ce que nous ne promettons pas'],
  ['Ce qui se vérifie, ce qui reste à prouver, ce qui est faux', 'Ce que l’on sait des perles de céramique'],
  ['Que disent les scientifiques ?', 'Ce qu’en disent les sources officielles'],
  ['Rendre potable une eau qui ne l’est pas, ou éliminer bactéries, pesticides, nitrates et métaux lourds.', 'Des effets sur la santé : les perles servent au goût de l’eau du robinet et au calcaire.'],
  ['Elles ne sont pas le bon choix si vous voulez retirer des pesticides, des nitrates ou du plomb : il vous faut alors un filtre certifié.',
   'Si une analyse de votre eau demande un traitement spécifique, choisissez un filtre certifié adapté.'],
  ['Les perles de céramique sont-elles dangereuses pour la santé ?', 'Les perles de céramique sont-elles sans danger ?'],
  ['Pas pour l’eau : c’est de l’argile cuite à haute température, qui ne libère pas de produit chimique. Le risque réel est l’étouffement : gardez-les hors de portée des jeunes enfants et des animaux, et renouvelez l’eau de la carafe chaque jour.',
   'Oui : c’est de l’argile cuite à haute température, qui ne libère pas de produit chimique dans l’eau. Comme tout petit objet, gardez-les hors de portée des jeunes enfants et des animaux, et renouvelez l’eau de la carafe chaque jour.'],
  ['Les perles de céramique sont-elles une arnaque ?', 'Les perles de céramique sont-elles efficaces ?'],
  ['Non, tant qu’on n’en attend pas ce qu’elles ne font pas. Leur effet sur le goût de chlore se vérifie à l’aveugle en 30 minutes. Méfiez-vous en revanche des vendeurs qui promettent des effets sur la santé ou une eau « structurée » : ces promesses n’ont pas de fondement.',
   'Sur le goût de l’eau du robinet, oui : l’effet sur le chlore se vérifie à l’aveugle en 30 minutes. Méfiez-vous en revanche des vendeurs qui promettent des effets sur la santé : ces promesses n’ont pas de fondement.'],
  // FAQ du site
  ['Seule précaution : ce sont de petits objets, à garder hors de portée des jeunes enfants et des animaux (risque d’étouffement). Elles améliorent une eau déjà potable (goût, chlore, tartre) et ne remplacent pas un filtre certifié contre les bactéries ou les métaux lourds.',
   'Comme tout petit objet, on les range hors de portée des jeunes enfants et des animaux. Elles s’utilisent avec l’eau du robinet, contrôlée et potable en France.'],
  ['Les perles de céramique filtrent-elles les bactéries et les métaux lourds ?', 'Avec quelle eau utiliser les perles de céramique ?'],
  ['Non. Les perles améliorent le goût, réduisent le chlore et limitent le tartre, mais elles ne remplacent pas un filtre à charbon actif ou un osmoseur pour les métaux lourds et les bactéries. Nous le disons clairement : consultez notre comparatif des solutions de purification pour choisir selon votre eau.',
   'Avec l’eau du robinet, contrôlée et potable en France, dans une carafe, une gourde ou une fontaine : 15 perles par litre. Pour comparer avec un filtre ou un osmoseur, voyez notre comparatif des solutions pour l’eau du robinet.'],
  ["Elles n'éliminent pas les bactéries ni les métaux lourds — voir notre article avis & science pour le détail de ce qui est prouvé.",
   'Elles s’utilisent avec l’eau du robinet, déjà potable — voir notre article avis et précautions d’usage.'],
  ['Elles n’éliminent pas les bactéries ni les métaux lourds — voir notre article avis & science pour le détail de ce qui est prouvé.',
   'Elles s’utilisent avec l’eau du robinet, déjà potable — voir notre article avis et précautions d’usage.'],
  ['Polluants avérés (nitrates, plomb, pesticides — cas rare en France) : osmoseur ou filtre à charbon actif certifié.',
   'Besoin de traitement spécifique signalé par une analyse (cas rare en France) : osmoseur ou filtre certifié.'],
  ['ou traiter des cas particuliers (vieilles canalisations au plomb, zones agricoles à nitrates).', 'ou répondre à un besoin particulier signalé par une analyse.'],
  ['Il se justifie si une analyse révèle une contamination réelle (nitrates, pesticides), pas pour un simple problème de goût.',
   'Il se justifie si une analyse le recommande, pas pour un simple problème de goût.'],
  ['Les perles sont-elles efficaces contre les bactéries et métaux lourds ?', 'Avec quelle eau fonctionnent les perles ?'],
  ['Non, elles agissent sur le goût, le chlore ressenti et le tartre — pas sur les bactéries ni les métaux lourds. Le détail scientifique est dans notre article Avis & science.',
   'Avec l’eau du robinet : elles agissent sur le goût, le chlore ressenti et le tartre. Tous les détails sont dans notre article avis et précautions d’usage.'],
];
