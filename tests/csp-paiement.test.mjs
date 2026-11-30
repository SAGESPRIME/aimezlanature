// Stripe.js n'est autorisé que sur /paiement/ (CSP_PAIEMENT) ; le reste du site garde la CSP stricte.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CSP, CSP_PAIEMENT, CSP_VIDEO, PAGES_VIDEO } from '../src/data/securite.mjs';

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

test('CSP vidéo : seul le lecteur YouTube sans cookie, sur les pages qui ont une vidéo', () => {
  assert.ok(!CSP.includes('youtube'));
  assert.match(CSP_VIDEO, /frame-src [^;]*https:\/\/www\.youtube-nocookie\.com/);
  assert.ok(!CSP_VIDEO.includes("'unsafe-inline'"));
  assert.ok(!/script-src [^;]*youtube/.test(CSP_VIDEO));
  assert.deepEqual(PAGES_VIDEO, ['/comment-ca-marche/', '/perles-ceramique-em/pack-100-perles/']);
});
