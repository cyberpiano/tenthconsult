// ─── TENTH CONSULT — PREMIUM SCRIPT ───────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADER ───────────────────────────── */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 600);
    });
    // Safety fallback
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }

  /* ── CURSOR GLOW ──────────────────────── */
  const glow = document.querySelector('.cursor-glow');
  if (glow) {
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  }

  /* ── PARTICLE CANVAS ──────────────────── */
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const ORANGE = '246,123,34';
    const WHITE  = '255,255,255';

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random() * canvas.width;
        this.y  = Math.random() * canvas.height;
        this.vx = (Math.random() - .5) * .4;
        this.vy = (Math.random() - .5) * .4;
        this.r  = Math.random() * 1.5 + .5;
        this.alpha = Math.random() * .4 + .1;
        this.color = Math.random() > .7 ? ORANGE : WHITE;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
        ctx.fill();
      }
    }

    const count = Math.min(120, Math.floor(window.innerWidth / 12));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    // draw connecting lines
    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx*dx + dy*dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${ORANGE},${.08 * (1 - d/120)})`;
            ctx.lineWidth = .5;
            ctx.stroke();
          }
        }
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      requestAnimationFrame(animateParticles);
    };
    animateParticles();
  }

  /* ── STICKY HEADER ────────────────────── */
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ── MOBILE NAV ───────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SCROLL REVEAL ────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  /* ── COUNTER ANIMATION ────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        const dur    = 1800;
        const start  = performance.now();
        const update = (now) => {
          const progress = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.floor(ease * target);
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target;
        };
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ── HERO TEXT ANIMATION ──────────────── */
  const heroWords = document.querySelectorAll('.hero-title .word');
  heroWords.forEach((w, i) => {
    w.style.opacity   = '0';
    w.style.transform = 'translateY(40px)';
    w.style.transition = `opacity .7s ease ${i * .12}s, transform .7s cubic-bezier(.16,1,.3,1) ${i * .12}s`;
    setTimeout(() => {
      w.style.opacity   = '1';
      w.style.transform = 'translateY(0)';
    }, 300 + i * 120);
  });

  /* ── MARQUEE DUPLICATE ────────────────── */
  const track = document.querySelector('.marquee-track');
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }

  /* ── TILT EFFECT ON CARDS ─────────────── */
  document.querySelectorAll('.service-card, .vm-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - .5;
      const y = (e.clientY - rect.top)  / rect.height - .5;
      card.style.transform = `translateY(-10px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform .15s linear';
    });
  });

  /* ── TYPING EFFECT (hero badge) ───────── */
  const typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    const words = ['Growth', 'Success', 'Leadership', 'Excellence'];
    let wi = 0, ci = 0, deleting = false;
    const type = () => {
      const word = words[wi];
      typingEl.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);
      if (!deleting && ci === word.length)  { setTimeout(() => deleting = true, 1500); }
      if (deleting && ci === 0)             { deleting = false; wi = (wi + 1) % words.length; }
      setTimeout(type, deleting ? 60 : 100);
    };
    type();
  }

  /* ── SMOOTH SCROLL ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── ACTIVE NAV LINK ──────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });
});
