/**
 * GlowPure Skincare Landing Page JS
 * Handles luxury UI behaviors, scroll animations, interactive sliders, and checkout popups.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.main-header');
    const handleScrollHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Initialize on load


    // ==========================================
    // 2. Mobile Navigation Toggle
    // ==========================================
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileNavToggle.addEventListener('click', () => {
        mobileNavToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    // ==========================================
    // 3. Scroll Reveal & Fade-in Animations
    // ==========================================
    const animateOnScroll = () => {
        const fadeElements = document.querySelectorAll('.fade-in');
        const revealElements = document.querySelectorAll('.scroll-reveal');

        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target); // Animate once
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => observer.observe(el));
        revealElements.forEach(el => observer.observe(el));
    };
    animateOnScroll();


    // ==========================================
    // 4. Ingredient Showcase Tabs
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.ingredient-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            // Toggle buttons active class
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle contents active class
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetId) {
                    // Slight delay for animation effect
                    setTimeout(() => {
                        content.classList.add('active');
                    }, 50);
                }
            });
        });
    });


    // ==========================================
    // 5. Interactive Before/After Split Slider
    // ==========================================
    const sliderContainer = document.getElementById('sliderComparison');
    const afterImage = document.getElementById('imageAfter');
    const sliderHandle = document.getElementById('sliderHandle');
    
    if (sliderContainer && afterImage && sliderHandle) {
        let isDragging = false;

        const updateSlider = (clientX) => {
            const rect = sliderContainer.getBoundingClientRect();
            const positionX = clientX - rect.left;
            let percentage = (positionX / rect.width) * 100;

            // Restrict bounds between 5% and 95%
            if (percentage < 5) percentage = 5;
            if (percentage > 95) percentage = 95;

            // Update DOM
            afterImage.style.width = `${100 - percentage}%`;
            sliderHandle.style.left = `${percentage}%`;
        };

        // Desktop Events
        sliderHandle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault();
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            updateSlider(e.clientX);
        });

        // Touch / Mobile Events
        sliderHandle.addEventListener('touchstart', (e) => {
            isDragging = true;
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            if (e.touches.length > 0) {
                updateSlider(e.touches[0].clientX);
            }
        });

        // Click on slider container to shift
        sliderContainer.addEventListener('click', (e) => {
            if (e.target === sliderHandle || sliderHandle.contains(e.target)) return;
            updateSlider(e.clientX);
        });
    }


    // ==========================================
    // 6. Testimonials Carousel
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const indicators = document.querySelectorAll('.carousel-indicators .indicator');
    const btnPrev = document.getElementById('carouselPrev');
    const btnNext = document.getElementById('carouselNext');
    let currentSlide = 0;
    let carouselInterval;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    };

    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);

    if (btnPrev && btnNext) {
        btnNext.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        btnPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                const index = parseInt(indicator.getAttribute('data-index'), 10);
                showSlide(index);
                resetAutoplay();
            });
        });
    }

    const startAutoplay = () => {
        carouselInterval = setInterval(nextSlide, 7000);
    };

    const resetAutoplay = () => {
        clearInterval(carouselInterval);
        startAutoplay();
    };

    if (slides.length > 0) {
        startAutoplay();
    }


    // ==========================================
    // 7. Sensory Stats Number Counter Animation
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.sensory-stats');
    
    if (statNumbers.length > 0 && statsSection) {
        let animated = false;

        const animateNumbers = () => {
            statNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'), 10);
                let current = 0;
                const increment = Math.ceil(target / 40); // speed controls
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        num.textContent = `${target}%`;
                        clearInterval(interval);
                    } else {
                        num.textContent = `${current}%`;
                    }
                }, 30);
            });
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateNumbers();
                    animated = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }


    // ==========================================
    // 8. Order / Reservation Flow
    // ==========================================
    const qtyVal = document.getElementById('qtyVal');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const btnOrder = document.getElementById('btnOrder');
    
    const orderModal = document.getElementById('orderModal');
    const modalClose = document.getElementById('modalClose');
    const modalQty = document.getElementById('modalQty');
    const modalSummaryQty = document.getElementById('modalSummaryQty');
    const modalSummaryTotal = document.getElementById('modalSummaryTotal');
    const btnFinalize = document.getElementById('btnFinalize');
    const timerVal = document.getElementById('timerVal');

    let currentQty = 1;
    const basePrice = 59.00;

    if (qtyMinus && qtyPlus && qtyVal) {
        qtyPlus.addEventListener('click', () => {
            currentQty++;
            qtyVal.textContent = currentQty;
        });

        qtyMinus.addEventListener('click', () => {
            if (currentQty > 1) {
                currentQty--;
                qtyVal.textContent = currentQty;
            }
        });
    }

    // Modal timer reservation countdown
    let timerInterval;
    const startReservationTimer = () => {
        let minutes = 5;
        let seconds = 0;
        
        clearInterval(timerInterval);
        
        timerInterval = setInterval(() => {
            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(timerInterval);
                    timerVal.textContent = "Expired";
                    return;
                }
                minutes--;
                seconds = 59;
            } else {
                seconds--;
            }
            
            const formatSec = seconds < 10 ? `0${seconds}` : seconds;
            const formatMin = minutes < 10 ? `0${minutes}` : minutes;
            timerVal.textContent = `${formatMin}:${formatSec}`;
        }, 1000);
    };

    if (btnOrder && orderModal && modalClose) {
        btnOrder.addEventListener('click', () => {
            // Update modal summary
            const totalPrice = (basePrice * currentQty).toFixed(2);
            modalQty.textContent = currentQty;
            modalSummaryQty.textContent = `${currentQty}x`;
            modalSummaryTotal.textContent = `$${totalPrice}`;

            // Open modal
            orderModal.classList.add('active');
            startReservationTimer();
        });

        modalClose.addEventListener('click', () => {
            orderModal.classList.remove('active');
            clearInterval(timerInterval);
        });

        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                orderModal.classList.remove('active');
                clearInterval(timerInterval);
            }
        });
    }

    if (btnFinalize) {
        btnFinalize.addEventListener('click', () => {
            alert(`Thank you for choosing GlowPure! Your reservation for ${currentQty} bottle(s) is confirmed. Redirecting to billing...`);
            orderModal.classList.remove('active');
            clearInterval(timerInterval);
        });
    }
});
