/**
 * Disney+ — script.js
 * Fonctionnalités JavaScript :
 *   1. Accordéon FAQ (ouvrir / fermer les questions)
 *   2. Effet de scroll sur la navbar (fond plus opaque au scroll)
 *   3. Animation fade-in au scroll (Intersection Observer)
 *   4. Duplication du carrousel pour un défilement infini fluide
 *   5. Validation basique du champ email dans le hero
 */

/* =========================================================
   1. ACCORDÉON FAQ
   Chaque bouton .faq__question ouvre/ferme la réponse
   associée en ajoutant/retirant la classe "open" sur le
   parent .faq__item. L'accessibilité est gérée via
   aria-expanded.
   ========================================================= */
function initFAQ() {
  const questions = document.querySelectorAll('.faq__question');

  questions.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const item = btn.closest('.faq__item');
      const isOpen = item.classList.contains('open');

      // Fermer tous les items ouverts
      document.querySelectorAll('.faq__item.open').forEach(function(openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      // Ouvrir l'item cliqué s'il était fermé
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* =========================================================
   2. NAVBAR SCROLL EFFECT
   Quand l'utilisateur fait défiler la page, on ajoute la
   classe "scrolled" sur la navbar pour renforcer le fond.
   ========================================================= */
function initNavbar() {
  var navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* Ajouter le style CSS dynamiquement pour l'état scrolled */
(function addScrolledStyle() {
  var style = document.createElement('style');
  style.textContent = [
    '.navbar.scrolled {',
    '  background: rgba(4,13,24,0.98) !important;',
    '  box-shadow: 0 2px 20px rgba(0,0,0,0.5);',
    '}'
  ].join('\n');
  document.head.appendChild(style);
})();

/* =========================================================
   3. ANIMATION FADE-IN AU SCROLL
   On utilise l'Intersection Observer API pour déclencher
   l'animation .fade-in → .visible quand l'élément entre
   dans le viewport.
   ========================================================= */
function initFadeIn() {
  // Sélectionner toutes les sections principales et les ajouter en fade-in
  var targets = document.querySelectorAll(
    '.exclusive, .carousel-section, .pricing, .devices, .faq, .platforms, .footer'
  );

  targets.forEach(function(el) {
    el.classList.add('fade-in');
  });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Ne déclencher qu'une fois
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  targets.forEach(function(el) {
    observer.observe(el);
  });
}

/* =========================================================
   5. VALIDATION EMAIL HERO
   On valide le format de l'email et on affiche un message
   d'erreur ou de succès sous le champ.
   ========================================================= */
function initEmailForm() {
  var forms = document.querySelectorAll('.hero__form');

  forms.forEach(function(form) {
    var input = form.querySelector('.hero__input');
    var btn = form.querySelector('.btn--primary');
    if (!input || !btn) return;

    // Créer un élément de feedback sous le formulaire
    var feedback = document.createElement('p');
    feedback.style.cssText = [
      'margin-top: 8px;',
      'font-size: 0.85rem;',
      'min-height: 22px;',
      'transition: color 0.2s;'
    ].join(' ');
    form.parentNode.insertBefore(feedback, form.nextSibling);

    btn.addEventListener('click', function() {
      var email = input.value.trim();
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        feedback.textContent = 'Veuillez entrer votre adresse e-mail.';
        feedback.style.color = '#ff6b6b';
        input.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        feedback.textContent = 'Veuillez entrer une adresse e-mail valide.';
        feedback.style.color = '#ff6b6b';
        input.focus();
        return;
      }

      // Succès : simulation d'inscription
      feedback.textContent = '✓ Merci ! Vérifiez votre boîte mail pour continuer.';
      feedback.style.color = '#02D6E8';
      input.value = '';
      btn.disabled = true;
      btn.textContent = 'ENVOYÉ ✓';
      btn.style.background = '#136878';
      btn.style.borderColor = '#136878';

      // Réinitialiser après 5 secondes
      setTimeout(function() {
        feedback.textContent = '';
        btn.disabled = false;
        btn.textContent = "S'INSCRIRE";
        btn.style.background = '';
        btn.style.borderColor = '';
      }, 5000);
    });

    // Valider en temps réel (effacer l'erreur quand l'utilisateur tape)
    input.addEventListener('input', function() {
      if (feedback.style.color === 'rgb(255, 107, 107)') {
        feedback.textContent = '';
      }
    });

    // Valider en appuyant sur Entrée
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        btn.click();
      }
    });
  });
}

/* =========================================================
   6. SMOOTH SCROLL pour les liens d'ancrage
   ========================================================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = link.getAttribute('href');
      if (href === '#') return;

      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* =========================================================
   INITIALISATION — lancer toutes les fonctions au chargement
   ========================================================= */
document.addEventListener('DOMContentLoaded', function() {
  initFAQ();
  initNavbar();
  initFadeIn();
  initEmailForm();
  initSmoothScroll();

  console.log('Disney+ — Scripts initialisés avec succès.');
});
