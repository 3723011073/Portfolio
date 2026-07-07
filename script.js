// ============================================
// Footer year
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Reduced motion check
// ============================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

// ============================================
// Custom cursor
// ============================================
if (!prefersReducedMotion && !isTouch) {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll('a, button, .project-card, .pill');
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
  });
}

// ============================================
// Ambient spotlight follows cursor in hero
// ============================================
if (!prefersReducedMotion) {
  const root = document.documentElement;
  window.addEventListener('mousemove', (e) => {
    const xPct = (e.clientX / window.innerWidth) * 100;
    const yPct = (e.clientY / window.innerHeight) * 100;
    root.style.setProperty('--mx', `${xPct}%`);
    root.style.setProperty('--my', `${yPct}%`);
  });
}

// ============================================
// Scroll reveal via IntersectionObserver
// ============================================
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// ============================================
// Nav active link on scroll
// ============================================
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      current = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

// ============================================
// Copy email to clipboard
// ============================================
const emailBtn = document.getElementById('emailCopy');
if (emailBtn) {
  emailBtn.addEventListener('click', async () => {
    const email = emailBtn.dataset.email;
    const valueEl = emailBtn.querySelector('.contact-link-value');
    const original = valueEl.textContent;
    try {
      await navigator.clipboard.writeText(email);
      valueEl.textContent = 'Copied to clipboard ✓';
    } catch (err) {
      valueEl.textContent = email;
    }
    setTimeout(() => { valueEl.textContent = original; }, 1800);
  });
}

// ============================================
// Mobile nav toggle (simple show/hide)
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinksList = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinksList.style.display === 'flex';
    navLinksList.style.display = isOpen ? 'none' : 'flex';
    navLinksList.style.cssText += `
      position: fixed; top: 64px; left: 0; right: 0;
      flex-direction: column; background: rgba(10,14,18,0.98);
      padding: 24px; gap: 20px; border-bottom: 1px solid #1e2830;
      display: ${isOpen ? 'none' : 'flex'};
    `;
  });

  navLinksList.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 780) navLinksList.style.display = 'none';
    });
  });
}
