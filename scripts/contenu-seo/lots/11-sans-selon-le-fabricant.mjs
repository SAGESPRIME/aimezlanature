/**
 * Lot 11 (30/11/2026) — demande du marchand : plus de « selon le fabricant » dans les
 * textes de vente (« un vendeur qui n'a pas confiance dans son produit »).
 * Fiches produit (description, questions) et les 2 FAQ affichées sur la collection
 * et sur Utilisations : l'effet sur le goût, le chlore et le tartre est dit à la
 * voix du vendeur, sans le renforcer. Les articles du blog gardent leur source
 * (« selon le guide du fabricant ») : ce sont des pages sourcées.
 * Valeurs d'avant lues dans le seed (= Sanity) : --annuler les remet.
 */
import { readFileSync } from 'node:fs';

const seed = readFileSync(new URL('../../../contenu/seed.ndjson', import.meta.url), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const doc = (id) => seed.find((d) => d._id === id);

const REMPLACEMENTS = [
  ["avec un goût de chlore atténué selon le fabricant.", 'avec un goût de chlore atténué.'],
  ["Le fabricant leur attribue trois effets sur l'eau du robinet : ", "Dans l'eau du robinet, elles apportent trois choses : "],
  ["Le fabricant leur attribue trois effets sur l'eau : ", "Dans l'eau, elles apportent trois choses : "],
  ["Plus de 10 ans d'usage selon le fabricant.", 'Les perles servent plus de 10 ans.'],
  ["Selon le fabricant, le goût et l'odeur de chlore s'atténuent.", "Le goût et l'odeur de chlore s'atténuent."],
  ["Selon le fabricant, le goût et l'odeur de chlore s'atténuent et le tartre se dépose moins.", "Le goût et l'odeur de chlore s'atténuent et le tartre se dépose moins."],
  ['Selon le guide du fabricant, plus de 10 ans, à condition', 'Plus de 10 ans, à condition'],
  ['Selon le fabricant, elles limitent les dépôts de tartre', 'Elles limitent les dépôts de tartre'],
];
const remplacer = (texte) => REMPLACEMENTS.reduce((t, [a, b]) => t.split(a).join(b), texte);

function patch(id, champ) {
  const avant = doc(id)[champ];
  const apres = typeof avant === 'string'
    ? remplacer(avant)
    : avant.map((q) => ({ ...q, reponse: remplacer(q.reponse) }));
  if (JSON.stringify(apres) === JSON.stringify(avant)) throw new Error(`Lot 11 : rien à changer dans ${id}.${champ}`);
  return { id, set: { [champ]: apres }, avant: { [champ]: avant } };
}

export const patches = [
  patch('produit-pack-55-perles', 'description'),
  patch('produit-pack-55-perles', 'questions'),
  patch('produit-pack-100-perles', 'description'),
  patch('produit-pack-100-perles', 'questions'),
  patch('faq-collection-02', 'reponse'),
  patch('faq-utilisations-01', 'reponse'),
];
