// Stripe.js n'est autorisé que sur /paiement/ (CSP_PAIEMENT) ; le reste du site garde la CSP stricte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CSP, CSP_PAIEMENT } from '../src/data/securite.mjs';

test('CSP générale : aucun domaine Stripe, aucun unsafe-inline', () => {
  assert.ok(!CSP.includes('stripe.com'));
  assert.ok(!CSP.includes("'unsafe-inline'"));
});
test('CSP de /paiement/ : Stripe.js et ses cadres, toujours sans unsafe-inline', () => {
  assert.match(CSP_PAIEMENT, /script-src [^;]*https:\/\/js\.stripe\.com/);
  assert.match(CSP_PAIEMENT, /frame-src [^;]*https:\/\/checkout\.stripe\.com/);
  assert.match(CSP_PAIEMENT, /connect-src [^;]*https:\/\/api\.stripe\.com/);
  assert.ok(!CSP_PAIEMENT.includes("'unsafe-inline'"));
  assert.match(CSP_PAIEMENT, /frame-ancestors 'none'/);
});
