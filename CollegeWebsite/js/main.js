// js/main.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Dynamic Injection of Header & Footer
    injectHeader();
    injectFooter();
    
    // 2. Inject Premium VGU/Amity Floating Widgets
    injectFloatingWidgets();
    
    // 3. Initialize Navigation Interactions
    initNavigation();
    
    // 4. Initialize Shared Widgets (Back-to-top, Ticker, newsletter)
    initSharedWidgets();

    // 5. Hero Slider (if exists)
    initHeroSlider();

    // 6. Testimonial Slider (if exists)
    initTestimonialSlider();

    // 7. Stats Count Up (if exists)
    initStatsCountUp();
});

// Toast Helper
window.showToast = function(message, type = 'success') {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> <span>${message}</span>`;
        document.body.appendChild(toast);
    } else {
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> <span>${message}</span>`;
    }
    
    setTimeout(() => {
        toast.classList.add('active');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4500);
};

function injectHeader() {
    const headerContainer = document.getElementById("header-container");
    if (!headerContainer) return;
    
    // Determine active file for highlighting
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    
    headerContainer.innerHTML = `
        <!-- Top Info Ticker Ribbon -->
        <div class="top-ribbon">
            <div class="container flex-between">
                <div class="ticker-wrap">
                    <div class="ticker-content">
                        <span class="ticker-item"><i class="fas fa-bullhorn text-gold"></i> Admissions Open for Academic Session 2026-27! Apply Now.</span>
                        <span class="ticker-item"><i class="fas fa-certificate text-gold"></i> UGC & DEB Approved Online Degree Programs.</span>
                        <span class="ticker-item"><i class="fas fa-graduation-cap text-gold"></i> 100% Placement Assistance with 150+ Hiring Partners.</span>
                    </div>
                </div>
                <div class="top-contact flex-center" style="gap: 1.5rem;">
                    <span><i class="fas fa-phone-alt text-gold"></i> +91 7073339966</span>
                    <span><i class="fas fa-envelope text-gold"></i> info@Shriramitgkjaipur@gmail.com</span>
                </div>
            </div>
        </div>
        
        <!-- Navigation Header -->
        <header>
            <div class="container flex-between header-main">
                <a href="index.html" class="logo-container">
                    <img src="images/logo.png" alt="Shri Ram IT & Management College" class="logo-img">

<div class="logo-text">
    <h2>Shri Ram</h2>
    <p>IT & Management College</p>
</div>
                </a>
                
                <nav>
                    <ul class="nav-menu">
                        <li class="nav-item"><a href="index.html" class="nav-link ${currentPath === 'index.html' ? 'active' : ''}">Home</a></li>
                        <li class="nav-item"><a href="about.html" class="nav-link ${currentPath === 'about.html' ? 'active' : ''}">About Us</a></li>
                        
                        <li class="nav-item">
                            <a href="programs.html" class="nav-link ${currentPath === 'programs.html' ? 'active' : ''}">Programs <i class="fas fa-chevron-down" style="font-size: 0.75rem;"></i></a>
                            <div class="dropdown-menu">
                                <a href="programs.html#bca" class="dropdown-link">BCA (Computer Applications)</a>
                                <a href="programs.html#bba" class="dropdown-link">BBA (Business Administration)</a>
                                <a href="programs.html#ba" class="dropdown-link">BA (Bachelor of Arts)</a>
                                <a href="programs.html#ma" class="dropdown-link">MA (Master of Arts)</a>
                                <a href="programs.html#mba" class="dropdown-link">MBA (Business Admin - PG)</a>
                                <a href="programs.html#mca" class="dropdown-link">MCA (Computer Apps - PG)</a>
                            </div>
                        </li>
                        
                        <li class="nav-item">
                            <a href="#" class="nav-link ${['online-courses.html', 'distance-learning.html'].includes(currentPath) ? 'active' : ''}">Modes of Learning <i class="fas fa-chevron-down" style="font-size: 0.75rem;"></i></a>
                            <div class="dropdown-menu">
                                <a href="online-courses.html" class="dropdown-link">Online Courses</a>
                                <a href="distance-learning.html" class="dropdown-link">Distance Learning</a>
                            </div>
                        </li>
                        
                        <li class="nav-item"><a href="admissions.html" class="nav-link ${currentPath === 'admissions.html' ? 'active' : ''}">Admissions</a></li>
                        
                        <li class="nav-item">
                            <a href="#" class="nav-link ${['student-login.html', 'lms.html', 'fee-payment.html', 'study-material.html', 'examination.html', 'results.html', 'admin-dashboard.html'].includes(currentPath) ? 'active' : ''}">Student Corner <i class="fas fa-chevron-down" style="font-size: 0.75rem;"></i></a>
                            <div class="dropdown-menu">
                                <a href="student-login.html" class="dropdown-link"><i class="fas fa-sign-in-alt"></i> Student Portal Login</a>
                                <a href="lms.html" class="dropdown-link"><i class="fas fa-laptop-code"></i> LMS Dashboard</a>
                                <a href="fee-payment.html" class="dropdown-link"><i class="fas fa-credit-card"></i> Pay Semester Fees</a>
                                <a href="study-material.html" class="dropdown-link"><i class="fas fa-book-reader"></i> E-Study Material</a>
                                <a href="examination.html" class="dropdown-link"><i class="fas fa-edit"></i> Examination Portal</a>
                                <a href="results.html" class="dropdown-link"><i class="fas fa-poll"></i> Check Results</a>
                                <a href="admin-dashboard.html" class="dropdown-link" style="border-top: 1px dashed var(--border-color); color: var(--accent-dark); font-weight:700;"><i class="fas fa-user-shield"></i> Admin Control Panel</a>
                            </div>
                        </li>
                        
                        <li class="nav-item"><a href="gallery.html" class="nav-link ${currentPath === 'gallery.html' ? 'active' : ''}">Gallery</a></li>
                        <li class="nav-item"><a href="faq.html" class="nav-link ${currentPath === 'faq.html' ? 'active' : ''}">FAQ</a></li>
                        <li class="nav-item"><a href="contact.html" class="nav-link ${currentPath === 'contact.html' ? 'active' : ''}">Contact Us</a></li>
                    </ul>
                </nav>
                
                <div class="flex-center" style="gap: 1rem;">
                    <a href="admissions.html" class="btn btn-secondary btn-sm" style="padding: 0.5rem 1.25rem; font-size: 0.85rem; border-radius: var(--border-radius-sm);">Apply 2026</a>
                    <div class="mobile-nav-toggle"><i class="fas fa-bars"></i></div>
                </div>
            </div>
        </header>
    `;
}

