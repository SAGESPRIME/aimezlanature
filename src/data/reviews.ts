/**
 * Avis clients — FAÇADE sur la collection `avis` (Sanity).
 *
 * ⚠️ Ce sont de VRAIS avis publiés par de vrais clients : ne jamais en
 * ajouter, en reformuler ni en inventer. Un avis non authentique est une
 * pratique commerciale trompeuse (art. L121-2 du Code de la consommation) et
 * viole les règles de Google sur les avis structurés.
 */
import { getCollection } from 'astro:content';

export interface Review {
  author: string;
  /** Date ISO de publication. */
  date: string | null;
  rating: number | null;
  /** Titre court laissé par le client, absent sur certains avis. */
  title: string | null;
  text: string;
}

const entrees = await getCollection('avis');
const tous = entrees.map((e) => e.data);

export interface ExtraitAvis {
  /** Prénom et initiale du nom (« Amine B. ») : l'avis complet reste sur la fiche. */
  auteur: string;
  produit: string;
  texte: string;
}

/**
 * Extrait MOT POUR MOT d'un avis publié, pour l'accueil et les fiches.
 * Le build échoue si l'avis n'existe plus ou si l'extrait n'est pas une
 * sous-chaîne exacte de son texte : on ne peut ni retoucher ni inventer.
 * Une coupe en début ou en fin d'avis est marquée par « … ».
 */
export function extraitAvis(id: string, extrait: string): ExtraitAvis {
  const avis = entrees.find((e) => e.id === id)?.data;
  if (!avis) throw new Error(`Avis « ${id} » introuvable : choisir un autre extrait.`);
  const debut = avis.texte.indexOf(extrait);
  if (debut === -1) throw new Error(`Avis « ${id} » : l'extrait n'est pas recopié mot pour mot.`);
  const majuscule = (m: string) => m.charAt(0).toLocaleUpperCase('fr') + m.slice(1);
  const [prenom, ...noms] = avis.auteur.trim().split(/\s+/);
  const nom = noms.length > 0 ? `${majuscule(prenom)} ${noms[noms.length - 1][0].toLocaleUpperCase('fr')}.` : prenom;
  // « … » seulement pour une coupe en milieu de phrase.
  const debutDePhrase = debut === 0 || /[.!?]\s*$/.test(avis.texte.slice(0, debut));
  const finDePhrase = /[.!?]\s*$/.test(extrait) || debut + extrait.length >= avis.texte.trim().length;
  const coupeAvant = debutDePhrase ? '' : '…';
  const coupeApres = finDePhrase ? '' : '…';
  return { auteur: nom, produit: avis.produit, texte: `${coupeAvant}${extrait}${coupeApres}` };
}

/** Avis d'un produit, du plus récent au plus ancien. */
export function reviewsFor(slug: string): Review[] {
  return tous
    .filter((a) => a.produit === slug)
    .map((a) => ({
      author: a.auteur,
      date: a.date,
      rating: a.note ?? null,
      title: a.titre ?? null,
      text: a.texte,
    }));
}
