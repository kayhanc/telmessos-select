// Path: src/app.js
// Dependencies: None (Vanilla JS)

/**
 * Telmessos Select - Main Application Script
 * Ultra-Luxury Resort Website
 * 
 * Features:
 * - Smooth header scroll effects
 * - Mobile menu toggle
 * - Date picker initialization
 * - Guest counter logic
 * - Intersection Observer animations
 * - Horizontal scroll snap indicators
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const guestCountDisplay = document.getElementById('guest-count');
    const guestButtons = document.querySelectorAll('.guest-btn');
    const scrollDots = document.querySelectorAll('.scroll-dot');
    const suitesContainer = document.querySelector('.suites-scroll-container');

    // ============================================
    // State
    // ============================================
    let guestCount = 2;
    const minGuests = 1;
    const maxGuests = 8;

    // ============================================
    // Header Scroll Effect
    // ============================================
    function handleScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Toggle hamburger icon
            const icon = mobileMenuBtn.querySelector('svg');
            if (mobileMenu.classList.contains('hidden')) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/>';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/>';
            }
        });

        // Close menu when clicking links
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ============================================
    // Date Picker Initialization
    // ============================================
    function initDatePickers() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayAfter = new Date(today);
        dayAfter.setDate(dayAfter.getDate() + 2);

        const formatDate = (date) => date.toISOString().split('T')[0];

        if (checkinInput) {
            checkinInput.min = formatDate(today);
            checkinInput.value = formatDate(tomorrow);
        }

        if (checkoutInput) {
            checkoutInput.min = formatDate(tomorrow);
            checkoutInput.value = formatDate(dayAfter);
        }

        // Update checkout min when checkin changes
        if (checkinInput && checkoutInput) {
            checkinInput.addEventListener('change', () => {
                const checkinDate = new Date(checkinInput.value);
                const minCheckout = new Date(checkinDate);
                minCheckout.setDate(minCheckout.getDate() + 1);
                checkoutInput.min = formatDate(minCheckout);
                
                if (new Date(checkoutInput.value) <= checkinDate) {
                    checkoutInput.value = formatDate(minCheckout);
                }
            });
        }
    }

    initDatePickers();

    // ============================================
    // Guest Counter
    // ============================================
    function updateGuestDisplay() {
        if (guestCountDisplay) {
            guestCountDisplay.textContent = `${guestCount} Yetişkin`;
        }
    }

    guestButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            
            if (action === 'increase' && guestCount < maxGuests) {
                guestCount++;
            } else if (action === 'decrease' && guestCount > minGuests) {
                guestCount--;
            }
            
            updateGuestDisplay();
        });
    });

    // ============================================
    // Scroll Snap Indicators
    // ============================================
    if (suitesContainer && scrollDots.length) {
        suitesContainer.addEventListener('scroll', () => {
            const scrollLeft = suitesContainer.scrollLeft;
            const cardWidth = 392; // 380px + 12px gap
            const activeIndex = Math.round(scrollLeft / cardWidth);
            
            scrollDots.forEach((dot, index) => {
                dot.classList.toggle('active', index === activeIndex);
            });
        }, { passive: true });

        scrollDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const cardWidth = 392;
                suitesContainer.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                });
            });
        });
    }

    // ============================================
    // Intersection Observer for Animations
    // ============================================
    const animateOnScroll = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe section headers and cards
        document.querySelectorAll('section > .container > .text-center').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });

        document.querySelectorAll('.amenity-card').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.animationDelay = `${index * 0.1}s`;
            observer.observe(el);
        });
    };

    // Run after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', animateOnScroll);
    } else {
        animateOnScroll();
    }

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetSelector = this.getAttribute('href');

            // Ignore placeholder hash links (e.g. href="#") to avoid selector errors.
            if (!targetSelector || targetSelector === '#') {
                return;
            }

            let target = null;
            try {
                target = document.querySelector(targetSelector);
            } catch (_) {
                // Ignore malformed selectors instead of crashing click handling.
                return;
            }

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // Booking Form Submit
    // ============================================
    const bookingBtn = document.querySelector('.btn-gold');
    if (bookingBtn) {
        bookingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const checkin = checkinInput?.value;
            const checkout = checkoutInput?.value;
            
            if (!checkin || !checkout) {
                alert('Lütfen giriş ve çıkış tarihlerini seçin.');
                return;
            }

            // In a real app, this would redirect to booking page
            const message = `Rezervasyon Bilgileri:\n\nGiriş: ${checkin}\nÇıkış: ${checkout}\nMisafir: ${guestCount} Yetişkin\n\nDetaylar için bizi arayın: +90 252 616 66 66`;
            alert(message);
        });
    }

    // ============================================
    // Parallax Effect for Hero (Optional - Performance Friendly)
    // ============================================
    const heroSection = document.getElementById('hero');
    if (heroSection && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrolled = window.scrollY;
                    if (scrolled < window.innerHeight) {
                        const heroImage = heroSection.querySelector('img');
                        if (heroImage) {
                            heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    console.log('🏨 Telmessos Select - Luxury Resort & Spa');
    console.log('💫 Website initialized successfully');

})();