function injectFooter() {
    const footerContainer = document.getElementById("footer-container");
    if (!footerContainer) return;
    
    footerContainer.innerHTML = `
        <footer>
            <div class="container grid-4">
                <div>
                    <div class="footer-logo">
                        <i class="fas fa-university logo-icon" style="color: var(--accent); font-size: 2rem;"></i>
                        <div class="logo-text">
                            <h2 style="color: var(--white); font-size: 1.25rem;">Shri Ram</h2>
                            <p style="color: var(--accent); font-size: 0.65rem;">IT & Management College</p>
                        </div>
                    </div>
                    <p style="font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.5rem; color: rgba(255,255,255,0.7);">
                        Empowering students globally with premium online and distance education. UGC approved graduate & postgraduate degree pathways in IT and management.
                    </p>
                    <div class="social-icons">
                        <a href="#" class="social-icon flex-center"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="social-icon flex-center"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="social-icon flex-center"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#" class="social-icon flex-center"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="social-icon flex-center"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div>
                    <h3 class="footer-title">Academic Programs</h3>
                    <ul class="footer-links">
                        <li><a href="programs.html#bca"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> BCA</a></li>
                        <li><a href="programs.html#bba"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> BBA</a></li>
                        <li><a href="programs.html#ba"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> BA</a></li>
                        <li><a href="programs.html#mba"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> MBA (Post Graduate)</a></li>
                        <li><a href="programs.html#mca"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> MCA (Post Graduate)</a></li>
                        <li><a href="programs.html#ma"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> MA</a></li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="footer-title">Quick Portals</h3>
                    <ul class="footer-links">
                        <li><a href="student-login.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> Student Login</a></li>
                        <li><a href="lms.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> LMS Dashboard</a></li>
                        <li><a href="fee-payment.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> Fee Payment</a></li>
                        <li><a href="study-material.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> Download Syllabus</a></li>
                        <li><a href="examination.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> Admit Card & Schedules</a></li>
                        <li><a href="results.html"><i class="fas fa-chevron-right" style="font-size: 0.7rem; margin-right: 0.5rem;"></i> Exam Results</a></li>
                    </ul>
                </div>
                
                <div>
                    <h3 class="footer-title">Weekly Newsletter</h3>
                    <p style="font-size: 0.85rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
                        Subscribe to get latest exam dates, placement schedules, and seminar updates.
                    </p>
                    <form class="newsletter-form" id="newsletter-form">
                        <input type="email" placeholder="Your Email" class="newsletter-input" required>
                        <button type="submit" class="newsletter-btn"><i class="fas fa-paper-plane"></i></button>
                    </form>
                    <p style="font-size: 0.85rem; color: var(--accent); margin-top: 1.5rem;">
                        <i class="fas fa-headset"></i> Support Helpline:<br>
                        <strong>1800-123-4567 (Toll Free)</strong>
                    </p>
                </div>
            </div>
            
            <div class="footer-bottom container flex-between" style="flex-wrap: wrap; gap: 1rem;">
                <p>&copy; ${new Date().getFullYear()} Shri Ram IT & Management College. All Rights Reserved.</p>
                <div style="display: flex; gap: 1.5rem;">
                    <a href="#" style="hover: var(--accent);">Privacy Policy</a>
                    <a href="#" style="hover: var(--accent);">Terms of Use</a>
                    <a href="faq.html" style="hover: var(--accent);">Sitemap</a>
                </div>
            </div>
        </footer>
    `;
}

