// scripts/script.js
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    // Toggle mobile menu
    hamburger.addEventListener("click", function() {
        navMenu.classList.toggle("active");
        // Optional: Animate hamburger to 'X'
        hamburger.classList.toggle("active");
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
});