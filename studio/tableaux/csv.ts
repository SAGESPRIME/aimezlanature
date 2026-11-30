/**
 * Fichier CSV des tableaux du Studio (ouvert dans Excel) — logique pure,
 * testée par tests/csv.test.mjs.
 *
 * Sécurité (injection de formule, OWASP « CSV Injection ») : un nom de client
 * vient d'un champ libre (paiement Stripe, ancien site). « =HYPERLINK(…) »
 * deviendrait une formule active à l'ouverture dans Excel. Toute cellule de
 * TEXTE qui commence par = + - @ tabulation ou retour chariot est donc
 * préfixée d'une apostrophe : Excel l'affiche comme du texte. Les nombres
 * restent des nombres (montants négatifs compris).
 */
export function celluleCsv(v: unknown): string {
  if (v == null) return '';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v).replace('.', ',') : '';
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Contenu complet du fichier (avec l'indicateur UTF-8 attendu par Excel). */
export function fichierCsv(entetes: string[], lignes: unknown[][]): string {
  return '﻿' + [entetes, ...lignes].map((l) => l.map(celluleCsv).join(';')).join('\r\n');
}