function injectFloatingWidgets() {
    // 1. Right Sticky Quick Links (Amity/VGU Style)
    const quickLinksDiv = document.createElement("div");
    quickLinksDiv.className = "quick-links-floating";
    quickLinksDiv.innerHTML = `
        <a href="admissions.html" class="quick-link-item">
            <i class="fas fa-paper-plane"></i>
            <span class="quick-link-tooltip">Apply Now</span>
        </a>
        <a href="lms.html" class="quick-link-item">
            <i class="fas fa-laptop-code"></i>
            <span class="quick-link-tooltip">LMS Portal</span>
        </a>
        <a href="fee-payment.html" class="quick-link-item">
            <i class="fas fa-credit-card"></i>
            <span class="quick-link-tooltip">Pay Fee</span>
        </a>
        <a href="results.html" class="quick-link-item">
            <i class="fas fa-poll"></i>
            <span class="quick-link-tooltip">Check Results</span>
        </a>
        <a href="admin-dashboard.html" class="quick-link-item" style="background-color: var(--accent); color: var(--primary);">
            <i class="fas fa-user-shield"></i>
            <span class="quick-link-tooltip" style="background-color: var(--primary); color: var(--accent);">Admin Panel</span>
        </a>
    `;
    document.body.appendChild(quickLinksDiv);

    // 2. Bottom Right Counselling Help Bubble
    const counselDiv = document.createElement("div");
    counselDiv.className = "floating-counsel";
    counselDiv.innerHTML = `
        <div class="counsel-card" id="counsel-popup">
            <div style="display: flex; gap: 0.75rem; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
                <i class="fas fa-headset" style="font-size: 1.5rem; color: var(--accent-dark);"></i>
                <div>
                    <h4 style="font-size: 0.95rem; color: var(--primary);">Counselling Desk</h4>
                    <p style="font-size: 0.75rem; color: var(--success); font-weight:600;"><i class="fas fa-circle"></i> Support Online</p>
                </div>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-dark); margin-bottom: 1rem; line-height: 1.4;">
                Need help deciding which degree fits your goals? Talk directly to our academic counsellors.
            </p>
            <a href="tel:18001234567" class="btn btn-primary btn-sm" style="width: 100%; padding: 0.5rem 1rem; font-size: 0.8rem; border-radius:4px;"><i class="fas fa-phone-alt"></i> Call Toll-Free Helpline</a>
        </div>
        <button class="counsel-bubble flex-center" id="counsel-toggle-btn"><i class="fas fa-comment-dots"></i></button>
    `;
    document.body.appendChild(counselDiv);

    // Event listener for toggle
    const toggleBtn = document.getElementById("counsel-toggle-btn");
    const popupCard = document.getElementById("counsel-popup");
    
    if (toggleBtn && popupCard) {
        toggleBtn.addEventListener("click", () => {
            popupCard.classList.toggle("active");
        });
        
        // Close if click outside
        document.addEventListener("click", (e) => {
            if (!counselDiv.contains(e.target)) {
                popupCard.classList.remove("active");
            }
        });
    }
}

