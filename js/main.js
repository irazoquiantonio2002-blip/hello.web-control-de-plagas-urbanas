(() => {
  'use strict';

  const WHATSAPP_NUMBER = '529817507197';

  /* ── Loader ─────────────────────────────────────── */
  const loader = document.getElementById('loader');
  const loaderFill = document.querySelector('.loader-bar-fill');
  if (loader) {
    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 22;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        if (loaderFill) loaderFill.style.width = '100%';
        setTimeout(() => loader.classList.add('loaded'), 250);
      } else if (loaderFill) {
        loaderFill.style.width = progress + '%';
      }
    }, 160);
    window.addEventListener('load', () => {
      progress = 100;
      clearInterval(tick);
      if (loaderFill) loaderFill.style.width = '100%';
      setTimeout(() => loader.classList.add('loaded'), 250);
    });
  }

  /* ── Navbar scroll state + mobile menu ─────────────── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const hamburger = document.getElementById('hamburger');
  const mobMenu = document.getElementById('mob-menu');
  if (hamburger && mobMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobMenu.classList.toggle('active');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    mobMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── Scroll reveal ──────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ── Marquee content ────────────────────────────────── */
  const marquee = document.getElementById('marquee');
  if (marquee) {
    const items = [
      'Roedores', 'Cucarachas', 'Mosquitos', 'Hormigas',
      'Moscas', 'Chinches', 'Avispas', 'Termitas',
      'Licencia COFEPRIS', 'Hogares y Empresas',
    ];
    const build = () =>
      items
        .map((label) => `<span class="marquee-item"><i class="fa-solid fa-bug-slash"></i>${label}</span>`)
        .join('');
    marquee.innerHTML = build() + build();
  }

  /* ── Stat counters ──────────────────────────────────── */
  const statEls = document.querySelectorAll('.stat-num[data-count]');
  if (statEls.length) {
    const animateCount = (el) => {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const statIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              statIo.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      statEls.forEach((el) => statIo.observe(el));
    } else {
      statEls.forEach(animateCount);
    }
  }

  /* ── Hero canvas particles ──────────────────────────── */
  const canvas = document.getElementById('hero-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let raf;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const hero = canvas.closest('#hero');
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    };

    const colors = ['rgba(240,180,41,', 'rgba(76,175,109,', 'rgba(247,246,240,'];

    const initParticles = () => {
      const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        c: colors[Math.floor(Math.random() * colors.length)],
        a: Math.random() * 0.5 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + p.a + ')';
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    if (!prefersReducedMotion) draw();
    else draw();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        initParticles();
      }, 200);
    });
  }

  /* ── Contact form → WhatsApp ───────────────────────── */
  const waForm = document.getElementById('wa-form');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const interest = document.getElementById('f-interest').value;
      const msg = document.getElementById('f-msg').value.trim();

      const lines = [
        'Hola, quiero solicitar un diagnóstico gratis de control de plagas.',
        name ? `Nombre: ${name}` : '',
        interest ? `Interés: ${interest}` : '',
        msg ? `Detalles: ${msg}` : '',
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /* ── Footer year ────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
