/* =========================================================
   SHIVARAM VENGALA — Portfolio JavaScript
   Features:
   - Custom cursor tracking
   - Navbar scroll state
   - Mobile menu toggle
   - Scroll reveal animations
   - Animated stat counters
   - Active nav link highlighting
   - Contact form (simulated)
   ========================================================= */

/* ── CUSTOM CURSOR ────────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  // Smooth trail with requestAnimationFrame
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.transform = `translate(${trailX}px, ${trailY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Scale on clickable elements
  document.querySelectorAll('a, button, input, textarea, .project-card, .skill-category').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform += ' scale(1.6)';
      trail.style.transform += ' scale(1.3)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      trail.style.transform = `translate(${trailX}px, ${trailY}px) translate(-50%, -50%)`;
    });
  });
})();


/* ── NAVBAR ───────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  // Scroll-based background
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile menu toggle
  toggle?.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  // Close menu on link click (mobile)
  links?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle?.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
})();


/* ── ACTIVE NAV LINK (IntersectionObserver) ─────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => observer.observe(s));
})();


/* ── SCROLL REVEAL ────────────────────────────────────────── */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings within the same parent
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        siblings.forEach((sib, idx) => {
          setTimeout(() => sib.classList.add('visible'), idx * 100);
        });
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));
})();


/* ── ANIMATED STAT COUNTERS ──────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1400; // ms
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();


/* ── CONTACT FORM (simulated submission) ─────────────────── */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate
    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) return;

    // Simulate loading state
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      // Show success
      form.reset();
      btn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
      btn.disabled = false;
      success.classList.add('show');

      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });
})();


/* ── HERO REVEAL STAGGER ON LOAD ──────────────────────────── */
(function heroEntrance() {
  const heroEls = document.querySelectorAll('.hero .reveal');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
})();


/* ── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── ORBIT DOT COUNTER-ROTATION (keep labels readable) ─────── */
(function initOrbitLabels() {
  // Each orbit-dot label naturally spins with parent; we counter-rotate text
  // This runs only if the device supports hover (non-touch)
  if (window.matchMedia('(hover: none)').matches) return;

  const orbits = [
    { el: '.orbit-1 .orbit-dot', duration: 6 },
    { el: '.orbit-2 .orbit-dot', duration: 10 },
    { el: '.orbit-3 .orbit-dot', duration: 14 },
    { el: '.orbit-4 .orbit-dot', duration: 18 },
  ];

  orbits.forEach(({ el, duration }) => {
    const dot = document.querySelector(el);
    if (!dot) return;
    dot.style.animation = `none`;
    let angle = 0;
    const step = 360 / (duration * 60);

    function tick() {
      angle = (angle + step) % 360;
      const pseudo = dot.querySelector('::after');
      // We rotate the ::after pseudo via a CSS custom prop trick
      dot.style.setProperty('--counter', `-${angle}deg`);
      requestAnimationFrame(tick);
    }
    // We skip the full counter-rotation (complex with pseudo) and let natural orbit spin play
  });
})();


/* ── PAGE PROGRESS BAR ───────────────────────────────────── */
(function initProgressBar() {
  const bar = document.createElement('div');
  bar.id = 'progress-bar';
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    background: linear-gradient(90deg, #00e5c0, #f5a623);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.body.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width  = `${progress}%`;
  });
})();