function initNavigation() {
    const mobileToggle = document.querySelector(".mobile-nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            const icon = mobileToggle.querySelector("i");
            if (navMenu.classList.contains("active")) {
                icon.className = "fas fa-times";
            } else {
                icon.className = "fas fa-bars";
            }
        });
    }

    // Header sticky scrolling behavior
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile nav item dropdown clicks
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        const link = item.querySelector(".nav-link");
        const dropdown = item.querySelector(".dropdown-menu");
        if (dropdown && link) {
            link.addEventListener("click", (e) => {
                if (window.innerWidth <= 768) {
                    // Prevent navigation to placeholder '#' links
                    if (link.getAttribute("href") === "#") {
                        e.preventDefault();
                    }
                    item.classList.toggle("active-mobile");
                }
            });
        }
    });
}

function initSharedWidgets() {
    // Back-to-top button
    const backToTopBtn = document.createElement("button");
    backToTopBtn.className = "btn-back-to-top";
    backToTopBtn.innerHTML = `<i class="fas fa-chevron-up"></i>`;
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });
    
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Newsletter submit listener
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input").value;
            showToast(`Thank you! ${emailInput} has been subscribed to updates.`, "success");
            newsletterForm.reset();
        });
    }
}

// Hero banner slider
function initHeroSlider() {
    const slides = document.querySelectorAll(".hero-slider .slide");
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    const arrowNext = document.querySelector(".arrow-next");
    const arrowPrev = document.querySelector(".arrow-prev");
    const dotsContainer = document.querySelector(".slider-dots");
    
    // Clear out any old dots
    dotsContainer.innerHTML = "";
    
    // Generate dots
    slides.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll(".slider-dots .dot");
    
    function goToSlide(n) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }
    
    if (arrowNext) {
        arrowNext.addEventListener("click", () => goToSlide(currentSlide + 1));
    }
    if (arrowPrev) {
        arrowPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
    }
    
    // Auto-advance
    let slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
    
    const sliderContainer = document.querySelector(".hero-slider");
    sliderContainer.addEventListener("mouseenter", () => clearInterval(slideInterval));
    sliderContainer.addEventListener("mouseleave", () => {
        slideInterval = setInterval(() => goToSlide(currentSlide + 1), 6000);
    });
}

// Testimonials Slider
function initTestimonialSlider() {
    const testimonialSlides = document.querySelectorAll(".testimonial-slide");
    if (testimonialSlides.length === 0) return;
    
    let current = 0;
    
    // Add dot controls underneath the testimonials
    const container = document.querySelector(".testimonials-slider");
    
    // Clear old dots first if any
    const oldDots = container.querySelector(".testimonial-dots");
    if (oldDots) oldDots.remove();

    const dotsBox = document.createElement("div");
    dotsBox.className = "testimonial-dots";
    dotsBox.style.display = "flex";
    dotsBox.style.justifyContent = "center";
    dotsBox.style.gap = "0.5rem";
    dotsBox.style.marginTop = "1.5rem";
    
    testimonialSlides.forEach((_, index) => {
        const tdot = document.createElement("div");
        tdot.className = `dot ${index === 0 ? 'active' : ''}`;
        tdot.style.backgroundColor = index === 0 ? "var(--accent)" : "rgba(255, 255, 255, 0.3)";
        tdot.style.width = "10px";
        tdot.style.height = "10px";
        tdot.style.borderRadius = "50%";
        tdot.style.cursor = "pointer";
        tdot.style.transition = "0.2s ease";
        
        tdot.addEventListener("click", () => {
            testimonialSlides[current].classList.remove("active");
            dotsBox.children[current].classList.remove("active");
            dotsBox.children[current].style.backgroundColor = "rgba(255, 255, 255, 0.3)";
            
            current = index;
            
            testimonialSlides[current].classList.add("active");
            dotsBox.children[current].classList.add("active");
            dotsBox.children[current].style.backgroundColor = "var(--accent)";
        });
        dotsBox.appendChild(tdot);
    });
    
    container.appendChild(dotsBox);
    
    setInterval(() => {
        const next = (current + 1) % testimonialSlides.length;
        dotsBox.children[next].click();
    }, 8000);
}

// Stats counter count-up effect when visible
function initStatsCountUp() {
    const counters = document.querySelectorAll(".counter-num");
    if (counters.length === 0) return;
    
    const countSpeed = 200; // lower is slower
    
    const startCounting = (counter) => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace("+", "");
            const increment = Math.ceil(target / countSpeed);
            
            if (count < target) {
                counter.innerText = (count + increment) + "+";
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target.toLocaleString() + "+";
            }
        };
        updateCount();
    };
    
    // Intersection Observer to start counters when visible
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounting(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(c => observer.observe(c));
}
