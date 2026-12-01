/**
 * Amélioration progressive du formulaire de contact (/contact/) : jeton
 * anti-robot demandé au serveur dès l'ouverture de la page
 * (/api/formulaire/jeton), envoi sans rechargement (les champs restent remplis
 * en cas d'erreur), message d'erreur sous le bouton. Sans JavaScript, le
 * serveur refuse l'envoi et propose d'écrire à contact@aimezlanature.fr.
 */
(function () {
  'use strict';
  var form = document.querySelector('[data-formulaire-contact]');
  if (!form) return;
  var champJeton = form.querySelector('[data-jeton]');
  var demande = null;
  function obtenirJeton() {
    if (champJeton && champJeton.value) return Promise.resolve();
    if (!demande) {
      demande = fetch('/api/formulaire/jeton', { headers: { Accept: 'application/json' }, cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (d) { if (d && d.jeton && champJeton) champJeton.value = d.jeton; })
        .catch(function () {})
        .then(function () { demande = null; });
    }
    return demande;
  }
  obtenirJeton();
  var statut = form.querySelector('[data-statut-formulaire]');
  var bouton = form.querySelector('button[type="submit"]');
  var libelle = bouton ? bouton.textContent : '';

  form.addEventListener('submit', function (e) {
    if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;
    e.preventDefault();
    if (statut) statut.classList.add('hidden');
    if (bouton) { bouton.disabled = true; bouton.textContent = 'Envoi…'; }
    obtenirJeton()
      .then(function () {
        return fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (r.ok) { window.location.assign('/contact/merci/'); return; }
          throw new Error(d.error || "L'envoi a échoué.");
        });
      })
      .catch(function (err) {
        if (statut) {
          statut.textContent = err.message + ' Vous pouvez aussi nous écrire à contact@aimezlanature.fr.';
          statut.classList.remove('hidden');
        }
        if (bouton) { bouton.disabled = false; bouton.textContent = libelle; }
      });
  });
})();
