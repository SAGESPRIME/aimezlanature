// IndexNow : corps de requête et lecture du sitemap.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { urlsDuSitemap, corpsIndexNow, CLE_INDEXNOW } from '../src/data/indexnow.mjs';

test('la clé est publiée dans public/<clé>.txt', () => {
  assert.match(CLE_INDEXNOW, /^[a-f0-9]{32}$/);
  assert.equal(readFileSync(new URL(`../public/${CLE_INDEXNOW}.txt`, import.meta.url), 'utf8').trim(), CLE_INDEXNOW);
});

test('corps : URL du domaine seulement, sans doublon, clé et emplacement', () => {
  const xml = '<urlset><url><loc>https://aimezlanature.fr/</loc></url><url><loc>https://aimezlanature.fr/faq/</loc></url><url><loc>https://aimezlanature.fr/faq/</loc></url><url><loc>https://autre.example/x</loc></url></urlset>';
  const c = corpsIndexNow(urlsDuSitemap(xml), 'https://aimezlanature.fr');
  assert.deepEqual(c.urlList, ['https://aimezlanature.fr/', 'https://aimezlanature.fr/faq/']);
  assert.equal(c.host, 'aimezlanature.fr');
  assert.equal(c.keyLocation, `https://aimezlanature.fr/${CLE_INDEXNOW}.txt`);
});
