# Visibilité Aimez La Nature : audit, sources, plan et suivi

Version du 7 décembre 2026. Rien n'est publié sans l'accord explicite du marchand
(« GO étape X », puis « OUI » pour chaque texte final).

## Étape 1 : audit de visibilité

| # | Élément | Constat (site en ligne, 07/12/2026) | Statut |
|---|---|---|---|
| 1 | Nom commercial | Aimez La Nature, marque déposée à l'INPI (n° 4664991), éditée par SAS Naturalis Vert | ✅ |
| 2 | Activité | Vente en ligne de perles de céramique EM® (Pack 55 à 19,90 €, Pack 100 à 29,90 €) et de la Gourde Écologique 500 ml en verre (29,90 €). Pack Gourde (59,90 €) actuellement en rupture | ✅ |
| 3 | Pages clés | Accueil `/` · collection `/perles-ceramique-em/` · Pack 100 `/perles-ceramique-em/pack-100-perles/` · gourde `/perles-ceramique-em/gourde-ecologique/` · blog `/blog/` · FAQ `/faq/` · contact `/contact/` · à propos `/a-propos/` | ✅ |
| 4 | NAP | Nom : SAS Naturalis Vert / Aimez La Nature. Adresse publique (mentions légales) : 145 rue de Noisy-le-Sec, CS 20008, 93260 Les Lilas. Téléphone : non publié. E-mail : contact@aimezlanature.fr | ⚠️ voir lacunes |
| 5 | Éléments de confiance | Mentions légales, CGV, droit de rétractation 14 jours, garantie « satisfait ou remboursé » 30 jours, paiement sécurisé Stripe (carte, Apple Pay, Google Pay ; pas de PayPal), formulaire de contact, réponse par e-mail sous 24 h ouvrées, 96 avis vérifiés (4,8/5) avec procédure de vérification affichée, 816 commentaires Amazon (4,6/5), revendeur agréé EM, chaîne YouTube | ✅ |
| 6 | Lacunes à corriger avant toute campagne | voir ci-dessous | ❌ |

**Lacunes, par ordre d'importance**

1. **Mentions légales incomplètes.** Il manque le numéro SIREN/RCS, le capital social et le
   numéro de TVA intracommunautaire, obligatoires pour une société (LCEN, art. 6 III). Les
   annuaires et Trustpilot vérifient ces numéros : à ajouter en premier (le marchand fournit
   les numéros, je les intègre).
2. **Adresse « CS 20008 ».** C'est une adresse de domiciliation. Google Business Profile
   refuse les adresses de domiciliation ou les boîtes postales. Il faut un vrai lieu
   d'activité, ou une fiche « zone desservie » sans adresse affichée, si Google l'accepte
   pour une boutique en ligne sans point de vente.
3. **Aucun visage.** La fondatrice n'est pas nommée. Pour les IA comme pour les clients, une
   personne identifiable renforce la confiance.
4. **Pas de téléphone public.** Ce n'est pas obligatoire, mais beaucoup d'annuaires le
   demandent : décider d'un numéro dédié ou indiquer « contact par e-mail uniquement ».
5. **Horaires du service client non publiés.** Le site dit seulement « réponse sous 24 h
   ouvrées ».
6. **Données techniques produit absentes** (diamètre des perles, cuisson, fabricant) : les
   IA les reprennent chez les concurrents.
7. **Slogan du logo « Écologie, Santé & Bien Être ».** Le mot « Santé », associé au produit,
   peut être lu comme une allégation. Il est acceptable comme slogan de marque, mais ne doit
   jamais être repris dans un texte qui décrit l'effet des perles.
8. **Allégations.** Le site est propre : il ne dit plus « purifier » dans ses promesses.
   Tous les textes externes doivent suivre la même règle (voir la fiche entreprise).

**Concurrent Les Verts Moutons (analyse des backlinks).** Elle n'est pas faisable d'ici : le
compte DataForSEO n'a pas accès à l'API Backlinks (erreur 40100), et leur site bloque les
robots. Pour la faire gratuitement, le marchand exporte la liste depuis l'outil gratuit
d'Ahrefs (« Backlink Checker », 100 premiers liens) ou depuis Semrush (compte gratuit), puis
m'envoie le CSV. Je trie alors les liens qualitatifs reproductibles : presse, blogs zéro
déchet, revendeurs, annuaires.

