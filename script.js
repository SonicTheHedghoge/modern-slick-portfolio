/* ------------------------------------------------------------------
   MAIN.JS – handles Lenis smooth scrolling, custom cursor,
   preloader, GSAP animations, skill‑bar animation, particles,
   mobile navigation & back‑to‑top button.
------------------------------------------------------------------ */

/* --------------------------------------------------------------
   1️⃣ LENIS – buttery smooth scroll
-------------------------------------------------------------- */
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    direction: 'vertical',
    gestureDirection: 'vertical',
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* --------------------------------------------------------------
   2️⃣ CUSTOM CURSOR (glowing dot + follower)
-------------------------------------------------------------- */
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    follower.style.left = e.clientX + 'px';
    follower.style.top  = e.clientY + 'px';
});

/* cursor enlarge on interactive elements */
const hoverTargets = document.querySelectorAll('a, button, .project-card, .social-icon, .nav-link, .send-btn');
hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

/* --------------------------------------------------------------
   3️⃣ PRELOADER – fade out after page is ready
-------------------------------------------------------------- */
window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    setTimeout(() => {
        pre.classList.add('preloader-hidden');
        setTimeout(() => {
            pre.style.display = 'none';
        }, 600);
    }, 1500); // keep it visible shortly for the effect
});

/* --------------------------------------------------------------
   4️⃣ GSAP ANIMATIONS (section reveals, hero text, etc.)
-------------------------------------------------------------- */
gsap.registerPlugin(ScrollTrigger);

// Hero title animation (letter fade‑up)
gsap.from('.hero-name span', {
    y: 80,
    opacity: 0,
    stagger: 0.07,
    duration: 1,
    ease: 'power3.out'
});

// Fade‑in for each section
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
    });
});

// Project cards slight lift on scroll (already have hover lift)
gsap.utils.toArray('.project-card').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
    });
});

/* --------------------------------------------------------------
   5️⃣ SKILL‑BAR ANIMATION (trigger when About section enters view)
-------------------------------------------------------------- */
ScrollTrigger.create({
    trigger: '#about',
    start: 'top 70%',
    onEnter: () => {
        document.querySelectorAll('.skill-progress').forEach(bar => {
            const pct = bar.dataset.percent;
            bar.style.width = pct + '%';
        });
    }
});

/* --------------------------------------------------------------
   6️⃣ PARTICLES – floating circles in the hero background
-------------------------------------------------------------- */
function createHeroParticles() {
    const container = document.getElementById('heroParticles');
    const count = 30;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 8 + 4; // 4‑12 px
        const posX = Math.random() * 100; // %
        const posY = Math.random() * 100; // %
        const hue = Math.random() * 360;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${posX}%`;
        p.style.top = `${posY}%`;
        p.style.background = `hsl(${hue},70%,60%)`;
        p.style.animationDuration = `${Math.random() * 8 + 8}s`;
        p.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(p);
    }
}
createHeroParticles();

/* --------------------------------------------------------------
   7️⃣ MOBILE NAVIGATION (hamburger toggle)
-------------------------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

/* close mobile menu when a link is clicked */
document.querySelectorAll('#mobileMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

/* --------------------------------------------------------------
   8️⃣ BACK‑TO‑TOP BUTTON
-------------------------------------------------------------- */
function addBackToTop() {
    const btn = document.createElement('div');
    btn.className = 'back-to-top';
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(btn);

    // Show / hide on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) btn.classList.add('visible');
        else btn.classList.remove('visible');
    });

    // Click scrolls to top using Lenis for the smooth effect
    btn.addEventListener('click', () => lenis.scrollTo(0, {duration: 1.5}));
}
addBackToTop();

/* --------------------------------------------------------------
   9️⃣ CURRENT YEAR IN FOOTER
-------------------------------------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();
