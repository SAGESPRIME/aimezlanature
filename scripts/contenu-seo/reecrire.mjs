#!/usr/bin/env node
/**
 * Applique un lot de REMPLACEMENTS de texte exacts (export `remplacements`) aux
 * articles et FAQ publiés dans Sanity, puis au seed.
 *
 *   node scripts/contenu-seo/reecrire.mjs <lot.mjs>               # simulation (aucune écriture)
 *   node scripts/contenu-seo/reecrire.mjs <lot.mjs> --sanity      # écriture (publie)
 *   node scripts/contenu-seo/reecrire.mjs --restaurer <sauvegarde.json> --sanity
 *
 * Les remplacements portent sur les champs texte et sur le texte de chaque
 * morceau (« span ») des paragraphes : les liens et la mise en forme restent.
 * Avant toute écriture, les documents d'origine sont sauvegardés (chemin
 * affiché) : --restaurer les remet à l'identique.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const ecrire = args.includes('--sanity');
const projet = process.env.SANITY_PROJECT_ID ?? '0lgh06ly';
const dataset = process.env.SANITY_DATASET ?? 'production';
const base = `https://${projet}.api.sanity.io/v2025-02-19/data`;
const entetes = { 'Content-Type': 'application/json', ...(process.env.SANITY_WRITE_TOKEN ? { Authorization: `Bearer ${process.env.SANITY_WRITE_TOKEN}` } : {}) };

async function muter(mutations) {
  const r = await fetch(`${base}/mutate/${dataset}`, { method: 'POST', headers: entetes, body: JSON.stringify({ mutations }) });
  if (!r.ok) throw new Error(`Sanity : HTTP ${r.status} ${await r.text()}`);
  return r.json();
}
const sansMeta = (d) => Object.fromEntries(Object.entries(d).filter(([k]) => !['_rev', '_createdAt', '_updatedAt'].includes(k)));

if (args[0] === '--restaurer') {
  const docs = JSON.parse(readFileSync(args[1], 'utf8'));
  console.log(`${docs.length} document(s) à restaurer`);
  if (ecrire) console.log(await muter(docs.map((d) => ({ createOrReplace: sansMeta(d) }))));
  process.exit(0);
}

const lot = await import(pathToFileURL(resolve(args[0])).href);
const remplacements = lot.remplacements;
const q = encodeURIComponent('*[_type in ["article","faq"] && !(_id in path("drafts.**"))]');
const docs = (await (await fetch(`${base}/query/${dataset}?query=${q}`, { headers: entetes })).json()).result;
const usages = new Array(remplacements.length).fill(0);

function remplacer(texte) {
  let t = texte;
  remplacements.forEach(([a, b], i) => {
    if (t.includes(a)) { usages[i] += t.split(a).length - 1; t = t.split(a).join(b); }
  });
  return t;
}
function parcourir(n) {
  if (typeof n === 'string') return remplacer(n);
  if (Array.isArray(n)) return n.map(parcourir);
  if (n && typeof n === 'object') {
    const o = {};
    for (const [k, v] of Object.entries(n)) {
      o[k] = k.startsWith('_') || ['slug', 'url', 'href', 'sources', 'style', 'listItem', 'marks', 'page', 'categorie'].includes(k) ? v : parcourir(v);
    }
    return o;
  }
  return n;
}

const changes = [];
for (const d of docs) {
  const nouveau = parcourir(d);
  if (JSON.stringify(nouveau) !== JSON.stringify(d)) changes.push({ avant: d, apres: nouveau });
}
console.log(`${changes.length} document(s) modifié(s) : ${changes.map((c) => c.avant._id).join(', ')}`);
remplacements.forEach(([a], i) => { if (!usages[i]) console.log(`⚠️  remplacement non trouvé : « ${a.slice(0, 70)}… »`); });

const dossier = resolve(process.env.TMPDIR ?? '/tmp', 'reecrire-sauvegardes');
mkdirSync(dossier, { recursive: true });
const sauvegarde = resolve(dossier, `sauvegarde-${Date.now()}.json`);
writeFileSync(sauvegarde, JSON.stringify(changes.map((c) => c.avant), null, 1));
writeFileSync(sauvegarde.replace('sauvegarde-', 'apres-'), JSON.stringify(changes.map((c) => c.apres), null, 1));
console.log(`Sauvegarde : ${sauvegarde}`);

if (ecrire && changes.length) {
  const r = await muter(changes.map((c) => ({ createOrReplace: sansMeta(c.apres) })));
  console.log(`Sanity : ${r.results?.length ?? 0} document(s) publiés, transaction ${r.transactionId}`);
}
