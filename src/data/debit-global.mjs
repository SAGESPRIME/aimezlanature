// @ts-check
/**
 * Limite de débit GLOBALE par adresse IP (toutes les pages et fichiers) —
 * protège le site contre les robots trop gourmands (aspirateurs, scanners).
 * Module PUR, utilisé par server.mjs, testé par tests/debit-global.test.mjs.
 *
 * Seau à jetons : chaque IP (IPv6 regroupée par /64, voir ip-client.mjs) a une
 * réserve de `capacite` requêtes qui se remplit de `parSeconde` par seconde.
 * Un visiteur qui ouvre une page consomme 30 à 40 requêtes (HTML, images,
 * scripts) puis le navigateur garde tout en cache : très loin de la limite.
 * Googlebot ou Bingbot (quelques requêtes par seconde) ne la touchent jamais.
 *
 * Les limites FINES des routes qui coûtent (paiement 10/min, formulaires
 * 5/min) restent dans src/lib/rateLimit.ts ; celle-ci vient en plus.
 */

/**
 * @param {{ capacite: number, parSeconde: number, maxCles?: number }} o
 */
export function creerLimiteurGlobal({ capacite, parSeconde, maxCles = 20000 }) {
  /** @type {Map<string, { jetons: number, t: number }>} */
  const seaux = new Map();
  /**
   * @param {string} cle
   * @param {number} [maintenant] millisecondes
   * @returns {{ autorise: boolean, attendreS: number }}
   */
  return function consommer(cle, maintenant = Date.now()) {
    let s = seaux.get(cle);
    if (s) {
      s.jetons = Math.min(capacite, s.jetons + ((maintenant - s.t) / 1000) * parSeconde);
      s.t = maintenant;
      seaux.delete(cle); // réinsertion en fin : la Map reste triée par activité
    } else {
      s = { jetons: capacite, t: maintenant };
      if (seaux.size >= maxCles) {
        // Éviction des 10 % les moins récemment actifs (jamais un vidage total).
        let n = Math.ceil(maxCles / 10);
        for (const k of seaux.keys()) {
          seaux.delete(k);
          if (--n <= 0) break;
        }
      }
    }
    seaux.set(cle, s);
    if (s.jetons >= 1) {
      s.jetons -= 1;
      return { autorise: true, attendreS: 0 };
    }
    return { autorise: false, attendreS: Math.max(1, Math.ceil((1 - s.jetons) / parSeconde)) };
  };
}