**Backlinks d'aimezlanature.fr** (analyse transmise par le marchand) :
- spam `.xyz`, `.shop` et `.store` : à ignorer. Désaveu seulement si la Search Console
  signale une action manuelle ;
- `/blogs/comment-utiliser-les-perles-ceramique`, lien de letransfo.fr et recit.net : 301
  ajoutée (PR #38).

## Étape 2 : sources consultées par les IA

Coût « 0 € » = gratuit. Délai = temps de mise en ligne habituel. Lien recommandé : page de
destination à indiquer dans le profil.

### Priorité 1 : à créer ou compléter d'abord

| Source | URL | Type | Bénéfice réel | Risque | Coût | Délai | Champs à remplir | Lien recommandé |
|---|---|---|---|---|---|---|---|---|
| Google Merchant Center (fiches gratuites) | merchants.google.com | Catalogue Google Shopping | Apparaître dans Shopping et dans les réponses « quoi acheter » de l'aperçu IA | Faible ; prix du flux = prix du site (déjà garanti) | 0 € | 3-7 j | Flux `/flux-google.xml`, politique de retour, livraison | `/perles-ceramique-em/` |
| Bing Webmaster Tools | bing.com/webmasters | Indexation Bing | Bing alimente Copilot et une partie de ChatGPT ; IndexNow déjà actif | Aucun | 0 € | 1 j | Import depuis la Search Console | `/` |
| Google Business Profile | business.google.com | Fiche entreprise | Panneau de marque, avis Google | Refus si adresse de domiciliation (lacune 2) | 0 € | 1-3 sem. (vérification) | Nom, catégorie « Boutique en ligne », zone, site, horaires | `/` |
| Annuaire des entreprises (État) | annuaire-entreprises.data.gouv.fr | Registre officiel | Source fiable lue par les IA pour vérifier l'entreprise | Aucun ; fiche automatique à partir de SIRENE | 0 € | Déjà en ligne | Rien à créer : vérifier nom commercial et site | – |
| LinkedIn (page entreprise) | linkedin.com/company/setup | Réseau pro | Entité de marque reconnue, cité par Copilot | Faible | 0 € | 1 j | Nom, description, secteur, site, logo | `/a-propos/` |
| Trustpilot | business.trustpilot.com | Avis | Avis visibles hors site, souvent cités | Invitations seulement d'acheteurs réels ; aucun avis acheté | 0 € (offre gratuite) | 1 j | Domaine, catégorie, description | `/` |
| YouTube | youtube.com/@aimezlanature1873 | Vidéo | 1er facteur corrélé à la visibilité IA (étude Ahrefs) | Aucun | 0 € | Existant | Description de chaîne, liens, vidéos courtes | `/comment-ca-marche/` |

### Priorité 2 : ensuite

| Source | URL | Type | Bénéfice réel | Risque | Coût | Délai | Champs à remplir | Lien recommandé |
|---|---|---|---|---|---|---|---|---|
| Bing Places | bingplaces.com | Fiche entreprise | Équivalent Bing de Google Business | Même règle d'adresse | 0 € | 1-2 sem. | Import depuis Google Business | `/` |
| Apple Business Connect | businessconnect.apple.com | Fiche Plans | Visibilité Siri et Plans | Adresse physique exigée | 0 € | 1-2 sem. | Nom, adresse, site | `/` |
| PagesJaunes / Solocal | pagesjaunes.fr | Annuaire FR | Fiche de marque française, souvent indexée | Offres payantes proposées : rester sur le gratuit | 0 € | 1 sem. | Activité, adresse, site | `/` |
| Facebook (page) | facebook.com/pages/create | Réseau social | Mentions de marque, groupes zéro déchet | Faible | 0 € | 1 j | Nom, catégorie, site, contact | `/` |
| Instagram | instagram.com | Réseau social | Vidéos courtes, mentions par des créateurs | Faible | 0 € | 1 j | Bio, lien | `/perles-ceramique-em/` |
| Pinterest (compte pro) | business.pinterest.com | Moteur visuel | Trafic durable sur les guides (usages, dosage) | Faible | 0 € | 1 j | Compte pro, vérification du site | `/blog/` |
| Medium | medium.com | Publication | Article de fond lu par les IA | Contenu promotionnel mal vu : rester utile, transparence | 0 € | 1 j | Profil, article | page la plus pertinente |
| Revendeurs (magasins bio) | – | Mentions tierces | Un revendeur connu qui nomme la marque = citation forte | Aucun | 0 € | Continu | Fiche produit chez le revendeur | `/revendeurs/` |

### Priorité 3 : à éviter, ou seulement si vraiment pertinent

| Source | Pourquoi | Risque |
|---|---|---|
| Yelp France | Pensé pour les commerces avec lieu physique | Fiche refusée ou vide |
| Clutch | Annuaire d'agences B2B, hors sujet | Aucun bénéfice |
| Reddit | Utile seulement en participation sincère, avec affiliation déclarée | Bannissement si promotion |
| Qwant | Pas de fiche entreprise : s'appuie sur Bing | Rien à faire |
| Annuaires « SEO » en masse | Liens sans valeur, assimilables à du spam | Nuisible |
| Annuaires écologiques | À choisir un par un, selon leur audience réelle (vérifier qu'ils sont actifs et lus) | Faible si choisis |

## Étape 4 : plan sur 4 semaines (3 publications par semaine au maximum)

| Semaine | Site | Externe (après « OUI » du marchand) |
|---|---|---|
| 1 | Mentions légales complètes (SIREN, RCS, capital, TVA) ; horaires du service client ; fondatrice nommée si accord | 1. Merchant Center (flux soumis) · 2. Bing Webmaster Tools · 3. Page LinkedIn |
| 2 | Fiche technique des perles (données du fabricant) | 1. Article Medium (gourde) · 2. Trustpilot (profil) · 3. Participation Reddit (r/ZeroWaste) |
| 3 | Bouton « Laisser un avis » dans l'e-mail de suivi de commande (acheteurs réels uniquement) | 1. Google Business Profile (si l'adresse le permet) · 2. PagesJaunes · 3. Pinterest (5 épingles vers les guides) |
| 4 | Mesure : Search Console, Bing, test des 20 questions (`docs/seo/panel-prompts.md`) | 1. Deuxième contenu (blog partenaire ou Medium) · 2. Corrections selon les résultats |

## Étape 6 : exécution contrôlée

- Le marchand dit « GO étape X » ; je n'exécute que cette étape.
- Pour chaque publication, j'affiche d'abord la plateforme, l'URL, les identifiants
  nécessaires, le texte final, le lien et la raison, puis j'attends « OUI ».
- Je ne peux pas créer de compte ni publier depuis cette session : le marchand publie
  lui-même, ou avec Claude dans Chrome.
- Chaque publication est notée dans `docs/visibilite/backlinks-log.csv`.

## Étape 7 : suivi (à remplir chaque mois)

| URL de la fiche / publication | Indexée Google (oui/non) | Position estimée (requêtes cibles) | Trafic organique (Search Console) | Mentions de marque | Avis reçus | Prochaine action |
|---|---|---|---|---|---|---|
| https://aimezlanature.fr/ | oui | « aimez la nature perles » : à relever | à relever | – | 96 site, 816 Amazon | Merchant Center |
| (chaque nouvelle fiche) | | | | | | |

## Étape 4 : mesure (point de départ du 07/12/2026)

À relever **le 4 janvier 2027** (4 semaines après le lancement), puis chaque mois :
1. **Search Console** › Performances › 28 derniers jours : exporter « Requêtes » et « Pages » (CSV) et me les envoyer.
2. **Bing Webmaster Tools** (une fois le site importé) › Performances de recherche, et le rapport « AI Performance » s'il est disponible.
3. **Test des 20 questions** (`docs/seo/panel-prompts.md`) dans l'aperçu IA de Google, ChatGPT et Perplexity : noter « cité / non cité » et qui l'est à votre place.
4. **Profils créés** : envoyer leurs adresses pour le journal `backlinks-log.csv`.

Je compare ensuite avec ce point de départ et je propose les corrections : textes, liens, prochains profils.
