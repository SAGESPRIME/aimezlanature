// Anti-spam du formulaire de contact : jeton signé (src/data/jeton-formulaire.mjs)
// et signaux de contenu (src/data/spam-contact.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signerJetonFormulaire, verifierJetonFormulaire, AGE_MINIMUM_MS, DUREE_JETON_MS } from '../src/data/jeton-formulaire.mjs';
import { signerJeton } from '../src/data/jeton-pro.mjs';
import { signauxSpam, refusContenu } from '../src/data/spam-contact.mjs';

const SECRET = 'x'.repeat(48);
const T0 = 1_800_000_000_000;

test('jeton : valide après 3 s, refusé trop tôt ou trop tard', () => {
  const j = signerJetonFormulaire(SECRET, T0);
  assert.equal(verifierJetonFormulaire(j, SECRET, T0 + AGE_MINIMUM_MS), 'ok');
  assert.equal(verifierJetonFormulaire(j, SECRET, T0 + 500), 'trop-rapide');
  assert.equal(verifierJetonFormulaire(j, SECRET, T0 + DUREE_JETON_MS + 1), 'expire');
});
test('jeton : absent, falsifié, autre secret, jeton revendeur → refusé', () => {
  const j = signerJetonFormulaire(SECRET, T0);
  assert.equal(verifierJetonFormulaire('', SECRET, T0 + 5000), 'absent');
  assert.equal(verifierJetonFormulaire(j.slice(0, -2) + 'AA', SECRET, T0 + 5000), 'invalide');
  assert.equal(verifierJetonFormulaire(j, 'y'.repeat(48), T0 + 5000), 'invalide');
  const faux = Buffer.from(JSON.stringify({ t: 'formulaire', iat: T0 - 60_000 })).toString('base64url') + '.' + j.split('.')[1];
  assert.equal(verifierJetonFormulaire(faux, SECRET, T0 + 5000), 'invalide');
  const pro = signerJeton({ id: 'revendeurs.abc', type: 'session' }, SECRET, 3600, T0);
  assert.equal(verifierJetonFormulaire(pro, SECRET, T0 + 5000), 'invalide');
});

test('contenu : spams typiques signalés', () => {
  assert.ok(signauxSpam({ nom: 'Mike', message: 'Visit https://a.example and https://b.example now' }).includes('liens'));
  assert.ok(signauxSpam({ nom: 'www.cheap-seo.com', message: 'Bonjour, une question' }).includes('lien dans le nom'));
  assert.ok(signauxSpam({ nom: 'Иван', message: 'Привет, хорошее предложение для вас' }).includes('alphabet étranger'));
  assert.ok(signauxSpam({ nom: 'Anna', message: 'We can boost your SEO and backlinks quickly.' }).includes('vocabulaire de spam'));
  assert.ok(signauxSpam({ nom: 'John', message: 'Hello, we are interested in your business and we offer services for your website.' }).includes('message en anglais'));
});
test('contenu : messages de clients ordinaires, aucun signal', () => {
  for (const message of [
    'Bonjour, combien de perles faut-il pour une carafe de 2 litres ? Merci',
    'Ma commande ALN-MZGA0HME n’est pas encore arrivée, pouvez-vous vérifier ?',
    'Hello, I live in Belgium. Je voudrais commander deux packs, merci !',
  ]) assert.deepEqual(signauxSpam({ nom: 'Marie Dupont', message }), [], message);
});

// Spams reçus le 01/12/2026 (relevés par le marchand), réduits à leur forme.
test('refus visible : un lien hors « Ma commande », le nom recopié dans N° de commande', () => {
  const base = { nom: 'Jeffer Ogera', commande: '', sujet: 'produit' };
  assert.equal(refusContenu({ ...base, message: 'Pack 55 ou pack 100 ? Voir https://je-partage.online/x' }), 'lien');
  assert.equal(refusContenu({ ...base, sujet: 'revendeur', message: 'More traffic for your shop: u.to/abc or www.vantovo.example' }), 'lien');
  assert.equal(refusContenu({ ...base, message: 'Gagnez 50 000 $ : telegra.ph/gain-rapide' }), 'lien');
  assert.equal(refusContenu({ ...base, message: 'Mon email est marie@gmail.com, merci de me répondre.' }), null);
  assert.equal(refusContenu({ ...base, message: 'J’en mets 15 par litre, soit 2,5 L/jour environ.' }), null);
  assert.equal(refusContenu({ nom: 'CharlesNaw', commande: 'CharlesNaw', sujet: 'autre', message: 'Earn 50 000 000 $ per month' }), 'commande-nom');
  assert.equal(refusContenu({ nom: 'RobertFaugs', commande: 'robertfaugs ', sujet: 'produit', message: 'Faint yw pris y cynnyrch?' }), 'commande-nom');
});
test('refus visible : un vrai client passe, y compris un lien pour « Ma commande »', () => {
  assert.equal(refusContenu({ nom: 'Marie Dupont', commande: '', sujet: 'produit', message: 'Bonjour, combien de perles pour 2 litres ?' }), null);
  const colis = { nom: 'Marie Dupont', commande: 'ALN-MZGA0HME', sujet: 'commande', message: 'Photo du colis abîmé : https://photos.example/colis' };
  assert.equal(refusContenu(colis), null);
  assert.deepEqual(signauxSpam(colis), []);
  assert.deepEqual(signauxSpam({ ...colis, commande: '' }), ['lien']);
});
