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
});
