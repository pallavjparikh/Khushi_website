/* ============================
   DR. KHUSHI PARIKH — SCRIPT
   Premium Physiotherapy Site
   ============================ */

(function () {
  'use strict';

  // ========== CUSTOM CURSOR ==========
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    if (follower) {
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor interactions
  const interactiveEls = document.querySelectorAll('a, button, .service-card, .tilt-card, input, select, textarea');
  interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor) { cursor.style.width = '16px'; cursor.style.height = '16px'; }
      if (follower) { follower.style.width = '50px'; follower.style.height = '50px'; follower.style.borderColor = 'var(--teal-light)'; }
    });
    el.addEventListener('mouseleave', () => {
      if (cursor) { cursor.style.width = '10px'; cursor.style.height = '10px'; }
      if (follower) { follower.style.width = '36px'; follower.style.height = '36px'; follower.style.borderColor = 'var(--teal)'; }
    });
  });

  // ========== PARTICLE SYSTEM ==========
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 60;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.4 + 0.05,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
      };
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

    function drawParticles(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(10, 124, 110, ${p.alpha * pulse})`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(10, 124, 110, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }
    requestAnimationFrame(drawParticles);
  }

  // ========== NAVBAR SCROLL ==========
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
    updateActiveNav();
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ========== MOBILE HAMBURGER ==========
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
      if (navbar) {
        navbar.classList.toggle('menu-open', navLinksContainer.classList.contains('open'));
      }
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = navLinksContainer.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
      spans[1].style.opacity = navLinksContainer.classList.contains('open') ? '0' : '1';
      spans[2].style.transform = navLinksContainer.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });

    // Close on link click
    navLinksContainer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        if (navbar) {
          navbar.classList.remove('menu-open');
        }
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
      });
    });
  }

  // ========== SCROLL REVEAL ==========
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-step');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.children].filter(c =>
          c.classList.contains('reveal-up') ||
          c.classList.contains('reveal-left') ||
          c.classList.contains('reveal-right') ||
          c.classList.contains('reveal-step')
        );
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========== TYPEWRITER EFFECT ==========
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Your Recovery, My Mission',
    'Evidence-Based Physiotherapy',
    'Sports & Musculoskeletal Care',
    'Compassionate Expert Care',
    'Healing Motion, Restoring Life',
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 90;

  function typeWriter() {
    if (!typewriterEl) return;
    const current = phrases[phraseIndex];
    const displayed = isDeleting
      ? current.substring(0, charIndex - 1)
      : current.substring(0, charIndex + 1);

    typewriterEl.textContent = displayed;

    if (!isDeleting && displayed === current) {
      setTimeout(typeWriter, 2200);
      isDeleting = true;
      return;
    } else if (isDeleting && displayed === '') {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingDelay = 90;
      setTimeout(typeWriter, 400);
      return;
    }

    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    typingDelay = isDeleting ? 40 : 90;
    setTimeout(typeWriter, typingDelay);
  }
  setTimeout(typeWriter, 1000);

  // ========== COUNTER ANIMATION ==========
  const statNums = document.querySelectorAll('.stat-num[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current);
          if (current >= target) clearInterval(interval);
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  // ========== 3D TILT EFFECT ==========
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });

  // ========== SMOOTH SCROLL WITH OFFSET ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth',
        });
      }
    });
  });

  // ========== CONTACT FORM ==========
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Simple validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        const emptyFields = [];
        if (!name) emptyFields.push('name');
        if (!email) emptyFields.push('email');
        if (!message) emptyFields.push('message');
        emptyFields.forEach(field => {
          const el = document.getElementById(field);
          if (el) {
            el.style.borderColor = '#ef4444';
            setTimeout(() => { el.style.borderColor = ''; }, 2000);
          }
        });
        return;
      }

      // Animate button
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending...';
      }

      // Simulate async submission
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (formSuccess) {
        formSuccess.classList.add('show');
      }
    });

    // Clear error on input
    form.querySelectorAll('input, textarea').forEach(el => {
      el.addEventListener('input', () => {
        el.style.borderColor = '';
      });
    });
  }

  // ========== PARALLAX HERO ==========
  const heroText = document.getElementById('hero-text');
  const heroImageWrap = document.getElementById('hero-image-wrap');

  // Ensure hero text is visible on initial load
  if (heroText) {
    heroText.style.opacity = '1';
    heroText.style.transform = 'translateY(0)';
  }

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const limit = window.innerHeight;
    if (scrolled < limit && scrolled > 0) {
      const factor = scrolled / limit;
      if (heroText) {
        heroText.style.transform = `translateY(${factor * 40}px)`;
        heroText.style.opacity = Math.max(0, 1 - factor * 0.8);
      }
      if (heroImageWrap) {
        heroImageWrap.style.transform = `translateY(${factor * 20}px)`;
      }
    } else if (scrolled === 0) {
      if (heroText) { heroText.style.opacity = '1'; heroText.style.transform = 'translateY(0)'; }
      if (heroImageWrap) { heroImageWrap.style.transform = 'translateY(0)'; }
    }
  }, { passive: true });

  // ========== SERVICE CARD STAGGER ==========
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const cards = [...document.querySelectorAll('.service-card')];
        const idx = cards.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 80);
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s';
    serviceObserver.observe(card);
  });

  // ========== FLOATING BADGES MOUSE PARALLAX ==========
  const float1 = document.getElementById('hero-float-1');
  const float2 = document.getElementById('hero-float-2');

  document.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
    if (float1) float1.style.transform = `translateY(${-8 + yRatio * 6}px) translateX(${xRatio * 4}px)`;
    if (float2) float2.style.transform = `translateY(${-8 - yRatio * 6}px) translateX(${-xRatio * 4}px)`;
  });

  // ========== NAVBAR ACTIVE SECTION HIGHLIGHT ==========
  updateActiveNav();

  // ========== PAGE LOAD ANIMATION ==========
  window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 50);
  });

  console.log('%c Dr. Khushi Parikh — drkhushi.com ', 'background: #0a7c6e; color: white; font-size: 14px; padding: 8px 16px; border-radius: 6px;');
  console.log('%c Your Recovery, My Mission ', 'color: #0a7c6e; font-style: italic; font-size: 12px;');
})();
