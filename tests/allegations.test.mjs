// Garde-fou des allégations (contenu/allegations.json) : chaque règle « dynamisation »
// attrape son exemple, et le vocabulaire courant du site passe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { termes } = JSON.parse(readFileSync(new URL('../contenu/allegations.json', import.meta.url), 'utf8'));
const touche = (/** @type {string} */ texte) =>
  termes.filter((t) => new RegExp(t.motif, 'giu').test(texte)).map((t) => `${t.niveau}:${t.id}`);

test('dynamisation : les promesses sans preuve sont refusées', () => {
  for (const p of [
    'Une meilleure hydratation cellulaire grâce aux perles.',
    "L'eau passe plus vite par les aquaporines.",
    'Les perles émettent des infrarouges lointains.',
    'La tension superficielle baisse de 15 %.',
    'Une eau vibrant à 528 Hz.',
    'Des fréquences naturelles transmises à l’eau.',
    "Les perles restructurent l'eau.",
    'Une structure moléculaire plus vivante.',
  ]) assert.ok(touche(p).includes('erreur:dynamisation-pseudo'), p);
});
test('dynamisation : promettre que les perles « dynamisent » l’eau est signalé', () => {
  assert.deepEqual(touche('Les perles dynamisent l’eau du robinet.'), ['vigilance:eau-dynamisee']);
  assert.deepEqual(touche('Une eau vivante, comme à la source.'), ['vigilance:eau-dynamisee']);
});
test('dynamisation : l’expression recherchée, expliquée, passe', () => {
  for (const p of ['On parle souvent d’eau dynamisée.', 'Comment dynamiser son eau avec des perles ?', 'Eau dynamisée : le guide des perles de céramique EM'])
    assert.deepEqual(touche(p), [], p);
});
test('vocabulaire courant du site : aucun constat', () => {
  for (const p of [
    'Faites bouillir les perles 10 à 15 minutes tous les 3 à 6 mois.',
    'À quelle fréquence faut-il nettoyer les perles ?',
    'Une eau du robinet agréable à boire, sans goût de chlore selon le fabricant.',
    'Comptez 15 perles par litre et 30 minutes avant de servir.',
  ]) assert.deepEqual(touche(p), [], p);
});
