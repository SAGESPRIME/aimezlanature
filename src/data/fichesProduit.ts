/**
 * Compléments de conversion des fiches produit (sous le bouton d'achat) :
 * contenu du colis, avis mis en avant. Uniquement des faits déjà tenus
 * ailleurs sur le site (TrustStrip, BuyBox, descriptions) et des extraits
 * d'avis RÉELS vérifiés mot pour mot au build (extraitAvis).
 */
import { extraitAvis, type ExtraitAvis } from './reviews';

const GUIDE = 'Le guide d’utilisation, offert';
const EMBALLAGE = 'Un tube biodégradable et un sachet en coton BIO';

export const colis: Record<string, string[]> = {
  'pack-55-perles': ['55 Perles de Céramique EM®', EMBALLAGE, GUIDE],
  'pack-100-perles': ['100 Perles de Céramique EM®', EMBALLAGE, GUIDE],
  'pack-gourde-ceramique-em': [
    'La Gourde Écologique 500 ml, en verre double paroi',
    '100 Perles de Céramique EM®',
    'Un emballage biodégradable, sans plastique',
    GUIDE,
  ],
  'gourde-ecologique': [
    'La Gourde Écologique 500 ml, en verre double paroi',
    'Des Perles de Céramique EM® déjà logées dans son compartiment',
    GUIDE,
  ],
};

/** Le geste, d'après le guide du fabricant (mêmes chiffres que l'accueil). */
export const gestes = [
  '15 perles par litre (8 à 10 dans une gourde de 500 ml)',
  '30 minutes avant de servir',
  'Ébullition de 10 à 15 minutes tous les 3 à 6 mois',
];

const avisEnAvant: Record<string, () => ExtraitAvis> = {
  'pack-55-perles': () => extraitAvis('avis-pack-55-perles-024', 'Très pratique et économique. Plus d’achat de pack d’eau'),
  'pack-100-perles': () => extraitAvis('avis-pack-100-perles-015', 'Grâce à ce produit je n’achète presque plus d’eau en bouteille !'),
};

export const avisMisEnAvant = (slug: string): ExtraitAvis | undefined => avisEnAvant[slug]?.();
