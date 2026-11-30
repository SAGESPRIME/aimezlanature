// @ts-check
/**
 * IndexNow : signale d'un coup les pages du site à Bing (et Yandex, Seznam,
 * Naver…), qui les explorent alors en quelques minutes au lieu de quelques
 * jours. Bing alimente ChatGPT Search et Copilot : c'est un levier GEO direct.
 * Module PUR (testé par tests/indexnow.test.mjs) ; l'envoi est fait par
 * server.mjs, une fois au démarrage de la PRODUCTION (chaque déploiement suit
 * une publication dans le Studio ou une mise à jour du code).
 *
 * La clé n'est pas un secret : le protocole exige qu'elle soit publiée dans
 * /<clé>.txt pour prouver que l'envoi vient du propriétaire du domaine.
 */
export const CLE_INDEXNOW = '48ca7b86a75cb6f33aa1e35a115487fb';
export const POINT_INDEXNOW = 'https://api.indexnow.org/indexnow';

/** URL listées dans un sitemap XML. @param {string} xml */
export function urlsDuSitemap(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

/**
 * Corps de la requête IndexNow (POST JSON), limité aux URL du domaine.
 * @param {string[]} urls
 * @param {string} origine ex. https://aimezlanature.fr
 */
export function corpsIndexNow(urls, origine) {
  const hote = new URL(origine).host;
  const liste = [...new Set(urls)].filter((u) => {
    try {
      return new URL(u).host === hote;
    } catch {
      return false;
    }
  });
  return {
    host: hote,
    key: CLE_INDEXNOW,
    keyLocation: `${origine}/${CLE_INDEXNOW}.txt`,
    urlList: liste.slice(0, 10000),
  };
}
