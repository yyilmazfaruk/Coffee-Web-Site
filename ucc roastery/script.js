// Theme Switching Logic
function setTheme(theme) {
    const body = document.body;
    const telveBtn = document.getElementById('switch-telve');
    const bluejayBtn = document.getElementById('switch-bluejay');

    if (theme === 'telve') {
        body.classList.remove('theme-bluejay');
        body.classList.add('theme-telve');
        telveBtn.classList.add('active');
        bluejayBtn.classList.remove('active');
    } else {
        body.classList.remove('theme-telve');
        body.classList.add('theme-bluejay');
        bluejayBtn.classList.add('active');
        telveBtn.classList.remove('active');
    }

    // Small delay to trigger animations smoothly
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        heroTitle.style.animation = 'none';
        void heroTitle.offsetWidth; // Trigger reflow
        heroTitle.style.animation = 'fadeInUp 0.8s ease forwards';
    }, 10);
}

// Intersection Observer for Reveal Animations
const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Once revealed, no need to observe anymore
            // revealObserver.unobserve(entry.target);
        } else {
            // Optional: remove class to animate again on scroll up
            // entry.target.classList.remove('active');
        }
    });
}, revealOptions);

// Sticky Header on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.8rem 0';
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        if (document.body.classList.contains('theme-bluejay')) {
            header.style.background = 'rgba(240, 247, 255, 0.95)';
        } else {
            header.style.background = 'rgba(253, 245, 230, 0.95)';
        }
    } else {
        header.style.padding = '1.5rem 0';
        header.style.background = 'rgba(255, 255, 255, 0.05)';
    }
});

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    // Start observing elements with the 'reveal' class
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    // 3D Tilt Effect for Brand Cards
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (isTouchDevice()) return; // Disable on touch

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 10;
            const rotateY = (x - centerX) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // Form Submission Handling (Prevent actual submit for demo)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Sent!';
            btn.style.background = '#4BB543';
            btn.style.color = 'white';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.color = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // Journey Parallax Effect
    window.addEventListener('scroll', () => {
        const journey = document.getElementById('journey');
        if (journey) {
            const scrollPos = window.scrollY;
            const journeyTop = journey.offsetTop;
            const journeyHeight = journey.offsetHeight;

            if (scrollPos > journeyTop - window.innerHeight && scrollPos < journeyTop + journeyHeight) {
                const relativeScroll = (scrollPos - journeyTop + window.innerHeight) / (journeyHeight + window.innerHeight);
                const moveY = (relativeScroll - 0.5) * 50; // Adjust for intensity
                journey.style.backgroundPosition = `center ${50 + moveY}%`;
            }
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (menuToggle && navContainer) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navContainer.classList.toggle('active');
            document.body.style.overflow = navContainer.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu on click outside
        document.addEventListener('click', (e) => {
            if (navContainer.classList.contains('active') &&
                !navContainer.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navContainer.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Refresh Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }
});

// Detect touch device to disable tilt
const isTouchDevice = () => {
    return (('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0));
};

// Add fade-in animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
