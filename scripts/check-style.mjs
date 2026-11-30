#!/usr/bin/env node
// @ts-check
/**
 * Écriture humaine des articles (skill .claude/skills/ecriture-blog) : repère
 * les tournures typiques des textes générés (WP:AISIGNS), contenu/style.json.
 *
 *   - BROUILLON d'article ou de FAQ : erreur (bloque la CI) — un nouvel article
 *     doit être propre avant que le marchand ne le relise ;
 *   - document publié : signalement seulement (réécriture au cas par cas) ;
 *   - règles « vigilance » et mesures de rythme : toujours signalement.
 *
 * Usage : node scripts/check-style.mjs [contenu.ndjson] [--id=article-xxx]
 */
import { readFileSync } from 'node:fs';
import { extraireArticle, analyser } from './style-texte.mjs';

const SOURCE = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'contenu/seed.ndjson';
const seul = process.argv.find((a) => a.startsWith('--id='))?.slice(5);
const { regles, mesures } = JSON.parse(readFileSync(new URL('../contenu/style.json', import.meta.url), 'utf8'));

const documents = readFileSync(SOURCE, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
let erreurs = 0;
let signalements = 0;
/** @type {Record<string, number>} */ const parDoc = {};
for (const d of documents) {
  if (!['article', 'faq'].includes(d._type)) continue;
  const id = String(d._id).replace(/^drafts\./, '');
  if (seul && id !== seul) continue;
  const brouillon = String(d._id).startsWith('drafts.');
  for (const c of analyser(extraireArticle(d), regles, mesures)) {
    const bloquant = brouillon && !c.vigilance;
    const ligne = `${bloquant ? '❌' : '⚠️ '} ${brouillon ? '(brouillon) ' : ''}${id} [règle ${c.regle} · ${c.id}] « ${c.extrait} » — ${c.raison}`;
    console.log(ligne);
    if (bloquant) erreurs++;
    else signalements++;
    parDoc[id] = (parDoc[id] ?? 0) + 1;
  }
}
const tri = Object.entries(parDoc).sort((a, b) => b[1] - a[1]);
if (tri.length) console.log('\nPar document : ' + tri.map(([k, v]) => `${k} ${v}`).join(' · '));
console.log(`\nStyle : ${erreurs} erreur(s), ${signalements} signalement(s).`);
process.exit(erreurs ? 1 : 0);
