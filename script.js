/* ══════════════════════════════════════════════
   MHS LABS · script.js
══════════════════════════════════════════════ */

// ── Progress bar ─────────────────────────────
const pb = document.getElementById('progress-bar');
if (pb) {
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pb.style.transform = `scaleX(${window.scrollY / max})`;
  }, { passive: true });
}

// ── Custom cursor ─────────────────────────────
const cur     = document.getElementById('cur');
const curRing = document.getElementById('curRing');

if (cur && curRing && window.matchMedia('(pointer: fine)').matches) {
  let mx = -100, my = -100, rx = -100, ry = -100;
  let visible = false;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (!visible) {
      visible = true;
      cur.style.opacity     = '1';
      curRing.style.opacity = '1';
    }
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  // ring lags with lerp
  (function lerpRing() {
    rx += (mx - rx) * .1;
    ry += (my - ry) * .1;
    curRing.style.left = rx + 'px';
    curRing.style.top  = ry + 'px';
    requestAnimationFrame(lerpRing);
  })();

  const hoverEls = document.querySelectorAll('a, button, .teaser, .lab-card, .think-step');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => curRing.classList.add('big'));
    el.addEventListener('mouseleave', () => curRing.classList.remove('big'));
  });

  document.addEventListener('mouseleave', () => {
    cur.style.opacity = curRing.style.opacity = '0';
    visible = false;
  });
  document.addEventListener('mouseenter', () => {
    cur.style.opacity = curRing.style.opacity = '1';
    visible = true;
  });
}

// ── Nav: dark ↔ light ─────────────────────────
const nav = document.getElementById('nav');
const heroEl = document.querySelector('.hero');

function syncNav() {
  const scrolled   = window.scrollY > 20;
  const pastHero   = heroEl ? window.scrollY > heroEl.offsetHeight * .7 : false;

  nav.classList.toggle('scrolled', scrolled);

  // Keep logo white while over dark hero, switch to colored on light sections
  const logoImg = nav.querySelector('.nav-logo img');
  if (logoImg) {
    logoImg.style.filter  = pastHero ? 'none' : 'brightness(0) invert(1)';
    logoImg.style.opacity = pastHero ? '1'    : '.9';
  }
  nav.querySelectorAll('.nav-toggle span').forEach(s => {
    s.style.background = pastHero ? 'var(--ink)' : '#fff';
  });
}
window.addEventListener('scroll', syncNav, { passive: true });
syncNav();

// ── Scroll reveal ─────────────────────────────
const fuEls = document.querySelectorAll('.fu');
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
fuEls.forEach(el => revObs.observe(el));

// ── Statement cascade ─────────────────────────
// Each <span> inside #stmt lights up progressively on scroll
const stmt = document.getElementById('stmt');
if (stmt) {
  const spans = stmt.querySelectorAll('span');
  // start with all dim
  spans.forEach(s => s.classList.remove('lit'));

  const stmtObs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    spans.forEach((s, i) => {
      setTimeout(() => s.classList.add('lit'), i * 250);
    });
    stmtObs.unobserve(stmt);
  }, { threshold: 0.35 });
  stmtObs.observe(stmt);
}

// ── Hero title — line-by-line stagger ─────────
// Each line in .hero-title is a block span; we animate them in
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.querySelectorAll('span').forEach((line, i) => {
    line.style.display    = 'block';
    line.style.overflow   = 'hidden';
    // inner wrapper for clip
    const inner = document.createElement('span');
    inner.style.cssText   = `display:block; animation: hli .9s cubic-bezier(.16,1,.3,1) ${.15 + i * .1}s both`;
    inner.innerHTML       = line.innerHTML;
    // copy gradient class
    inner.className       = line.className;
    line.innerHTML        = '';
    line.className        = '';
    line.appendChild(inner);
  });

  const kf = document.createElement('style');
  kf.textContent = `@keyframes hli { from{transform:translateY(105%);opacity:0} to{transform:none;opacity:1} }`;
  document.head.appendChild(kf);
}

// ── Product visual depth on hover ─────────────
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.product-block').forEach(block => {
    const vis = block.querySelector('.pv');
    if (!vis) return;
    block.addEventListener('mousemove', e => {
      const r  = vis.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width  - .5;
      const cy = (e.clientY - r.top)  / r.height - .5;
      vis.style.transition = 'transform .08s ease';
      vis.style.transform  = `perspective(900px) rotateY(${cx * 6}deg) rotateX(${-cy * 5}deg) translateY(-8px)`;
    });
    block.addEventListener('mouseleave', () => {
      vis.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
      vis.style.transform  = '';
    });
  });
}

// ── Mobile nav ────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
let mobileOpen  = false;

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    mobileOpen = !mobileOpen;
    if (mobileOpen) {
      navLinks.style.cssText = `
        display:flex; flex-direction:column; position:fixed;
        top:0; left:0; right:0; bottom:0; z-index:400;
        background:rgba(10,10,10,.97); align-items:center; justify-content:center;
        gap:32px; font-size:26px; font-weight:700;
      `;
      navToggle.children[0].style.transform = 'rotate(45deg) translate(4px,6px)';
      navToggle.children[1].style.opacity   = '0';
      navToggle.children[2].style.transform = 'rotate(-45deg) translate(4px,-6px)';
    } else {
      navLinks.style.cssText = '';
      navToggle.children[0].style.transform = '';
      navToggle.children[1].style.opacity   = '';
      navToggle.children[2].style.transform = '';
    }
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileOpen = false;
      navLinks.style.cssText = '';
      navToggle.children[0].style.transform = '';
      navToggle.children[1].style.opacity   = '';
      navToggle.children[2].style.transform = '';
    });
  });
}
