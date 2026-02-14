// ========================================
// ILHAM Discord Server Website - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initCounterAnimation();
    initMobileMenu();
});

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            closeMobileMenu();
        });
    });
}

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    const fadeElements = document.querySelectorAll(
        '.section-header, .feature-card, .rule-card, .admin-card, .about-description'
    );
    
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// ========================================
// Counter Animation
// ========================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * (target - start) + start);
        
        element.textContent = current.toLocaleString('ar-SA');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString('ar-SA') + '+';
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        const nav = document.querySelector('.navbar');
        if (!nav.contains(e.target) && isMobileMenuOpen()) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    
    if (navLinks.classList.contains('mobile-open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    
    // Create mobile menu overlay if it doesn't exist
    let mobileMenu = document.querySelector('.mobile-menu-overlay');
    if (!mobileMenu) {
        mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu-overlay';
        document.body.appendChild(mobileMenu);
        
        // Add styles for mobile menu
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu-overlay {
                position: fixed;
                top: 70px;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(10, 10, 10, 0.98);
                backdrop-filter: blur(20px);
                z-index: 999;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 2rem;
                padding: 2rem;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .mobile-menu-overlay.active {
                opacity: 1;
                visibility: visible;
            }
            
            .mobile-menu-overlay .nav-link {
                font-size: 1.5rem;
                color: var(--color-cream);
            }
            
            .mobile-menu-overlay .nav-cta {
                display: inline-flex;
                margin-top: 1rem;
            }
        `;
        document.head.appendChild(style);
        
        // Clone nav links and CTA to mobile menu
        const originalLinks = document.querySelectorAll('.nav-link');
        originalLinks.forEach(link => {
            const clone = link.cloneNode(true);
            clone.addEventListener('click', () => closeMobileMenu());
            mobileMenu.appendChild(clone);
        });
        
        const ctaClone = navCta.cloneNode(true);
        ctaClone.style.display = 'inline-flex';
        ctaClone.addEventListener('click', () => closeMobileMenu());
        mobileMenu.appendChild(ctaClone);
    }
    
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
    }
    document.body.style.overflow = '';
}

function isMobileMenuOpen() {
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    return mobileMenu && mobileMenu.classList.contains('active');
}

// ========================================
// Parallax Effect for Hero
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroLogo = document.querySelector('.hero-logo');
    const heroContent = document.querySelector('.hero-content');
    
    if (heroLogo && scrolled < window.innerHeight) {
        heroLogo.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.5));
    }
});

// ========================================
// Dynamic Year in Footer
// ========================================
function updateFooterYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = `جميع الحقوق محفوظة &copy; ${currentYear} ILHAM`;
    }
}

// Update year on load
updateFooterYear();

// ========================================
// Add hover sound effect (optional)
// ========================================
function initHoverEffects() {
    const interactiveElements = document.querySelectorAll(
        '.nav-link, .hero-cta, .join-btn, .feature-card, .rule-card, .admin-card, .social-link'
    );
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transform = el.style.transform + ' scale(1.02)';
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = el.style.transform.replace(' scale(1.02)', '');
        });
    });
}

// Initialize hover effects
initHoverEffects();
