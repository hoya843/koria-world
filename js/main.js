/**
 * KORIA Website - Main JavaScript
 * Enhanced for multi-page SEO optimized site
 */

document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initFaqAccordion();
    initSmoothScroll();
    initMobileMenu();
    initScrollAnimations();
    initFormValidation();
    initScrollIndicator();
    initO2OSlider();
    initScrollToTop();
    initLangSelector();
    markFontsLoaded();
});

/**
 * Language Selector dropdown and active state
 */
function initLangSelector() {
    const langBtn = document.querySelector('.lang-btn');
    const langSelector = document.querySelector('.lang-selector');
    const langOptions = document.querySelectorAll('.lang-option');

    if (langBtn && langSelector) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langSelector.classList.toggle('active');
        });

        document.addEventListener('click', () => {
            langSelector.classList.remove('active');
        });

        // Highlight active language based on URL with more robust detection
        const currentPath = window.location.pathname.toLowerCase();
        // Check for 'en' as a directory segment in both forward and backslash paths
        const isInEnglish = currentPath.split('/').some(segment => segment === 'en') ||
            currentPath.split('\\').some(segment => segment === 'en');

        const span = langBtn.querySelector('span');
        if (isInEnglish) {
            if (span) span.textContent = 'EN';
        } else {
            if (span) span.textContent = 'KR';
        }

        langOptions.forEach(option => {
            const isEnOption = option.textContent.includes('(EN)');
            if ((isInEnglish && isEnOption) || (!isInEnglish && !isEnOption)) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
}

/**
 * Mark fonts as loaded for CLS optimization
 */
function markFontsLoaded() {
    if ('fonts' in document) {
        document.fonts.ready.then(function () {
            document.body.classList.add('fonts-loaded');
        });
    } else {
        document.body.classList.add('fonts-loaded');
    }
}

/**
 * Header scroll effect
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * FAQ accordion functionality
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const btn = otherItem.querySelector('.faq-question');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });

                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href === '#' || href === '#!') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerHeight = document.querySelector('.header')?.offsetHeight || 72;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const isActive = nav.classList.contains('active');

            nav.classList.toggle('active');
            menuBtn.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', !isActive);
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

function closeMobileMenu() {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');

    if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        menuBtn?.classList.remove('active');
        menuBtn?.setAttribute('aria-expanded', 'false');
    }
}

/**
 * Scroll animations using Intersection Observer
 */
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
        '.business-card, .theme-card, .feature-card, .o2o-feature, .roadmap-phase, .roadmap-phase-preview, .stat-item, .content-grid, .contact-detail'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transitionDelay = `${index * 50}ms`;
        observer.observe(el);
    });
}

/**
 * Form validation for contact page
 */
function initFormValidation() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Basic validation
            if (!data.name || !data.email || !data.message) {
                alert('필수 항목을 모두 입력해주세요.');
                return;
            }

            if (!isValidEmail(data.email)) {
                alert('올바른 이메일 주소를 입력해주세요.');
                return;
            }

            // Success message (in production, this would send to a server)
            alert('문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
            form.reset();
        });
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Scroll indicator visibility control
 * Hide when scrolled 5%, show when at top
 */
function initScrollIndicator() {
    const scrollIndicator = document.getElementById('scrollIndicator');
    if (!scrollIndicator) return;

    const threshold = window.innerHeight * 0.05; // 5% of viewport height

    function updateIndicatorVisibility() {
        if (window.pageYOffset > threshold) {
            scrollIndicator.classList.add('hidden');
        } else {
            scrollIndicator.classList.remove('hidden');
        }
    }

    // Initial check
    updateIndicatorVisibility();

    // Listen to scroll
    window.addEventListener('scroll', updateIndicatorVisibility, { passive: true });
}

/**
 * O2O Section Slider - syncs with feature cards
 */
function initO2OSlider() {
    const slider = document.getElementById('o2oSlider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.o2o-slide');
    const dots = slider.querySelectorAll('.o2o-dot');
    const features = document.querySelectorAll('.o2o-feature[data-index]');
    let currentIndex = 0;
    let autoSlideInterval;

    function goToSlide(index) {
        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        // Update feature cards
        features.forEach((feature, i) => {
            feature.classList.toggle('active', i === index);
        });

        currentIndex = index;
    }

    function nextSlide() {
        const next = (currentIndex + 1) % slides.length;
        goToSlide(next);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Dot click handlers
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.dataset.index);
            goToSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });

    // Feature card hover/click handlers
    features.forEach(feature => {
        feature.addEventListener('mouseenter', () => {
            const index = parseInt(feature.dataset.index);
            goToSlide(index);
            stopAutoSlide();
        });

        feature.addEventListener('mouseleave', () => {
            startAutoSlide();
        });

        feature.addEventListener('click', () => {
            const index = parseInt(feature.dataset.index);
            goToSlide(index);
        });
    });

    // Start auto-slide
    startAutoSlide();

    // Pause on slider hover
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
}

/**
 * Scroll to Top Button
 * Shows after 10% scroll, scrolls to top on click
 */
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    const threshold = document.documentElement.scrollHeight * 0.1;

    function updateButtonVisibility() {
        if (window.pageYOffset > threshold) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }

    updateButtonVisibility();
    window.addEventListener('scroll', updateButtonVisibility, { passive: true });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
