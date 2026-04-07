// ===========================
// SMOOTH SCROLL FUNCTION
// ===========================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===========================
// 3D TILT EFFECT ON CARDS
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', handleTilt);
        card.addEventListener('mouseleave', resetTilt);
    });

    function handleTilt(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }

    function resetTilt(e) {
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
});

// ===========================
// PARALLAX SCROLL EFFECT
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const aurora = document.querySelectorAll('.aurora-gradient');

    aurora.forEach((gradient, index) => {
        const speed = (index + 1) * 0.1;
        gradient.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===========================
// NAVIGATION BACKGROUND ON SCROLL
// ===========================
const nav = document.querySelector('.glass-nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(255, 255, 255, 0.08)';
        nav.style.boxShadow = '0 12px 48px rgba(0, 0, 0, 0.3)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.05)';
        nav.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    }
});

// ===========================
// CURSOR GRADIENT FOLLOW (OPTIONAL)
// ===========================
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-gradient';
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';

    document.body.appendChild(cursor);

    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// Add this CSS dynamically for cursor effect
const style = document.createElement('style');
style.innerHTML = `
    .cursor-gradient {
        position: absolute;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.2), transparent);
        border-radius: 50%;
        pointer-events: none;
        transform: translate(-50%, -50%);
        animation: cursorFade 1s ease-out forwards;
        z-index: -1;
    }

    @keyframes cursorFade {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(3);
        }
    }
`;
document.head.appendChild(style);

// ===========================
// INTERSECTION OBSERVER FOR FADE-IN
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all glass cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ===========================
// DYNAMIC TEXT GRADIENT ANIMATION
// ===========================
const heroName = document.querySelector('.hero-name');
if (heroName) {
    let hue = 0;
    setInterval(() => {
        hue = (hue + 1) % 360;
        heroName.style.backgroundImage = `linear-gradient(135deg,
            hsl(${hue}, 70%, 60%),
            hsl(${(hue + 60) % 360}, 70%, 60%),
            hsl(${(hue + 120) % 360}, 70%, 60%)
        )`;
    }, 50);
}

console.log('🚀 Aurora Portfolio loaded successfully!');
