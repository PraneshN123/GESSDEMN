/* ==========================================================================
   Gessdemn Global Services — Main Script
   ========================================================================== */

// Force scroll to top on every page load/refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
    // Scroll to top again after DOM is ready (belt-and-suspenders)
    window.scrollTo(0, 0);

    /* ==========================================
       Sticky Header with Glassmorphism
       ========================================== */
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    /* ==========================================
       Mobile Menu Toggle
       ========================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileMenu.classList.contains('active');
            if (isActive) {
                mobileMenu.classList.remove('active');
                if (navbar) navbar.classList.remove('menu-open');
                mobileToggle.innerHTML = '<span class="material-symbols-outlined">menu</span>';
                document.body.style.overflow = '';
            } else {
                mobileMenu.classList.add('active');
                if (navbar) navbar.classList.add('menu-open');
                mobileToggle.innerHTML = '<span class="material-symbols-outlined">close</span>';
                document.body.style.overflow = 'hidden';
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                if (navbar) navbar.classList.remove('menu-open');
                mobileToggle.innerHTML = '<span class="material-symbols-outlined">menu</span>';
                document.body.style.overflow = '';
            });
        });
    }

    /* ==========================================
       Intersection Observer for Scroll Animations
       ========================================== */
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animateElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -40px 0px',
            threshold: 0.05
        });

        animateElements.forEach(el => observer.observe(el));

        // Fallback: after a short delay, force-reveal anything already in viewport
        // This catches edge cases where the observer didn't fire on load
        setTimeout(() => {
            animateElements.forEach(el => {
                if (!el.classList.contains('is-visible')) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        el.classList.add('is-visible');
                    }
                }
            });
        }, 300);
    }

    /* ==========================================
       Hero Background Slideshow
       ========================================== */
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 1) {
        let currentSlide = 0;
        setInterval(() => {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }, 5000);
    }

    /* ==========================================
       Active Link Highlighting (URL Based)
       ========================================== */
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-link, .mobile-link');
    
    const pathToCheck = currentPath === '/' || currentPath.endsWith('index.html') ? 'index.html' : currentPath;

    navItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        
        if (href && pathToCheck.includes(href)) {
            item.classList.add('active');
        } else if (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('/'))) {
            item.classList.add('active');
        }
    });

    /* ==========================================
       Counter Animation for Stats
       ========================================== */
    const counters = document.querySelectorAll('.counter-value');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000;
        let started = false;
        
        const runCounter = () => {
            if (started) return;
            started = true;
            const startTime = performance.now();
            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(easeOut * target) + suffix;
                if (progress < 1) requestAnimationFrame(updateCounter);
            };
            requestAnimationFrame(updateCounter);
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        counterObserver.observe(counter);
    });
});
