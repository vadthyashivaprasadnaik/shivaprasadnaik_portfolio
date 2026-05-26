/**
 * Vadthya Shiva Prasad Naik - Personal Portfolio Website
 * Core Frontend Interactions Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 0. Premium Preloader Dismiss Engine
    // ==========================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Dismiss preloader after the SVG stroke and fill sequence has completed (4.0s)
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.classList.remove('preloader-active');
            
            // Allow DOM cleanup after curtain transition finishes (900ms)
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 900);
        }, 4000);
    }
    
    // ==========================================
    // 1. Theme Engine (Dark / Light Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const darkIcon = themeToggleBtn.querySelector('.theme-icon-dark');
    const lightIcon = themeToggleBtn.querySelector('.theme-icon-light');
    const htmlElement = document.documentElement;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    // Set initial theme
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        setTheme('light');
    } else {
        setTheme('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        if (currentTheme === 'dark') {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        
        if (theme === 'light') {
            darkIcon.classList.add('d-none');
            lightIcon.classList.remove('d-none');
        } else {
            lightIcon.classList.add('d-none');
            darkIcon.classList.remove('d-none');
        }
    }

    // ==========================================
    // 2. Sticky Navbar & Scroll Progress
    // ==========================================
    const mainNav = document.getElementById('main-nav');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        // Progress bar width
        scrollProgress.style.width = scrollPercent + '%';
        
        // Sticky header padding collapse
        if (scrollTop > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // Close mobile navbar on nav-link click
    const navLinks = document.querySelectorAll('.nav-menu-list .nav-link');
    const navbarCollapse = document.getElementById('navbarContent');
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });

    // ==========================================
    // 3. ScrollSpy Navigation Highlighting (IntersectionObserver)
    // ==========================================
    const spySections = document.querySelectorAll('section[id]');
    const spyNavLinks = document.querySelectorAll('.nav-menu-list .nav-link');

    const spyOptions = {
        root: null,
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0
    };

    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                spyNavLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, spyOptions);

    spySections.forEach(section => spyObserver.observe(section));

    // ==========================================
    // 4. Section Scroll Reveal Animations
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(element => {
        revealOnScrollObserver.observe(element);
    });

    // Failsafe: if scrolled near the bottom, force-reveal any remaining elements (like the footer)
    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 100)) {
            document.querySelectorAll('.reveal-on-scroll:not(.active)').forEach(el => {
                el.classList.add('active');
            });
        }
    });

    // ==========================================
    // 5. Typing Animation (Hero Section)
    // ==========================================
    const typedTextSpan = document.querySelector('.typed-text');
    const textArray = [
        "Aspiring Software Engineer", 
        "Full-Stack Developer", 
        "TCS CodeVita Global Rank 361", 
        "Competitive Programmer"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, newTextDelay);
    }

    // ==========================================
    // 6. Interactive Contact Form Handler (Async with custom Validation Glows)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitBtnText = submitBtn.querySelector('.submit-btn-text');
    const submitBtnSpinner = submitBtn.querySelector('.spinner-border');

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    function validateInput(input, condition, errorMessage) {
        if (!input) return false;
        let feedback = input.parentNode.querySelector('.invalid-feedback-custom');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback-custom';
            input.parentNode.appendChild(feedback);
        }
        
        if (condition) {
            input.classList.remove('is-invalid-custom');
            input.classList.add('is-valid-custom');
            feedback.style.display = 'none';
            return true;
        } else {
            input.classList.remove('is-valid-custom');
            input.classList.add('is-invalid-custom');
            feedback.textContent = errorMessage;
            feedback.style.display = 'block';
            return false;
        }
    }

    // Real-time input validation listeners
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            validateInput(nameInput, nameInput.value.trim().length >= 3, 'Name must be at least 3 characters.');
        });
    }
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateInput(emailInput, emailRegex.test(emailInput.value.trim()), 'Please enter a valid email address.');
        });
    }
    if (subjectInput) {
        subjectInput.addEventListener('input', () => {
            validateInput(subjectInput, subjectInput.value.trim().length >= 2, 'Subject must be at least 2 characters.');
        });
    }
    if (messageInput) {
        messageInput.addEventListener('input', () => {
            validateInput(messageInput, messageInput.value.trim().length >= 10, 'Message must be at least 10 characters.');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Execute all validations
            const isNameValid = validateInput(nameInput, nameInput.value.trim().length >= 3, 'Name must be at least 3 characters.');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const isEmailValid = validateInput(emailInput, emailRegex.test(emailInput.value.trim()), 'Please enter a valid email address.');
            const isSubjectValid = validateInput(subjectInput, subjectInput.value.trim().length >= 2, 'Subject must be at least 2 characters.');
            const isMessageValid = validateInput(messageInput, messageInput.value.trim().length >= 10, 'Message must be at least 10 characters.');

            if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
                // Highlighting invalid fields and scroll to form feedback
                formFeedback.classList.add('error');
                formFeedback.innerHTML = `<i class="bi bi-exclamation-triangle-fill"></i> <div>Please resolve the errors highlighted in red.</div>`;
                formFeedback.style.display = 'flex';
                formFeedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            // Hide previous feedback
            formFeedback.style.display = 'none';
            formFeedback.className = 'form-feedback';
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending Message...';
            submitBtnSpinner.classList.remove('d-none');
            
            // Gather form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            try {
                const response = await fetch('/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (response.ok && result.success) {
                    // Success state
                    formFeedback.classList.add('success');
                    formFeedback.innerHTML = `<i class="bi bi-check-circle-fill"></i> <div>${result.message}</div>`;
                    formFeedback.style.display = 'flex';
                    
                    // Clear validation classes
                    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                        if (input) input.classList.remove('is-valid-custom', 'is-invalid-custom');
                    });
                    contactForm.reset();
                } else {
                    // Server error message
                    formFeedback.classList.add('error');
                    formFeedback.innerHTML = `<i class="bi bi-exclamation-triangle-fill"></i> <div>${result.message || 'Error occurred. Please try again.'}</div>`;
                    formFeedback.style.display = 'flex';
                }
            } catch (error) {
                // Network error
                formFeedback.classList.add('error');
                formFeedback.innerHTML = `<i class="bi bi-wifi-off"></i> <div>Failed to send. Please check your network connection and try again.</div>`;
                formFeedback.style.display = 'flex';
                console.error('Contact Form error:', error);
            } finally {
                // Restore button state
                submitBtn.disabled = false;
                submitBtnText.textContent = 'Send Message';
                submitBtnSpinner.classList.add('d-none');
            }
        });
    }

    // ==========================================
    // 7. Subtle Background Parallax Shift
    // ==========================================
    const orb1 = document.querySelector('.blur-orb-1');
    const orb2 = document.querySelector('.blur-orb-2');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        // Very light, subtle background depth shift (4% and 6% vertical parallax)
        if (orb1) orb1.style.transform = `translateY(${scrollTop * 0.04}px)`;
        if (orb2) orb2.style.transform = `translateY(${scrollTop * -0.06}px)`;
    });

    // ==========================================
    // 8. Cinematic Hero Mouse-Follow Spotlight
    // ==========================================
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            heroSection.style.setProperty('--mouse-x', `${x}px`);
            heroSection.style.setProperty('--mouse-y', `${y}px`);
        });
    }
});
