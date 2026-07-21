// js/navigation.js

function initNavigation() {
    const navbar = document.querySelector('.js-navbar');
    const menuToggle = document.querySelector('.js-menu-toggle');
    const mobileMenu = document.querySelector('.js-mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');
    
    let lastScrollTop = 0;
    let isMenuOpen = false;

    // Sticky & Hide on Scroll down logic
    const handleScroll = debounce(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add background when scrolled
        if (scrollTop > 50) {
            navbar.classList.add('is-scrolled');
        } else {
            navbar.classList.remove('is-scrolled');
        }

        // Hide navbar on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 100 && !isMenuOpen) {
            navbar.classList.add('is-hidden');
        } else {
            navbar.classList.remove('is-hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, 10);

    // Mobile Menu Toggle
    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        menuToggle.classList.toggle('is-active');
        mobileMenu.classList.toggle('is-active');
        menuToggle.setAttribute('aria-expanded', isMenuOpen);
        
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            navbar.classList.remove('is-hidden');
        } else {
            document.body.style.overflow = '';
        }
    }

    // Event Listeners
    window.addEventListener('scroll', handleScroll);
    menuToggle.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });
}
