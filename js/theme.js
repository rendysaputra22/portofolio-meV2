/* ==========================================================================
   THEME — theme.js
   Dark / Light mode toggle with localStorage persistence
   Loaded BEFORE other scripts to prevent flash of wrong theme (FOWT)
   ========================================================================== */

(function() {
  var STORAGE_KEY = 'portfolio-theme';
  var root = document.documentElement;

  // ── Apply saved theme immediately (runs before DOMContentLoaded) ────────
  var savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  }
  // Default is dark (no data-theme attribute = :root styles = dark)

  // ── Initialize toggle button after DOM is ready ────────────────────────
  document.addEventListener('DOMContentLoaded', function() {
    var toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function() {
      var currentTheme = root.getAttribute('data-theme');
      var newTheme = currentTheme === 'light' ? 'dark' : 'light';

      if (newTheme === 'dark') {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', newTheme);
      }

      localStorage.setItem(STORAGE_KEY, newTheme);
    });
  });
})();
