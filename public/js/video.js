/**
 * Façade vidéo (src/components/VideoYoutube.astro) : au clic, remplace la
 * miniature par le lecteur YouTube en mode sans cookie. Avant le clic, aucune
 * requête vers YouTube.
 */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var lien = e.target.closest('[data-video-youtube]');
    if (!lien) return;
    var id = lien.getAttribute('data-video-youtube');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    e.preventDefault();
    var cadre = document.createElement('iframe');
    cadre.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    cadre.title = lien.getAttribute('data-video-titre') || 'Vidéo';
    cadre.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    cadre.allowFullscreen = true;
    cadre.className = 'block aspect-[9/16] w-full rounded-xl border-0';
    lien.replaceWith(cadre);
  });
})();
