// @ts-check
/**
 * Analyse d'écriture d'un article (règles de contenu/style.json) — logique
 * pure, testée par tests/style.test.mjs, utilisée par scripts/check-style.mjs.
 */

/** @typedef {{ id: string, regle: number, motif: string, raison: string, mot?: boolean, titres?: boolean, niveau?: 'vigilance' }} Regle */
/** @typedef {{ ecartTypeMinMots: number, phrasesMinPourRythme: number, grasMaxPour1000Mots: number, listesMaxPart: number }} Mesures */

/** @param {Regle} r */
export function compiler(r) {
  const motif = r.mot ? `(?<![\\p{L}\\p{N}])(?:${r.motif})(?![\\p{L}\\p{N}])` : r.motif;
  return new RegExp(motif, r.titres ? 'giu' : 'giu');
}

/** Découpe en phrases (fin . ! ? …, ou fin de paragraphe). @param {string} texte */
export function phrases(texte) {
  return texte
    .split(/(?<=[.!?…])\s+|\n+/u)
    .map((p) => p.trim())
    .filter((p) => p.split(/\s+/).length >= 3);
}

const mots = (/** @type {string} */ p) => p.split(/\s+/).filter(Boolean).length;

/**
 * Extrait d'un document article (ou FAQ) : paragraphes, titres, mesures de mise en forme.
 * @param {any} d
 */
export function extraireArticle(d) {
  /** @type {string[]} */ const paragraphes = [];
  /** @type {string[]} */ const titres = [];
  let blocs = 0;
  let listes = 0;
  let gras = 0;
  const bloc = (/** @type {any} */ b) => {
    if (b?._type !== 'block') return;
    blocs++;
    if (b.listItem) listes++;
    for (const s of b.children ?? []) if ((s.marks ?? []).includes('strong')) gras++;
    const t = (b.children ?? []).map((/** @type {any} */ s) => s.text ?? '').join('');
    if (/^h[1-6]$/.test(b.style ?? '')) titres.push(t);
    else paragraphes.push(t);
  };
  for (const champ of ['chapo', 'extrait', 'reponseCourte', 'metaDescription']) if (typeof d[champ] === 'string') paragraphes.push(d[champ]);
  if (typeof d.titre === 'string') titres.push(d.titre);
  for (const s of d.sections ?? []) {
    if (s.titre) titres.push(s.titre);
    for (const b of s.contenu ?? []) bloc(b);
  }
  for (const b of Array.isArray(d.corps) ? d.corps : []) bloc(b);
  for (const q of d.faq ?? []) {
    if (q.question) titres.push(q.question);
    if (typeof q.reponse === 'string') paragraphes.push(q.reponse);
    else for (const b of q.reponse ?? []) bloc(b);
  }
  if (d._type === 'faq') {
    if (d.question) titres.push(d.question);
    if (typeof d.reponse === 'string') paragraphes.push(d.reponse);
    else for (const b of d.reponse ?? []) bloc(b);
  }
  return { paragraphes, titres, blocs, listes, gras };
}

/**
 * @param {{ paragraphes: string[], titres: string[], blocs: number, listes: number, gras: number }} a
 * @param {Regle[]} regles
 * @param {Mesures} mesures
 * @returns {{ id: string, regle: number, extrait: string, raison: string, vigilance: boolean }[]}
 */
export function analyser(a, regles, mesures) {
  /** @type {{ id: string, regle: number, extrait: string, raison: string, vigilance: boolean }[]} */
  const constats = [];
  const texte = a.paragraphes.join('\n');
  for (const r of regles) {
    const re = compiler(r);
    const cibles = r.titres ? a.titres.map((t) => t.trim()) : [texte, ...a.titres];
    for (const c of cibles) {
      for (const m of c.matchAll(re)) {
        const i = m.index ?? 0;
        constats.push({
          id: r.id,
          regle: r.regle,
          extrait: c.slice(Math.max(0, i - 40), i + m[0].length + 40).replace(/\s+/g, ' ').trim(),
          raison: r.raison,
          vigilance: r.niveau === 'vigilance',
        });
      }
    }
  }
  // Règle 8 : rythme et mise en forme (signalements, jamais bloquants).
  const ps = phrases(texte);
  if (ps.length >= mesures.phrasesMinPourRythme) {
    const n = ps.map(mots);
    const moy = n.reduce((s, x) => s + x, 0) / n.length;
    const et = Math.sqrt(n.reduce((s, x) => s + (x - moy) ** 2, 0) / n.length);
    if (et < mesures.ecartTypeMinMots)
      constats.push({ id: 'rythme-monotone', regle: 8, extrait: `écart-type ${et.toFixed(1)} mots (moyenne ${moy.toFixed(0)})`, raison: 'Phrases de longueur trop régulière : mêler phrases courtes et longues.', vigilance: true });
  }
  const total = mots(texte);
  if (total > 0 && (a.gras * 1000) / total > mesures.grasMaxPour1000Mots)
    constats.push({ id: 'trop-de-gras', regle: 8, extrait: `${a.gras} passages en gras pour ${total} mots`, raison: 'Limiter le gras aux 2-3 informations clés.', vigilance: true });
  if (a.blocs >= 10 && a.listes / a.blocs > mesures.listesMaxPart)
    constats.push({ id: 'trop-de-listes', regle: 8, extrait: `${a.listes} puces sur ${a.blocs} paragraphes`, raison: 'Trop de listes : écrire des paragraphes.', vigilance: true });
  return constats;
}
