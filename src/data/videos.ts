/**
 * Vidéos de la chaîne YouTube Aimez la Nature intégrées au site.
 * Miniature hébergée sur le site (src/assets/video/) : aucune image ni script
 * YouTube n'est chargé tant que le visiteur ne lance pas la vidéo.
 */
import miniatureCarafe from '../assets/video/carafe-perles-short.jpg';

export interface Video {
  id: string;
  titre: string;
  description: string;
  datePublication: string;
  miniature: typeof miniatureCarafe;
}

export const VIDEO_CARAFE: Video = {
  id: '8MdNdGj6bpI',
  titre: 'Utiliser les perles de céramique EM dans une carafe d’eau',
  description:
    'Démonstration en vidéo par Aimez la Nature : l’utilisation des perles de céramique EM dans une carafe d’eau du robinet.',
  // Date de mise en ligne relevée sur YouTube ; l'heure exacte n'est pas publiée,
  // fixée à midi heure de Paris. Google exige date + heure + fuseau (uploadDate).
  datePublication: '2022-09-26T12:00:00+02:00',
  miniature: miniatureCarafe,
};
