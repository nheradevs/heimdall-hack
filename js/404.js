/* Bilingual 404. Self-contained so the page does not depend on the home
   dictionary in main.js (which would also overwrite the page title). */
(function () {
  'use strict';

  var ES = {
    title: 'Página no encontrada | Heimdall Hack',
    desc: 'Esta página no existe. Heimdall Hack es un evento en línea de ciberseguridad de tres días: talleres, charlas y un CTF de 24 horas.',
    h1: 'Esa página no está aquí',
    p: 'La dirección que seguiste no existe en este sitio. Heimdall Hack es una sola página: tres días de ciberseguridad práctica, en línea y gratis.',
    back: 'Volver al evento',
    contact: 'Contáctanos',
    demo: 'Página de demostración para portafolio. Ningún dato es recogido ni enviado.',
    skip: 'Saltar al contenido'
  };

  var root = document.documentElement;
  var toggle = document.getElementById('lang-toggle');
  var meta = document.querySelector('meta[name="description"]');
  var h1 = document.querySelector('.nf h1');
  var p = document.querySelector('.nf > p');
  var back = document.querySelector('.nf-actions .pill');
  var contact = document.querySelector('.nf-actions .pill--ghost');
  var demo = document.querySelector('.nf-demo');
  var skip = document.querySelector('.skip-link');

  if (!toggle || !h1) return;

  var EN = {
    title: document.title,
    desc: meta ? meta.getAttribute('content') : '',
    h1: h1.textContent,
    p: p ? p.textContent : '',
    back: back ? back.textContent : '',
    contact: contact ? contact.textContent : '',
    demo: demo ? demo.textContent : '',
    skip: skip ? skip.textContent : ''
  };

  var STORE = 'hh-lang';

  function apply(lang) {
    var d = lang === 'es' ? ES : EN;
    root.lang = lang;
    try { localStorage.setItem(STORE, lang); } catch (e) { /* private mode */ }
    document.title = d.title;
    if (meta) meta.setAttribute('content', d.desc);
    h1.textContent = d.h1;
    if (p) p.textContent = d.p;
    if (back) back.textContent = d.back;
    if (contact) contact.textContent = d.contact;
    if (demo) demo.textContent = d.demo;
    if (skip) skip.textContent = d.skip;
    toggle.textContent = lang === 'es' ? 'EN' : 'ES';
    toggle.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
  }

  toggle.addEventListener('click', function () {
    apply(root.lang === 'es' ? 'en' : 'es');
  });

  var stored = null;
  try { stored = localStorage.getItem(STORE); } catch (e) { /* private mode */ }
  var initial = stored === 'es' || stored === 'en'
    ? stored
    : (root.lang === 'es' ? 'es' : 'en');
  apply(initial);
})();
