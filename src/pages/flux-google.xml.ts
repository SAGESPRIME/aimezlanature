/**
 * /flux-google.xml — flux produits pour Google Merchant Center (RSS 2.0 + g:).
 *
 * Remplace le flux que posait le plugin WooCommerce sous WordPress. GÉNÉRÉ à
 * chaque build depuis les mêmes données que les fiches (Sanity) : prix, stock
 * et frais de port ne peuvent pas diverger de ce que le client paie. Google
 * refuse un produit dont le prix du flux diffère de celui de la page.
 *
 * Frais de port : calculés par la même fonction que le panier et l'API de
 * paiement (src/data/livraison.mjs), pour un exemplaire du produit livré en
 * France.
 */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { products, SITE } from '../data/products';
import { getProductPhoto } from '../lib/productImages';
import { fraisLivraison } from '../data/livraison.mjs';

export const prerender = true;

const xml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const prix = (n: number) => `${n.toFixed(2)} EUR`;

async function imageProduit(slug: string, cms: unknown): Promise<string | undefined> {
  const urlCms = (cms as { url?: string } | undefined)?.url;
  if (urlCms) return `${urlCms}?w=1200&h=1200&fit=fill&bg=ffffff&fm=jpg&q=85`;
  const photo = getProductPhoto(slug);
  if (!photo) return undefined;
  const img = await getImage({ ...photo, width: 1080, height: 1080, format: 'jpg' });
  return `${SITE.url}${img.src}`;
}

export const GET: APIRoute = async () => {
  const items: string[] = [];

  for (const p of products) {
    const lien = `${SITE.url}/perles-ceramique-em/${p.slug}/`;
    const image = await imageProduit(p.slug, p.image);
    const port = fraisLivraison([{ poids: p.poids, qty: 1, offerte: p.livraisonOfferte }], SITE.livraison);

    const champs = [
      `<g:id>${xml(p.sku)}</g:id>`,
      `<g:title>${xml(p.name)}</g:title>`,
      `<g:description>${xml(p.metaDescription || p.description)}</g:description>`,
      `<g:link>${xml(lien)}</g:link>`,
      image ? `<g:image_link>${xml(image)}</g:image_link>` : '',
      `<g:availability>${p.inStock ? 'in_stock' : 'out_of_stock'}</g:availability>`,
      p.priceOriginal
        ? `<g:price>${prix(p.priceOriginal)}</g:price><g:sale_price>${prix(p.priceCurrent)}</g:sale_price>`
        : `<g:price>${prix(p.priceCurrent)}</g:price>`,
      `<g:condition>new</g:condition>`,
      `<g:brand>${xml(SITE.name)}</g:brand>`,
      `<g:mpn>${xml(p.sku)}</g:mpn>`,
      `<g:identifier_exists>no</g:identifier_exists>`,
      `<g:product_type>Perles de Céramique EM${p.includesBottle ? ' &gt; Gourdes' : ''}</g:product_type>`,
      `<g:shipping_weight>${p.poids} g</g:shipping_weight>`,
      port.frais !== null
        ? `<g:shipping><g:country>FR</g:country><g:price>${prix(port.frais)}</g:price></g:shipping>`
        : '',
      p.bestseller ? `<g:custom_label_0>bestseller</g:custom_label_0>` : '',
      `<g:custom_label_1>${p.livraisonOfferte ? 'livraison-offerte' : 'livraison-payante'}</g:custom_label_1>`,
    ].filter(Boolean);

    items.push(`<item>\n${champs.join('\n')}\n</item>`);
  }

  const corps = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${xml(SITE.name)}</title>
<link>${SITE.url}/</link>
<description>${xml(SITE.description)}</description>
${items.join('\n')}
</channel>
</rss>
`;

  return new Response(corps, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
