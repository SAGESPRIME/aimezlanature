import { test } from 'node:test';
import assert from 'node:assert/strict';
import { optionsPaiement } from '../src/data/paiement-integre.mjs';

const base = { origine: 'https://aimezlanature.fr', annulation: '/pro/' };
test('intégré : demandé + clé publique du même mode', () => {
  const f = new URLSearchParams();
  const r = optionsPaiement(f, { ...base, demande: true, cleSecrete: 'rk_live_x', clePublique: 'pk_live_abc' });
  assert.equal(r.integre, true);
  assert.equal(f.get('ui_mode'), 'embedded');
  assert.equal(f.get('return_url'), 'https://aimezlanature.fr/commande-confirmee/?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(f.get('success_url'), null);
});
test('hébergé : non demandé, clé absente, ou modes différents', () => {
  for (const o of [
    { demande: false, cleSecrete: 'rk_live_x', clePublique: 'pk_live_abc' },
    { demande: true, cleSecrete: 'rk_live_x', clePublique: '' },
    { demande: true, cleSecrete: 'sk_test_x', clePublique: 'pk_live_abc' },
  ]) {
    const f = new URLSearchParams();
    const r = optionsPaiement(f, { ...base, ...o });
    assert.equal(r.integre, false);
    assert.equal(r.clePublique, '');
    assert.equal(f.get('ui_mode'), null);
    assert.equal(f.get('cancel_url'), 'https://aimezlanature.fr/pro/');
  }
});

test('carte bancaire uniquement, dans les deux modes', () => {
  for (const demande of [true, false]) {
    const f = new URLSearchParams();
    optionsPaiement(f, { ...base, demande, cleSecrete: 'rk_live_x', clePublique: 'pk_live_abc' });
    assert.equal(f.get('payment_method_types[0]'), 'card');
    assert.equal(f.get('payment_method_types[1]'), null);
    assert.equal(f.get('wallet_options[link][display]'), 'never');
  }
});
