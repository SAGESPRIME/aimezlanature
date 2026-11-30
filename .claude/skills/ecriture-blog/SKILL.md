---
name: ecriture-blog
description: Règles d'écriture humaine d'Aimez la Nature (d'après Wikipédia « Signs of AI writing », WP:AISIGNS). À charger AVANT d'écrire, de réécrire ou de relire un article du blog, une FAQ ou tout texte éditorial du site aimezlanature.fr, et avant d'envoyer un brouillon dans Sanity.
---

# Écrire les articles d'Aimez la Nature comme un humain

Le marchand exige que chaque article se lise comme écrit par quelqu'un qui vend des perles de
céramique EM depuis 2019, pas par une machine. Ces règles sont **strictes** : un brouillon
qui en enfreint une n'est pas livré. Le contrôle `npm run check:style` les vérifie
automatiquement (bloquant pour les brouillons) ; il ne remplace pas la relecture.

Les règles du site restent valables en même temps : aucune promesse de santé
(`contenu/allegations.json`, `npm run check:allegations`), sources officielles nommées,
au moins 3 liens internes par article (`npm run check:seo`).

## Les 10 règles

**1. Pas de vocabulaire « IA ».** Interdits : crucial, méticuleux, pierre angulaire,
incontournable, révolutionnaire, un véritable…, en constante évolution, à l'ère de, de nos
jours, plongeons dans, témoigne de, mettre en lumière, jouer un rôle clé ; en anglais
delve, deep dive, tapestry, landscape, testament, pivotal, robust, meticulous, showcase,
underscore, foster. Liste complète : `references/lexique.md`.
- ✗ « Le charbon joue un rôle crucial dans la filtration. »
- ✓ « Le charbon actif retient le chlore : c'est lui qui change le goût. »

**2. Pas de gérondif d'analyse en fin de phrase** (« …, soulignant », « reflétant »,
« illustrant », « contribuant à », « témoignant de »). Couper la phrase ou dire le fait.
- ✗ « Les ventes de gourdes ont doublé, reflétant une prise de conscience. »
- ✓ « Nous avons vendu deux fois plus de gourdes en 2025 qu'en 2024. »

**3. Pas de règle de trois systématique, pas de parallélisme négatif.** Une énumération a
le nombre d'éléments qu'exige le sujet (deux, quatre…), pas trois par réflexe. Jamais
« ce n'est pas seulement X, mais Y », « non seulement… mais aussi », « bien plus qu'un… ».
- ✗ « Ce n'est pas seulement une carafe, c'est un mode de vie. »
- ✓ « La carafe reste au frigo ; on la remplit au robinet le soir. »

**4. Pas d'attribution vague.** Jamais « les experts estiment », « des études montrent »,
« selon plusieurs sources ». Nommer qui, quoi, quand, dans la même phrase, et ajouter la
source dans `sources` (`scripts/contenu-seo/sources.mjs`). Sans source, retirer la phrase.
- ✗ « Des études montrent que le chlore s'évapore. »
- ✓ « D'après la fiche de l'Anses sur le chlore, une carafe ouverte au réfrigérateur en
  perd l'essentiel en quelques heures. »

**5. Pas de phrase sur l'importance, l'héritage, le symbole ou « les débats plus larges »
du sujet.** Le lecteur veut savoir quoi faire, pas pourquoi le sujet compte.

**6. Pas de section formulaire** (« Défis et perspectives », « Enjeux », « Conclusion »)
ni de fin en « Malgré ces défis… », « En somme », « Au final ». Chaque titre de section dit
ce qu'elle apprend (« Combien de temps laisser les perles dans la carafe »). La dernière
section se termine sur un fait ou un conseil concret.

**7. Pas de ton brochure** : niché au cœur de, à couper le souffle, riche patrimoine,
havre de paix, expérience unique, cadre idyllique.

**8. Rythme et forme.** Mélanger phrases courtes (4 à 8 mots) et longues (25 mots et
plus). Des chiffres précis (grammes, jours, euros, dates) plutôt que des qualificatifs.
Gras réservé à 2 ou 3 informations par article ; listes à puces seulement pour des étapes
ou des éléments vraiment parallèles, jamais pour un raisonnement (écrire un paragraphe).

**9. Un point de vue et du concret, sans méta-commentaire.** Écrire « nous » (Aimez la
Nature) : ce que nous avons testé, ce que les clients nous disent, nos erreurs. Exemples
réels : « une carafe de 1 litre », « au bout de trois semaines ». Interdits : « il est
important de noter que », « il convient de souligner », « dans cet article nous allons »,
« comme nous l'avons vu », « n'hésitez pas à », « vous l'aurez compris ».
- ✗ « Il est important de noter que les perles ne remplacent pas un filtre. »
- ✓ « Les perles ne retiennent ni le plomb ni les nitrates. Pour ça, il faut un filtre. »

**10. Relecture finale.** Relire phrase par phrase et supprimer toute phrase qui pourrait
illustrer la page Wikipédia WP:AISIGNS : phrase creuse, superlatif sans preuve, transition
inutile, résumé de ce qui vient d'être dit.

