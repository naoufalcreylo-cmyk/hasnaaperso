/* Hasnaa Idrissi Kabbaj — interactions du site */
(function () {
  "use strict";

  /* ---------- En-tête : filet de séparation au défilement ---------- */
  var header = document.querySelector(".site-header");
  var majHeader = function () {
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", majHeader, { passive: true });
  majHeader();

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("nav-list");

  toggle.addEventListener("click", function () {
    var ouvert = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!ouvert));
    navList.classList.toggle("open", !ouvert);
  });

  navList.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      navList.classList.remove("open");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navList.classList.contains("open")) {
      toggle.setAttribute("aria-expanded", "false");
      navList.classList.remove("open");
      toggle.focus();
    }
  });

  /* ---------- Animations d'apparition ---------- */
  var elements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("visible");
          observateur.unobserve(entree.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    elements.forEach(function (el) { observateur.observe(el); });
  } else {
    elements.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Année du pied de page ---------- */
  document.getElementById("annee").textContent = String(new Date().getFullYear());

  /* ---------- Formulaire de contact ----------
     À CONNECTER avant mise en ligne :
     - option 1 : renseigner ENDPOINT avec l'URL d'un service de formulaire
       (Formspree, Web3Forms, API maison…), les envois partiront en POST JSON ;
     - option 2 : renseigner EMAIL_CONTACT avec l'adresse officielle,
       le formulaire ouvrira le logiciel e-mail du visiteur (mailto). */
  var CONFIG_CONTACT = {
    ENDPOINT: "",
    EMAIL_CONTACT: ""
  };

  var form = document.getElementById("contact-form");
  var statut = document.getElementById("form-status");

  var afficherStatut = function (message, type) {
    statut.textContent = message;
    statut.className = "form-status " + type;
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      afficherStatut("Merci de compléter tous les champs obligatoires (adresse e-mail valide incluse).", "erreur");
      form.reportValidity();
      return;
    }

    var donnees = {
      nom: form.nom.value.trim(),
      email: form.email.value.trim(),
      objet: form.objet.value,
      message: form.message.value.trim()
    };

    if (CONFIG_CONTACT.ENDPOINT) {
      afficherStatut("Envoi en cours…", "ok");
      fetch(CONFIG_CONTACT.ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(donnees)
      }).then(function (reponse) {
        if (reponse.ok) {
          afficherStatut("Merci ! Votre message a bien été envoyé.", "ok");
          form.reset();
        } else {
          afficherStatut("L'envoi a échoué. Merci de réessayer dans un instant.", "erreur");
        }
      }).catch(function () {
        afficherStatut("Connexion impossible. Merci de vérifier votre réseau puis de réessayer.", "erreur");
      });
    } else if (CONFIG_CONTACT.EMAIL_CONTACT) {
      var sujet = encodeURIComponent("[" + donnees.objet + "] Message de " + donnees.nom);
      var corps = encodeURIComponent(donnees.message + "\n\n— " + donnees.nom + " (" + donnees.email + ")");
      window.location.href = "mailto:" + CONFIG_CONTACT.EMAIL_CONTACT + "?subject=" + sujet + "&body=" + corps;
    } else {
      /* État provisoire : aucune adresse officielle n'est encore confirmée. */
      afficherStatut(
        "Le formulaire sera activé dès que l'adresse de contact officielle sera confirmée. " +
        "En attendant, vous pouvez passer par Instagram (lien ci-contre).",
        "ok"
      );
    }
  });
})();
