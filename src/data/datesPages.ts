/**
 * Date de dernière modification des pages qui ne sont pas des fiches ou des
 * articles : sert à `og:updated_time`, donc au <lastmod> du sitemap
 * (astro.config.mjs). Google ignore un lastmod qui change à chaque build : on
 * ne donne donc QUE des dates réelles, la plus récente entre
 *   - la dernière modification du texte écrit dans le code (DATES_CODE, à
 *     mettre à jour quand on modifie la page),
 *   - la dernière modification des données affichées (FAQ, produits, articles).
 */
export const DATES_CODE = {
  accueil: '2026-12-04',
  aPropos: '2026-11-30',
  blog: '2026-12-04',
  cgv: '2026-11-25',
  commentCaMarche: '2026-11-30',
  contact: '2026-12-01',
  faq: '2026-11-24',
  mentionsLegales: '2026-12-03',
  collection: '2026-12-04',
  comparatif: '2026-11-30',
  revendeurs: '2026-11-24',
  utilisations: '2026-11-30',
} as const;

/** La date la plus récente (ISO), les valeurs absentes étant ignorées. */
export function plusRecente(...dates: (string | undefined | null)[]): string {
  const valides = dates.filter((d): d is string => Boolean(d) && !Number.isNaN(Date.parse(d as string)));
  return valides.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a));
}
