/* Hasnaa Idrissi Kabbaj — interactions du site (refonte) */
(function () {
  "use strict";

  /* ---------- En-tête : état au défilement ---------- */
  var header = document.querySelector(".site-header");
  var majHeader = function () {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", majHeader, { passive: true });
  majHeader();

  /* ---------- Menu mobile plein écran ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");

  burger.addEventListener("click", function () {
    var ouvert = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!ouvert));
    burger.setAttribute("aria-label", ouvert ? "Ouvrir le menu" : "Fermer le menu");
    nav.classList.toggle("open", !ouvert);
    document.body.classList.toggle("nav-ouvert", !ouvert);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      burger.click();
      burger.focus();
    }
  });

  /* ---------- Lien de navigation actif ---------- */
  var page = document.body.getAttribute("data-page");
  if (page) {
    var actif = document.querySelector('[data-nav="' + page + '"]');
    if (actif) actif.setAttribute("aria-current", "page");
  }

  /* ---------- Apparitions au défilement ---------- */
  var els = document.querySelectorAll(".rev");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          io.unobserve(entree.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Année du pied de page ---------- */
  document.querySelectorAll(".js-annee").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Formulaire de contact ----------
     IMPORTANT : aucune adresse e-mail officielle ni service de réception
     n'est encore confirmé. Le formulaire NE SIMULE PAS d'envoi :
     tant que ENDPOINT est vide, il prépare un message et oriente le
     visiteur vers Instagram. Pour l'activer réellement, renseigner
     ENDPOINT (URL d'un service type Formspree ou API maison). */
  var CONFIG = { ENDPOINT: "" };

  var form = document.getElementById("form-contact");
  if (!form) return;
  var statut = document.getElementById("form-statut");

  var dire = function (message, type) {
    statut.textContent = message;
    statut.className = "form-statut " + type;
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      dire("Merci de compléter tous les champs obligatoires (avec une adresse e-mail valide).", "erreur");
      form.reportValidity();
      return;
    }

    if (CONFIG.ENDPOINT) {
      var donnees = {
        nom: form.nom.value.trim(),
        email: form.email.value.trim(),
        objet: form.objet.value,
        message: form.message.value.trim()
      };
      dire("Envoi en cours…", "info");
      fetch(CONFIG.ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(donnees)
      }).then(function (r) {
        if (r.ok) {
          dire("Merci ! Votre message a bien été envoyé.", "info");
          form.reset();
        } else {
          dire("L'envoi a échoué. Merci de réessayer dans un instant.", "erreur");
        }
      }).catch(function () {
        dire("Connexion impossible. Merci de vérifier votre réseau puis de réessayer.", "erreur");
      });
    } else {
      /* Canal de réception pas encore configuré : pas de faux message de confirmation. */
      dire(
        "La messagerie du site est en cours d'activation. Pour une réponse rapide, " +
        "écrivez directement à Hasnaa sur Instagram : @hasnaaidrissikabbaj.",
        "info"
      );
    }
  });
})();
