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
        // Garde le focus entre le bouton et le panneau
        var items = [toggle].concat(Array.prototype.slice.call(panel.querySelectorAll('a')));
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', function (m) { if (m.matches) setMenu(false, false); });
  }

  /* ---- Apparitions au défilement ---- */
  if (doc.classList.contains('js')) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('.reveal, .reveal-img, .reveal-mask, .chapter-num, .next-chapter__kicker').forEach(function (el) {
      // Ce qui est déjà visible au chargement s'affiche sans attendre
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add('is-in');
      else io.observe(el);
    });
  }

  /* ---- Formulaire (uniquement si un service d'envoi est configuré) ---- */
  var form = document.querySelector('form[data-form]');
  if (form && window.fetch) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      status.textContent = 'Envoi en cours…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.reset();
          status.textContent = 'Merci, votre message a bien été envoyé.';
        })
        .catch(function () {
          status.textContent = 'L’envoi n’a pas abouti. Vous pouvez écrire à Hasnaa sur Instagram.';
        })
        .then(function () { btn.disabled = false; });
    });
  }
})();
