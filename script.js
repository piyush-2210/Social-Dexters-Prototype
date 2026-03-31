// ============================================================
//  Social Dexters — Main JavaScript
//  Animations, interactions, and UI behavior
// ============================================================

(function () {
  'use strict';

  // ── Custom Cursor ──────────────────────────────────────────
  const glowCursor = document.getElementById('glow-cursor');
  const cursorDot = document.getElementById('cursor-dot');
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  if (window.matchMedia('(hover: hover)').matches && glowCursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      glowCursor.style.left = cursorX + 'px';
      glowCursor.style.top = cursorY + 'px';
    });

    function animateDot() {
      dotX += (cursorX - dotX) * 0.15;
      dotY += (cursorY - dotY) * 0.15;
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
      requestAnimationFrame(animateDot);
    }
    animateDot();

    // Hover effects
    document.querySelectorAll('a, button, [role="tab"]').forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('hovered'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovered'));
    });
  }

  // ── Navbar Scroll Behavior ─────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Hamburger Menu ─────────────────────────────────────────
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      mobileMenu.setAttribute('aria-hidden', !isOpen);
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // ── Counter Animation ──────────────────────────────────────
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  // ── Intersection Observer — Scroll Reveals ─────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Trigger counters inside
        entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger').forEach(el => {
    revealObserver.observe(el);
  });

  // Counter observer (for elements not wrapped in reveal)
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  // ── Testimonials Carousel ──────────────────────────────────
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let currentTestimonial = 0;
  let testimonialTimer;

  function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
      card.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-selected', i === index);
    });
    currentTestimonial = index;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(testimonialTimer);
      showTestimonial(i);
      startTestimonialAuto();
    });
  });

  function startTestimonialAuto() {
    testimonialTimer = setInterval(() => {
      showTestimonial((currentTestimonial + 1) % testimonialCards.length);
    }, 5000);
  }

  if (testimonialCards.length > 0) {
    startTestimonialAuto();
  }

  // ── Parallax on Hero Orbs ──────────────────────────────────
  const orbs = document.querySelectorAll('.hero-orb');
  if (orbs.length) {
    window.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      orbs[0].style.transform = `translate(${dx * -20}px, ${dy * -20}px)`;
      if (orbs[1]) orbs[1].style.transform = `translate(${dx * 15}px, ${dy * 15}px)`;
    });
  }

  // ── Active Nav Link based on page ─────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === currentPage);
  });

  // ── Smooth section transitions ─────────────────────────────
  // Add reveal classes to sections dynamically
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const children = section.querySelectorAll(':scope > .container > *');
    children.forEach((child, i) => {
      if (!child.classList.contains('hero-content') && !child.classList.contains('reveal') && !child.classList.contains('reveal-stagger')) {
        child.classList.add('reveal');
        if (i > 0) child.classList.add(`reveal-delay-${Math.min(i, 4)}`);
        revealObserver.observe(child);
      }
    });
  });

  // ── Tilt effect on service cards ──────────────────────────
  document.querySelectorAll('.service-card, .impact-stat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = (y - cy) / cy * -6;
      const rotY = (x - cx) / cx * 6;
      card.style.transform = `translateY(-6px) perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── Page load animation ────────────────────────────────────
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

})();
