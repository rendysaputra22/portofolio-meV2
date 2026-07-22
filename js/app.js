/* ==========================================================================
   APP — app.js
   Main entry point — preloader, then initializes all modules
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize navigation immediately (scroll listener, etc.)
  if (typeof initNavigation === 'function') initNavigation();

  // Dynamic footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Run preloader, then start animations
  runPreloader(function() {
    if (typeof initAnimations === 'function') initAnimations();
  });
});

/* ==========================================================================
   PRELOADER — Cycles through multilingual greetings
   ========================================================================== */
function runPreloader(onComplete) {
  var preloader = document.getElementById('preloader');
  var words = document.querySelectorAll('.preloader__word');

  if (!preloader || words.length === 0) {
    // No preloader in DOM, skip
    if (onComplete) onComplete();
    return;
  }

  // Lock scroll during preloader
  document.body.style.overflow = 'hidden';

  var currentIndex = 0;
  var SHOW_DURATION = 400;  // ms each word is visible
  var FADE_DURATION = 300;  // ms for fade out transition

  function showNextWord() {
    if (currentIndex >= words.length) {
      // All words shown — slide preloader away
      finishPreloader();
      return;
    }

    var word = words[currentIndex];

    // Fade in
    word.classList.add('is-active');

    // After visible duration, fade out
    setTimeout(function() {
      word.classList.remove('is-active');
      word.classList.add('is-fading');

      currentIndex++;

      // Wait for fade-out transition, then show next
      setTimeout(showNextWord, FADE_DURATION);
    }, SHOW_DURATION);
  }

  function finishPreloader() {
    // Slide the preloader up
    preloader.classList.add('is-sliding');

    // Unlock scroll
    document.body.style.overflow = '';

    // After slide animation, remove preloader from layout
    setTimeout(function() {
      preloader.classList.add('is-done');
      if (onComplete) onComplete();
    }, 800);
  }

  // Start the sequence after a tiny delay for paint
  setTimeout(showNextWord, 200);
}
