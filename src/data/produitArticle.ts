/**
 * Produit proposé au milieu de chaque article du blog (EncartProduit) : celui
 * qui répond à la question de l'article. Par défaut, le Pack 100 (best-seller).
 * Si le produit choisi n'est plus en stock, on retombe sur le Pack 100.
 */
import { getProduct, type Product } from './products';

const PAR_DEFAUT = 'pack-100-perles';

const choix: Record<string, { slug: string; accroche: string }> = {
  'gourde-filtrante': { slug: 'pack-gourde-ceramique-em', accroche: 'La gourde en verre et 100 perles, pour boire l’eau du robinet partout' },
  'perles-de-ceramique-une-solution-ecologique-et-economique': { slug: 'pack-100-perles', accroche: 'De quoi équiper la carafe, la bouilloire et le lave-vaisselle' },
  'anti-calcaire-naturel-bouilloire': { slug: 'pack-55-perles', accroche: '30 perles pour la carafe, 25 pour la bouilloire ou la cafetière' },
  'gout-de-chlore-eau-du-robinet': { slug: 'pack-55-perles', accroche: '30 perles pour une carafe de 2 litres, 25 pour la bouilloire' },
};

export function produitPourArticle(slugArticle: string): { produit: Product; accroche: string } {
  const c = choix[slugArticle];
  const voulu = c ? getProduct(c.slug) : undefined;
  if (voulu?.inStock) return { produit: voulu, accroche: c!.accroche };
  const defaut = getProduct(PAR_DEFAUT);
  if (!defaut) throw new Error(`Produit par défaut « ${PAR_DEFAUT} » introuvable`);
  return { produit: defaut, accroche: 'Carafe, bouilloire, lave-vaisselle : le format famille' };
}
