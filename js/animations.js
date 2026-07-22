/* ==========================================================================
   ANIMATIONS — animations.js
   IntersectionObserver scroll reveal + hero entrance animations
   ========================================================================== */

function initAnimations() {
  // ── Element Collections ────────────────────────────────────────────────
  var heroReveals = document.querySelectorAll('#hero .reveal');
  var heroTexts = document.querySelectorAll('#hero .reveal-text');
  var scrollReveals = document.querySelectorAll('section:not(#hero) .reveal');

  // ── Hero Animations ────────────────────────────────────────────────────
  // Trigger hero elements immediately with staggered delays
  setTimeout(function() {
    heroReveals.forEach(function(el) {
      var delay = parseInt(el.dataset.delay || '0', 10);
      el.style.transitionDelay = delay + 'ms';
      el.classList.add('is-visible');
    });
    heroTexts.forEach(function(el) {
      var delay = parseInt(el.dataset.delay || '0', 10);
      el.style.transitionDelay = delay + 'ms';
      el.classList.add('is-visible');
    });
  }, 100);

  // ── Scroll Reveal (IntersectionObserver) ───────────────────────────────
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = parseInt(el.dataset.delay || '0', 10);
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.1
  });

  scrollReveals.forEach(function(el) {
    observer.observe(el);
  });
}
