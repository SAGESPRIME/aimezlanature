/**
 * Page /paiement/ : monte le formulaire Stripe intégré (Embedded Checkout)
 * avec la session préparée par le panier (sessionStorage « aln_paiement_v1 »).
 * Aucune donnée de carte ne passe par notre site : tout se passe dans le cadre
 * sécurisé de Stripe.
 */
(function () {
  'use strict';
  var attente = document.getElementById('paiement-attente');
  var erreur = document.getElementById('paiement-erreur');
  var cible = document.getElementById('paiement-stripe');

  function echec() {
    if (attente) attente.hidden = true;
    if (erreur) erreur.hidden = false;
  }

  var session = null;
  try { session = JSON.parse(sessionStorage.getItem('aln_paiement_v1')); } catch (e) { /* stockage bloqué */ }
  // Retour : le panier du site, ou l'espace revendeurs (/pro/).
  var retour = session && session.retour === '/pro/' ? '/pro/' : '/panier/';
  document.querySelectorAll('[data-retour]').forEach(function (a) { a.setAttribute('href', retour); });
  if (!session || !session.clientSecret || !session.cleStripe) {
    window.location.replace(retour);
    return;
  }

  var script = document.createElement('script');
  script.src = 'https://js.stripe.com/v3/';
  script.onerror = echec;
  script.onload = function () {
    try {
      var stripe = window.Stripe(session.cleStripe, { locale: 'fr' });
      var init = stripe.initEmbeddedCheckout || stripe.createEmbeddedCheckoutPage;
      init.call(stripe, {
        fetchClientSecret: function () { return Promise.resolve(session.clientSecret); },
      })
        .then(function (checkout) {
          checkout.mount(cible);
          if (attente) attente.hidden = true;
        })
        .catch(echec);
    } catch (e) {
      echec();
    }
  };
  document.head.appendChild(script);
})();
