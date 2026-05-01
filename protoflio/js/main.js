// ===== Menu Toggle Functionality =====
function toggleMenu() {
    const links = document.querySelector('.links');
    links.classList.toggle('active');
}

// Close menu when a link is clicked
const menuLinks = document.querySelectorAll('.links a');
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Allow default href navigation
        const links = document.querySelector('.links');
        links.classList.remove('active');
    });
    // Also handle touch events for better mobile support
    link.addEventListener('touchend', (e) => {
        const links = document.querySelector('.links');
        links.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    const header = document.querySelector('.header');
    const links = document.querySelector('.links');
    const toggle = document.querySelector('.menu-toggle');
    
    if (toggle && !toggle.contains(e.target) && links.classList.contains('active')) {
        if (!header.contains(e.target)) {
            links.classList.remove('active');
        }
    }
});

// Handle touchstart for better mobile support
document.addEventListener('touchstart', (e) => {
    const header = document.querySelector('.header');
    const links = document.querySelector('.links');
    const toggle = document.querySelector('.menu-toggle');
    
    if (toggle && !toggle.contains(e.target) && links.classList.contains('active')) {
        if (!header.contains(e.target)) {
            links.classList.remove('active');
        }
    }
});

// ===== Scroll Animation Trigger =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply observer to all sections
document.querySelectorAll('.header, .home, .services, .about, .skill, .project, .contact').forEach(section => {
    observer.observe(section);
});

// Apply observer to individual items
document.querySelectorAll('.service-item, .about-item, .prog-holder, .projects, .box').forEach(item => {
    observer.observe(item);
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Smooth scroll with platform detection
            const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            
            target.scrollIntoView({
                behavior: isMobileDevice ? 'auto' : 'smooth',
                block: 'start'
            });
            
            // Add slight delay for mobile devices
            if (isMobileDevice) {
                setTimeout(() => {
                    window.scrollBy({
                        top: -80,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    });
});

// ===== Add Progress Bar Animation =====
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.skill .container .prog-holder .prog span');
    
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        if (progress) {
            bar.style.width = progress + '%';
        }
    });
}

// Trigger progress bar animation when skill section is in view
const skillSection = document.querySelector('.skill');
if (skillSection) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    skillObserver.observe(skillSection);
}

// ===== Add Parallax Effect =====
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const parallaxElements = document.querySelectorAll('.img-protfolio .img-box');
    
    // Only apply parallax on larger screens for better performance on mobile
    if (window.innerWidth > 768) {
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrollY * 0.3}px)`;
        });
    } else {
        // Light parallax for mobile
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${scrollY * 0.1}px)`;
        });
    }
}, { passive: true });

// ===== Add Cursor Effects (Optional) =====
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // Apply subtle gradient shift on large screens only
    if (window.innerWidth > 768) {
        const buttons = document.querySelectorAll('button, .links a');
        buttons.forEach(btn => {
            btn.style.setProperty('--mouse-x', mouseX);
            btn.style.setProperty('--mouse-y', mouseY);
        });
    }
}, { passive: true });

// ===== Add Loading Animation =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add fade-in animation to all sections
    document.querySelectorAll('section, .header, footer').forEach((section, index) => {
        section.style.animation = `fadeIn 0.8s ease-out forwards`;
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

// ===== Performance: Lazy Load Images =====
const images = document.querySelectorAll('img[data-src]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('lazyload-complete');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== Add Mobile Detection =====
const isMobile = () => window.innerWidth <= 768;

// ===== Add Resize Listener =====
let resizeTimer;
window.addEventListener('resize', () => {
    // Debounce resize to improve performance
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (isMobile()) {
            // Hide menu on resize to mobile
            const links = document.querySelector('.links');
            if (links) {
                links.classList.remove('active');
            }
            // Disable parallax on mobile
            document.querySelectorAll('.img-protfolio .img-box').forEach(element => {
                element.style.transform = 'translateY(0)';
            });
        }
    }, 250);
}, { passive: true });

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully!');
    
    // Add smooth transitions to all elements
    document.querySelectorAll('*').forEach(el => {
        el.style.transition = 'all 0.3s ease';
    });
});