## Vocabulaire rassurant (charte du 01/12/2026)

Relecture d'un expert e-commerce : les listes de ce que les perles « ne font pas » et le mot
« danger » inquiètent le client et font baisser la conversion. On donne un **cadre d'usage
positif**, sans jamais promettre plus que la réalité (`check:allegations` reste la limite).
- Cadre d'usage, une seule phrase : « Les perles s'utilisent avec l'eau du robinet,
  contrôlée et potable en France. » Pas de liste de contaminants (bactéries, virus,
  nitrates, pesticides, métaux lourds), pas de « ne désinfectent pas », « pas potable ».
- « Ce qu'elles ne font pas » → « Avec quelle eau les utiliser » ou « Bon à savoir ».
- « danger(s) », « dangereux », « arnaque » → « sans danger ? » (question rassurante),
  « précautions d'usage », « authentiques ».
- « risque d'étouffement » → « comme tout petit objet, à ranger hors de portée des jeunes
  enfants ».
- « ce que dit la science », « prouvé / faux » → « ce qu'en disent les sources officielles »,
  « ce que l'on sait ».
- Ton : le plaisir de boire l'eau du robinet, l'économie face aux bouteilles et aux
  cartouches, le geste simple (inspiration greenkoalas.com, sans reprendre ses promesses).
- Le comparatif des solutions peut nommer ce que traite un osmoseur ; il ne dresse pas la
  liste de ce que les perles ne traitent pas.
- « Eau dynamisée » (expression recherchée) : l'employer comme un nom courant, expliqué
  (article `eau-dynamisee-perles-de-ceramique`), jamais comme un effet (« les perles
  dynamisent l'eau » est signalé). Structure de l'eau, fréquences, infrarouges, tension
  superficielle, hydratation cellulaire : refusés par `check:allegations`.

## Pages de vente (accueil, fiches produit, encarts)
Mêmes règles, plus celles des skills `copywriting` et `cro` (installés localement) :
le client est le héros (problème → geste → réussite), Aimez la Nature est le guide.
Une scène concrète vaut mieux qu'un adjectif (« la carafe sur la table », « les packs
restent au magasin »). Preuve sociale : uniquement des extraits d'avis réels passés par
`extraitAvis()` (src/data/reviews.ts), qui fait échouer le build si l'extrait n'est pas
mot pour mot. Pas de « selon le fabricant » dans les textes de vente (demande du marchand, 30/11) :
l'effet sur le goût, le chlore et le tartre se dit à la voix du vendeur (« le goût de
chlore s'atténue »), sans le renforcer. Les articles du blog, eux, citent leur source.
Levée du risque : la garantie 30 jours (CGV art. 6), rien d'autre. Jamais de
fausse urgence, de fausse rareté ni de chiffre sans source.

## Être cité par les moteurs IA (GEO)

D'après le skill `seo-geo` (ChatGPT, Perplexity, Gemini, Copilot, Claude citent des sources
au lieu de classer des pages), sans reprendre ses pourcentages, non vérifiés :
- **Réponse directe en tête** : le champ `reponseCourte` répond à la question du titre en 2 ou 3
  phrases autonomes, compréhensibles sans le reste de l'article.
- **Un chiffre précis et sourcé par section** quand le sujet s'y prête (dosage, durée, prix,
  volume), avec la source dans la phrase et dans `sources` (2 sources minimum par article).
- **Citations exactes** d'un organisme nommé (Anses, ARS, EFSA, Santé.fr), entre guillemets,
  avec la date de la page. Jamais de citation reconstituée de mémoire.
- **Un tableau pour toute comparaison** (prix, coût sur 3 ans, ce que retient chaque solution).
- **FAQ de 3 questions** formulées comme on les tape dans un assistant, chaque réponse
  autonome et précise.
- **Fraîcheur** : relire et redater (`dateMiseAJour`) chaque article au moins une fois par an,
  idéalement tous les 6 mois ; `check:style` le signale au-delà de 12 mois.
- **Pas de bourrage de mots-clés** : le mot-clé principal dans le titre, le chapô et un
  intertitre suffit.

## Procédure (à suivre pour chaque article)
1. Écrire le brouillon dans un lot `scripts/contenu-seo/lots/NN-….mjs` (outils `redaction.mjs`,
   `sources.mjs`), en appliquant les règles dès le premier jet.
2. Appliquer au seed : `node scripts/contenu-seo/appliquer.mjs NN` puis
   `npm run check:style` (aucune erreur), `npm run check:allegations`, `npm run check:seo`.
3. Lire chaque signalement « ⚠️ » (rythme, listes, « robuste ») et corriger s'il est fondé.
4. Faire la relecture de la règle 10 à voix haute, mentalement : si une phrase sonne
   « générée », la réécrire avec un fait.
5. Seulement alors : `appliquer.mjs NN --sanity` (brouillon), le marchand relit et publie.

Pour vérifier un seul article : `node scripts/check-style.mjs contenu/seed.ndjson --id=article-xxx`.
Pour contrôler ce qui est en ligne, exporter les articles de Sanity en ndjson et passer le
fichier en argument.
