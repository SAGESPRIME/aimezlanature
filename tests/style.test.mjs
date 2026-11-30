// Écriture humaine (contenu/style.json) : chaque règle attrape son exemple, une phrase propre passe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyser } from '../scripts/style-texte.mjs';

const { regles, mesures } = JSON.parse(readFileSync(new URL('../contenu/style.json', import.meta.url), 'utf8'));
const ids = (/** @type {string} */ texte, titres = []) =>
  analyser({ paragraphes: [texte], titres, blocs: 1, listes: 0, gras: 0 }, regles, mesures).map((c) => c.id);

test('règle 1 : vocabulaire IA (français et anglais)', () => {
  assert.ok(ids("Le chlore joue un rôle crucial dans l'eau.").includes('vocabulaire-ia'));
  assert.ok(ids('Plongeons dans le monde des perles.').includes('vocabulaire-ia-verbes'));
  assert.ok(ids('Ce choix témoigne d’un engagement.').includes('vocabulaire-ia-verbes'));
  assert.ok(ids('A pivotal step.').includes('vocabulaire-ia-anglais'));
});
test('règle 2 : gérondif analytique en fin de phrase', () => {
  assert.ok(ids('Les ventes ont doublé, soulignant l’intérêt des clients.').includes('gerondif-final'));
});
test('règle 3 : parallélisme négatif', () => {
  assert.ok(ids('Ce n’est pas seulement une carafe, mais un mode de vie.').includes('parallelisme-negatif'));
  assert.ok(ids('Non seulement elles filtrent, mais elles décorent.').includes('parallelisme-negatif'));
});
test('règle 4 : attribution vague', () => {
  assert.ok(ids('Les experts estiment que le goût change.').includes('attribution-vague'));
  assert.ok(ids('Des études montrent un effet.').includes('attribution-vague'));
});
test('règles 5, 6, 7, 9', () => {
  assert.ok(ids('Ce geste est un symbole de respect.').includes('importance-symbolique'));
  assert.ok(ids('Texte.', ['Défis et perspectives']).includes('titres-formulaires'));
  assert.ok(ids('Malgré ces défis, la carafe reste utile.').includes('conclusion-formulaire'));
  assert.ok(ids('Un village niché au cœur des Alpes.').includes('ton-brochure'));
  assert.ok(ids('Il est important de noter que le chlore s’évapore.').includes('meta-commentaire'));
});
test('règle 8 : rythme monotone signalé, en vigilance', () => {
  const p = Array.from({ length: 16 }, () => 'Le chlore part en quelques heures dans une carafe ouverte au frigo.').join(' ');
  const c = analyser({ paragraphes: [p], titres: [], blocs: 1, listes: 0, gras: 0 }, regles, mesures);
  assert.ok(c.some((x) => x.id === 'rythme-monotone' && x.vigilance));
});
test('phrase propre et mots proches : aucun constat', () => {
  const propre = 'Nous avons laissé une carafe ouverte une nuit au réfrigérateur. Le matin, le goût de chlore avait disparu. L’Anses l’explique dans sa fiche sur le chlore (2023).';
  assert.deepEqual(ids(propre), []);
  assert.deepEqual(ids('Une gourde robuste et légère.').filter((i) => i !== 'robuste'), []);
  assert.deepEqual(ids('Un paysagiste, une véritablement bonne idée ? Non : une crucialité inventée.'), []);
});
