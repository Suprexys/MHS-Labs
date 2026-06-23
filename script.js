// Nav scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Cursor glow
const glow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    glow.style.opacity = '1';
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
  window.addEventListener('pointerleave', () => { glow.style.opacity = '0'; });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.fade-up, .reveal-text');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => observer.observe(el));

// Hero mockup subtle parallax on mouse move
const heroMockup = document.querySelector('.hero-mockup');
const heroSection = document.querySelector('.hero');
if (heroMockup && heroSection && window.matchMedia('(pointer: fine)').matches) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroMockup.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  heroSection.addEventListener('mouseleave', () => {
    heroMockup.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// Smooth anchor scroll offset handled natively by html { scroll-behavior: smooth }
