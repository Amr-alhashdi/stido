/**
 * Main JavaScript File for Zafat & Tabreekat Studio
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Day/Night Theme Toggling Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check for saved theme preference, default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        });
    }

    function updateThemeToggleIcon(theme) {
        if (!themeToggleBtn) return;
        if (theme === 'dark') {
            themeToggleBtn.innerHTML = '☀️';
            themeToggleBtn.setAttribute('title', 'الوضع النهاري');
        } else {
            themeToggleBtn.innerHTML = '🌙';
            themeToggleBtn.setAttribute('title', 'الوضع الليلي');
        }
    }


    // 2. Set current year in footer
    const yearSpan = document.getElementById('year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 3. Sticky Header on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Bottom Nav Active State & Scroll Spy
    const sections = document.querySelectorAll('section');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            bottomNavItems.forEach(item => {
                item.classList.remove('active');
                const href = item.getAttribute('href');
                if (href && href.includes(currentSectionId)) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 5. Mobile Menu Toggle (Fallback for older layouts)
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // 6. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const q = faq.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
                const answer = faq.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = null;
            });
            
            // If the clicked item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
                const answer = item.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 7. Contact Form - Netlify Forms async submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const successMsg = document.getElementById('form-success');
            const originalText = btn.textContent;

            btn.textContent = 'جاري الإرسال...';
            btn.disabled = true;

            try {
                const formData = new FormData(contactForm);
                await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                });
                contactForm.reset();
                btn.style.display = 'none';
                if (successMsg) successMsg.style.display = 'block';
            } catch (err) {
                btn.textContent = 'حدث خطأ. حاول مرة أخرى';
                btn.disabled = false;
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 3000);
            }
        });
    }

    // 8. Lightweight Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
    });

    // 9. Global Audio Player Logic
    const audioPlayer = document.getElementById('global-audio-player');
    const mainAudio = document.getElementById('main-audio');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const trackNameLabel = document.getElementById('player-track-name');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-bar-container');
    const closePlayerBtn = document.getElementById('close-player-btn');
    const playTrackBtns = document.querySelectorAll('.btn-play-track');

    let isPlaying = false;

    if (audioPlayer && mainAudio) {
        // Play track from buttons
        playTrackBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const src = btn.getAttribute('data-src');
                const title = btn.getAttribute('data-title');
                
                if (mainAudio.src !== src) {
                    mainAudio.src = src;
                    trackNameLabel.textContent = title;
                }
                
                audioPlayer.classList.add('visible');
                mainAudio.play();
                isPlaying = true;
                playPauseBtn.textContent = '⏸';
            });
        });

        // Play/Pause button logic
        playPauseBtn.addEventListener('click', () => {
            if (isPlaying) {
                mainAudio.pause();
                playPauseBtn.textContent = '▶';
            } else {
                mainAudio.play();
                playPauseBtn.textContent = '⏸';
            }
            isPlaying = !isPlaying;
        });

        // Close player
        closePlayerBtn.addEventListener('click', () => {
            mainAudio.pause();
            isPlaying = false;
            playPauseBtn.textContent = '▶';
            audioPlayer.classList.remove('visible');
        });

        // Update progress bar
        mainAudio.addEventListener('timeupdate', () => {
            if (mainAudio.duration) {
                const progressPercent = (mainAudio.currentTime / mainAudio.duration) * 100;
                progressBar.style.width = `${progressPercent}%`;
            }
        });

        // Seek audio
        progressContainer.addEventListener('click', (e) => {
            const width = progressContainer.clientWidth;
            const clickX = e.offsetX;
            const duration = mainAudio.duration;
            mainAudio.currentTime = (clickX / width) * duration;
        });

        // Reset on end
        mainAudio.addEventListener('ended', () => {
            isPlaying = false;
            playPauseBtn.textContent = '▶';
            progressBar.style.width = '0%';
        });
    }

    // 10. Mobile Auto-Scroll Slider for Services
    const portfolioGrid = document.getElementById('portfolio-grid');
    if (portfolioGrid) {
        let scrollInterval;
        let isUserScrolling = false;
        
        const startAutoScroll = () => {
            // Only on mobile
            if (window.innerWidth <= 768) {
                scrollInterval = setInterval(() => {
                    if (isUserScrolling) return; // Don't interrupt user
                    
                    const firstItem = portfolioGrid.querySelector('.portfolio-item');
                    if (!firstItem) return;
                    
                    const itemWidth = firstItem.offsetWidth + 12; // width + gap
                    const maxScroll = portfolioGrid.scrollWidth - portfolioGrid.clientWidth;
                    
                    // In RTL, scrollLeft is usually negative or 0 depending on browser. 
                    // Most modern browsers use negative values for RTL scrolling to the left.
                    const currentScroll = Math.abs(portfolioGrid.scrollLeft);
                    
                    if (currentScroll >= maxScroll - 10) {
                        // Reset to beginning (0)
                        portfolioGrid.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        // Scroll to the left (negative direction in RTL)
                        const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
                        portfolioGrid.scrollBy({ left: direction * itemWidth, behavior: 'smooth' });
                    }
                }, 3000); // 3 seconds
            }
        };

        const stopAutoScroll = () => clearInterval(scrollInterval);

        // Pause auto-scroll on interaction
        portfolioGrid.addEventListener('touchstart', () => {
            isUserScrolling = true;
            stopAutoScroll();
        }, { passive: true });
        
        portfolioGrid.addEventListener('touchend', () => {
            isUserScrolling = false;
            startAutoScroll();
        }, { passive: true });

        // Handle resize
        window.addEventListener('resize', () => {
            stopAutoScroll();
            startAutoScroll();
        });

        // Initialize
        startAutoScroll();
    }

});
