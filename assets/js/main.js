// =====================
// Scroll Animations
// =====================
document.addEventListener('DOMContentLoaded', function () {

    // Intersection Observer para project cards
    const projectCards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    projectCards.forEach(card => observer.observe(card));

    // =====================
    // Smooth Scroll
    // =====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =====================
    // Header on Scroll
    // =====================
    window.addEventListener('scroll', function () {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.95)';
            header.style.padding = '1rem 10%';
        } else {
            header.style.backgroundColor = 'rgba(24, 44, 70, 0.5)';
            header.style.padding = '1rem 5%';
        }
    });
});

// =====================
// Copy Email to Clipboard
// =====================
function copyEmail() {
    const email = document.getElementById('email-text').textContent;
    const button = event.currentTarget;
    const icon = button.querySelector('i');

    const originalClass = icon.className;

    button.style.transition = 'all 0.8s ease';
    icon.style.transition = 'all 0.4s ease';

    button.style.background = 'transparent';
    button.style.transform = 'scale(0.95)';
    icon.className = 'fa-solid fa-check';
    icon.style.transform = 'scale(1.3)';

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).catch(() => {
            fallbackCopy(email);
        });
    } else {
        fallbackCopy(email);
    }

    setTimeout(() => {
        button.style.background = '';
        icon.style.transform = 'scale(1)';

        setTimeout(() => {
            icon.className = originalClass;
            button.style.transform = 'scale(1)';
        }, 300);
    }, 800);
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}
