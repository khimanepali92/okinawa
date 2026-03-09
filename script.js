const spotModalOverlay = document.getElementById('spotModalOverlay');
const spotModalClose = document.getElementById('spotModalClose');
const spotModalTitle = document.getElementById('spotModalTitle');
const spotModalBody = document.getElementById('spotModalBody');

const SPOT_INFO = {
    shuri: {
        title: 'Shuri Castle 首里城',
        description: 'Shuri Castle is a UNESCO World Heritage site and was the palace of the Ryukyu Kingdom.'
    },
    churaumi: {
        title: 'Churaumi Aquarium 美ら海水族館',
        description: 'Okinawa Churaumi Aquarium is part of the Ocean Expo Park and is one of the largest aquariums in the world.'
    },
    american_village: {
        title: 'American Village アメリカンビレッジ',
        description: 'Mihama American Village is a large entertainment complex located in Chatan.'
    }
};

function showspotinfo(spotStart) {
    const info = SPOT_INFO[spotStart] || { title: 'Spot', description: 'More information coming soon!' };
    spotModalTitle.textContent = info.title;
    spotModalBody.textContent = info.description;
    spotModalOverlay.classList.add('open');
}

function closeSpotModal() {
    spotModalOverlay.classList.remove('open');
}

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

    // Spot modal: close button and overlay click
    if (spotModalClose) {
        spotModalClose.addEventListener('click', closeSpotModal);
    }
    if (spotModalOverlay) {
        spotModalOverlay.addEventListener('click', (e) => {
            if (e.target === spotModalOverlay) closeSpotModal();
        });
    }

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && spotModalOverlay && spotModalOverlay.classList.contains('open')) {
            closeSpotModal();
        }
    });
});
