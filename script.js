/* ========================================
   DBE SOLUTIONS — Interactive Scripts
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Toggle Q&A Cards ----------
    const qaCards = document.querySelectorAll('.qa-card');

    qaCards.forEach(card => {
        const header = card.querySelector('.qa-header');
        const qText = card.querySelector('.q-text');

        const toggle = () => {
            const isOpen = card.classList.contains('open');
            // Close all others
            qaCards.forEach(c => c.classList.remove('open'));
            // Toggle current
            if (!isOpen) {
                card.classList.add('open');
                // Smooth scroll to card
                setTimeout(() => {
                    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        };

        header.addEventListener('click', toggle);
        qText.addEventListener('click', toggle);
    });

    // ---------- Topic Filters ----------
    const topicBtns = document.querySelectorAll('.topic-btn');

    topicBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const topic = btn.dataset.topic;

            // Update active button
            topicBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter cards
            qaCards.forEach(card => {
                if (topic === 'all' || card.dataset.topic === topic) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = 'cardFadeIn 0.4s ease-out backwards';
                } else {
                    card.classList.add('hidden');
                }
            });

            // Scroll to questions section
            document.getElementById('questions').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // ---------- Nav Scroll Effect ----------
    const nav = document.getElementById('main-nav');
    const backToTop = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Nav background
        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Back to top
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link
        updateActiveNav();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ---------- Active Nav Link ----------
    const sections = ['hero', 'questions', 'topics'];
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 100;

        let current = 'hero';
        sections.forEach(id => {
            const section = document.getElementById(id);
            if (section && section.offsetTop <= scrollY) {
                current = id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    }

    // ---------- Back to Top ----------
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- Intersection Observer for Animations ----------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'cardFadeIn 0.5s ease-out backwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    qaCards.forEach(card => observer.observe(card));

    // ---------- Keyboard Navigation ----------
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            qaCards.forEach(c => c.classList.remove('open'));
        }

        // Number keys 1-9 to open questions
        if (e.key >= '1' && e.key <= '9' && !e.ctrlKey && !e.altKey) {
            const target = e.target;
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
            
            const idx = parseInt(e.key) - 1;
            const visibleCards = [...qaCards].filter(c => !c.classList.contains('hidden'));
            if (visibleCards[idx]) {
                qaCards.forEach(c => c.classList.remove('open'));
                visibleCards[idx].classList.add('open');
                visibleCards[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });

    // ---------- Expand All / Collapse All on Double Click Section Title ----------
    const sectionTitle = document.querySelector('#questions .section-title');
    if (sectionTitle) {
        let allOpen = false;
        sectionTitle.style.cursor = 'pointer';
        sectionTitle.title = 'Double-click to expand/collapse all';
        sectionTitle.addEventListener('dblclick', () => {
            allOpen = !allOpen;
            qaCards.forEach(card => {
                if (!card.classList.contains('hidden')) {
                    card.classList.toggle('open', allOpen);
                }
            });
        });
    }

    // ---------- Smooth Anchor Scroll ----------
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---------- Initial state: open first card ----------
    // Don't auto-open, let user click
    console.log('✅ DBE Solutions loaded — Part II: 25 Questions');
});
