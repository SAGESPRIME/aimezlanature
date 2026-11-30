// Limite de débit globale (robots) : seau à jetons par IP.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creerLimiteurGlobal } from '../src/data/debit-global.mjs';

test('une rafale au-delà de la réserve est refusée, puis la réserve se remplit', () => {
  const lim = creerLimiteurGlobal({ capacite: 200, parSeconde: 20 });
  let refus = 0;
  for (let i = 0; i < 300; i++) if (!lim('1.2.3.4', 0).autorise) refus++;
  assert.equal(refus, 100);
  const r = lim('1.2.3.4', 0);
  assert.equal(r.autorise, false);
  assert.ok(r.attendreS >= 1);
  assert.equal(lim('1.2.3.4', 1000).autorise, true); // 1 s plus tard : 20 jetons de plus
});

test('chaque IP a sa propre réserve ; une visite normale passe toujours', () => {
  const lim = creerLimiteurGlobal({ capacite: 200, parSeconde: 20 });
  for (let i = 0; i < 250; i++) lim('9.9.9.9', 0);
  for (let i = 0; i < 40; i++) assert.equal(lim('5.6.7.8', 0).autorise, true);
});

test('robot régulier à 10 requêtes par seconde : jamais bloqué', () => {
  const lim = creerLimiteurGlobal({ capacite: 200, parSeconde: 20 });
  for (let i = 0; i < 3000; i++) assert.equal(lim('66.249.66.1', i * 100).autorise, true);
});

test('mémoire bornée : éviction partielle au-delà du maximum de clés', () => {
  const lim = creerLimiteurGlobal({ capacite: 2, parSeconde: 1, maxCles: 100 });
  for (let i = 0; i < 1000; i++) lim(`10.0.${Math.floor(i / 256)}.${i % 256}`, 0);
  lim('a', 0);
  lim('a', 0);
  assert.equal(lim('a', 0).autorise, false); // la clé active est conservée
});
