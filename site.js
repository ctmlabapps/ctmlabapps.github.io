// ctmLAB — langue (FR / EN) et courriel de contact. Rien n'est envoyé nulle part : seulement la langue choisie, gardée dans ce navigateur.
(function () {
  var MAIL = 'ADRESSE-A-VENIR@gmail.com'; // courriel de contact ctmLAB
  var h = document.documentElement;
  var lang = localStorage.getItem('ctmlab-lang') || ((navigator.language || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en');
  function poser(l) {
    lang = l; h.setAttribute('data-lang', l); h.lang = l; localStorage.setItem('ctmlab-lang', l);
    document.querySelectorAll('[data-src-en]').forEach(function (im) {
      if (!im.dataset.srcFr) im.dataset.srcFr = im.getAttribute('src');
      im.src = l === 'en' ? im.dataset.srcEn : im.dataset.srcFr;
    });
    var t = document.querySelector('title[data-en]');
    if (t) { if (!t.dataset.fr) t.dataset.fr = t.textContent; t.textContent = l === 'en' ? t.dataset.en : t.dataset.fr; }
  }
  poser(lang);
  document.addEventListener('DOMContentLoaded', function () {
    poser(lang);
    document.querySelectorAll('.lg').forEach(function (b) { b.addEventListener('click', function () { poser(lang === 'fr' ? 'en' : 'fr'); }); });
    document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + MAIL; a.textContent = MAIL; });
    var y = document.getElementById('an'); if (y) y.textContent = new Date().getFullYear();
  });
})();
