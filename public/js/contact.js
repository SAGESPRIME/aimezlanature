/**
 * Amélioration progressive du formulaire de contact (/contact/) : horodatage
 * anti-robot, envoi sans rechargement (les champs restent remplis en cas
 * d'erreur), message d'erreur sous le bouton. Sans ce script, le formulaire
 * HTML fonctionne quand même (redirection vers /contact/merci/).
 */
(function () {
  'use strict';
  var form = document.querySelector('[data-formulaire-contact]');
  if (!form) return;
  var horodatage = form.querySelector('[data-horodatage]');
  if (horodatage) horodatage.value = String(Date.now());
  var statut = form.querySelector('[data-statut-formulaire]');
  var bouton = form.querySelector('button[type="submit"]');
  var libelle = bouton ? bouton.textContent : '';

  form.addEventListener('submit', function (e) {
    if (typeof form.reportValidity === 'function' && !form.reportValidity()) return;
    e.preventDefault();
    if (statut) statut.classList.add('hidden');
    if (bouton) { bouton.disabled = true; bouton.textContent = 'Envoi…'; }
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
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
