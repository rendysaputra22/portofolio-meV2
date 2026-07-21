// js/animations.js

function initAnimations() {
    // Remove loading class to allow initial animations
    document.body.classList.remove('is-loading');

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class
                entry.target.classList.add('is-inview');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial load animations (hero section)
    setTimeout(() => {
        const heroElements = document.querySelectorAll('#hero .js-animate');
        heroElements.forEach(el => {
            el.classList.add('is-inview');
        });
    }, 100);

    // Scroll reveal animations
    const scrollElements = document.querySelectorAll('section:not(#hero) .js-animate');
    scrollElements.forEach(el => observer.observe(el));
}
