// js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initAnimations();
    initProjects();
    
    // Update footer year dynamically if needed
    const yearElem = document.getElementById('year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }
});
