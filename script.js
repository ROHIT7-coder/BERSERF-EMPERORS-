/* =========================================
   TSB CLAN — SCRIPT.JS
   Particles · Scroll Animations · Cursor
   ========================================= */

// ─── CURSOR GLOW ────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

// ─── NAVBAR SCROLL EFFECT ────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ─── SCROLL REVEAL ANIMATIONS ────────────────
const animEls = document.querySelectorAll('[data-anim]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

animEls.forEach(el => revealObserver.observe(el));

// ─── PARTICLES CANVAS ────────────────────────
const canvas  = document.getElementById('particles');
const ctx     = canvas.getContext('2d');

let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(true); }

  reset(init = false) {
    this.x    = Math.random() * W;
    this.y    = init ? Math.random() * H : H + 10;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedY = -(Math.random() * 0.4 + 0.1);
    this.speedX = (Math.random() - 0.5) * 0.15;
    this.life   = 1;
    this.decay  = Math.random() * 0.002 + 0.001;
    this.hue    = Math.random() < 0.6 ? 357 : 20; // red or orange
    this.sat    = Math.floor(Math.random() * 30 + 70);
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.decay;
    if (this.life <= 0 || this.y < -10) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, ${this.sat}%, 65%, ${this.life * 0.6})`;
    ctx.fill();
  }
}

// Init particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

function animate() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();

// ─── SMOOTH SCROLL FOR NAV LINKS ─────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── TILT EFFECT ON STAT / FEATURE CARDS ─────
function addTilt(selector) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotX   = -dy * 6;
      const rotY   =  dx * 6;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
addTilt('.stat-card');
addTilt('.feature-card');
addTilt('.video-card');

// ─── GLITCH TEXT EFFECT ON LOGO ──────────────
const logoText = document.querySelector('.logo-text');
let glitchInterval;

function startGlitch(el) {
  const original = el.textContent;
  const chars    = 'X@#!|$%&*<>?';
  let count = 0;

  glitchInterval = setInterval(() => {
    el.textContent = original
      .split('')
      .map((c, i) => (Math.random() < 0.3 && count < 8)
        ? chars[Math.floor(Math.random() * chars.length)]
        : c
      ).join('');
    count++;
    if (count > 8) {
      clearInterval(glitchInterval);
      el.textContent = original;
    }
  }, 50);
}

if (logoText) {
  logoText.addEventListener('mouseenter', () => startGlitch(logoText));
}

// ─── RANK BADGE COUNTER ANIMATION ────────────
function animateCounter(el, target, duration = 1200) {
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = '#' + Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = '#' + target;
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.count);
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ─── HERO TITLE LETTER REVEAL ─────────────────
document.addEventListener('DOMContentLoaded', () => {
  const line1 = document.querySelector('.line-1');
  const line2 = document.querySelector('.line-2');

  function wrapLetters(el) {
    if (!el) return;
    const text = el.innerHTML;
    // Only wrap text nodes, not inner tags
    el.innerHTML = el.innerHTML
      .replace(/([^<>]+)(?=[<>]|$)/g, (match) => {
        if (!match.trim()) return match;
        return [...match].map((c, i) =>
          c === ' ' ? ' '
            : `<span style="display:inline-block; animation: fadeUp 0.5s ${0.05 * i + 0.3}s both">${c}</span>`
        ).join('');
      });
  }

  // Simple staggered reveal for hero lines
  setTimeout(() => {
    if (line1) line1.style.textShadow = '0 0 40px rgba(232,50,60,0.6)';
  }, 600);
});

console.log('%c[ BERSERF EMPERORS ]', 'color: #e8323c; font-size: 18px; font-family: monospace; font-weight: bold;');
console.log('%c#9 Asia · #61 Europe · discord.gg/eXv5AAgwc', 'color: #7a8090; font-size: 12px;');