/* ==========================================================================
   NAVIGATION — navigation.js
   Sticky navbar, hide on scroll down, active link tracking, mobile menu
   ========================================================================== */

function initNavigation() {
  // DOM References
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  let lastScrollY = 0;
  let isMenuOpen = false;
  let ticking = false;

  // ── Scroll Handler (rAF throttled) ─────────────────────────────────────
  function handleScroll() {
    const scrollY = window.scrollY;

    // Add translucent background when scrolled past threshold
    nav.classList.toggle('is-scrolled', scrollY > 50);

    // Hide navbar on scroll down, reveal on scroll up
    if (scrollY > lastScrollY && scrollY > 100 && !isMenuOpen) {
      nav.classList.add('is-hidden');
    } else {
      nav.classList.remove('is-hidden');
    }

    // Update active navigation link
    updateActiveLink(scrollY);

    lastScrollY = Math.max(0, scrollY);
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }

  // ── Active Link Detection ──────────────────────────────────────────────
  function updateActiveLink(scrollY) {
    let current = '';
    sections.forEach(function(section) {
      const top = section.offsetTop - 200;
      if (scrollY >= top) {
        current = section.id;
      }
    });
    navLinks.forEach(function(link) {
      link.classList.toggle('is-active', link.dataset.section === current);
    });
  }

  // ── Mobile Menu Toggle ─────────────────────────────────────────────────
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    toggle.classList.toggle('is-active');
    toggle.setAttribute('aria-expanded', String(isMenuOpen));
    mobileMenu.classList.toggle('is-active');
    mobileMenu.setAttribute('aria-hidden', String(!isMenuOpen));
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    if (isMenuOpen) {
      nav.classList.remove('is-hidden');
    }
  }

  // ── Event Listeners ────────────────────────────────────────────────────
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle) {
    toggle.addEventListener('click', toggleMenu);
  }

  mobileLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      if (isMenuOpen) toggleMenu();
    });
  });
}
