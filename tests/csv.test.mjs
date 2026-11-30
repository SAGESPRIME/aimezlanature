// Export Excel du Studio : pas d'injection de formule (OWASP CSV Injection).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { celluleCsv, fichierCsv } from '../studio/tableaux/csv.ts';

test('une formule saisie comme nom devient du texte', () => {
  assert.equal(celluleCsv('=1+1'), "'=1+1");
  assert.equal(celluleCsv('+33 6 00'), "'+33 6 00");
  assert.equal(celluleCsv('-2+3'), "'-2+3");
  assert.equal(celluleCsv('@SUM(A1)'), "'@SUM(A1)");
  assert.equal(celluleCsv('\t=1'), "'\t=1");
  assert.equal(celluleCsv('=HYPERLINK("https://x.example";"Voir")'), `"'=HYPERLINK(""https://x.example"";""Voir"")"`);
});
test('textes et nombres ordinaires inchangés', () => {
  assert.equal(celluleCsv('Marie Dupont'), 'Marie Dupont');
  assert.equal(celluleCsv(29.9), '29,9');
  assert.equal(celluleCsv(-5), '-5');
  assert.equal(celluleCsv(null), '');
  assert.equal(celluleCsv('a;b'), '"a;b"');
});
test('fichier : indicateur UTF-8, séparateur point-virgule', () => {
  assert.equal(fichierCsv(['Nom', 'Total'], [['=x', 10.5]]), "﻿Nom;Total\r\n'=x;10,5");
});
