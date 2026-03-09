document.addEventListener('DOMContentLoaded', () => {
    // Menu Toggle Logic
    const menuBtn = document.querySelector('.menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.mobile-menu-close');

    if (menuBtn && mobileMenu && closeBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                if (mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                }
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Show Spot Info Function
function showspotinfo(spotStart) {
    let message = "";
    switch(spotStart) {
        case 'shuri':
            message = "Shuri Castle is a UNESCO World Heritage site and was the palace of the Ryukyu Kingdom.";
            break;
        case 'churaumi':
            message = "Okinawa Churaumi Aquarium is part of the Ocean Expo Park and is one of the largest aquariums in the world.";
            break;
        case 'american_village':
            message = "Mihama American Village is a large entertainment complex located in Chatan.";
            break;
        default:
            message = "More information coming soon!";
    }
    alert(message);
}
