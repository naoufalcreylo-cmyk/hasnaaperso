/* Hasnaa Idrissi Kabbaj — interactions. Le site fonctionne entièrement sans JS. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) doc.classList.add('js');

  /* ---- En-tête : filet au défilement ---- */
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.getElementById('menu-panel');
  var label = toggle && toggle.querySelector('.menu-toggle__label');

  function setMenu(open, restoreFocus) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (label) label.textContent = open ? 'Fermer' : 'Menu';
    if (open) {
      var first = panel.querySelector('a');
      if (first) first.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }
  if (toggle && panel) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true', false); });
    document.addEventListener('keydown', function (e) {
      if (panel.hidden) return;
      if (e.key === 'Escape') { setMenu(false, true); return; }
      if (e.key === 'Tab') {
        var items = [toggle].concat(Array.prototype.slice.call(panel.querySelectorAll('a')));
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', function (m) { if (m.matches) setMenu(false, false); });
  }

  /* ---- Apparitions au défilement ---- */
  if (doc.classList.contains('js')) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  /* ---- Sommaire de « Mon histoire » : section en cours ---- */
  var contents = document.querySelector('.contents');
  if (contents && 'IntersectionObserver' in window) {
    var links = {};
    contents.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove('is-active'); links[k].removeAttribute('aria-current'); });
        var a = links[en.target.id];
        if (a) {
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'location');
          var list = a.closest('ol');
          if (list) list.scrollTo({ left: a.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---- Médias : filtres par format ---- */
  var filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    var items = document.querySelectorAll('#press-list .press-item');
    var status = document.querySelector('.filters-status');
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      var f = btn.getAttribute('data-filter');
      filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var n = 0;
      items.forEach(function (it) {
        var show = f === 'all' || it.getAttribute('data-type') === f;
        it.hidden = !show;
        if (show) n++;
      });
      if (status) status.textContent = n + (n > 1 ? ' parutions affichées' : ' parution affichée');
    });
  }

  /* ---- Formulaire (uniquement si un service d'envoi est configuré) ---- */
  var form = document.querySelector('form[data-form]');
  if (form && window.fetch) {
    var fstatus = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      fstatus.textContent = 'Envoi en cours…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.reset();
          fstatus.textContent = 'Merci, votre message a bien été envoyé.';
        })
        .catch(function () {
          fstatus.textContent = 'L’envoi n’a pas abouti. Vous pouvez écrire à Hasnaa sur Instagram.';
        })
        .then(function () { btn.disabled = false; });
    });
  }
})();
