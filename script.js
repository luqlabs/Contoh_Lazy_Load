/* ========================================
   SCRIPT.JS — Toko Kopi Meraya
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR: Scroll Effect =====
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');

  const handleScroll = () => {
    const hero = document.getElementById('home');
    // Ubah background navbar saat bagian bawah area hero (animasi) scroll ke luar layar
    const scrollThreshold = hero ? (hero.offsetHeight - 80) : 50;

    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ===== HAMBURGER MENU =====
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    }
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });

  // ===== MENU TABS =====
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuPanels = document.querySelectorAll('.menu-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      menuPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.querySelector(`.menu-panel[data-panel="${targetTab}"]`).classList.add('active');
    });
  });

  // ===== REVIEWS CAROUSEL =====
  const reviewCards = document.querySelectorAll('.review-card');
  const dots = document.querySelectorAll('.dot');
  let currentReview = 0;
  let autoplayInterval;

  const showReview = (index) => {
    reviewCards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    reviewCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentReview = index;
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showReview(i);
      resetAutoplay();
    });
  });

  const startAutoplay = () => {
    autoplayInterval = setInterval(() => {
      const nextIndex = (currentReview + 1) % reviewCards.length;
      showReview(nextIndex);
    }, 4000);
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  startAutoplay();

  // ===== SCROLL REVEAL ANIMATION =====
  const revealElements = document.querySelectorAll(
    '.menu-card, .about-img-wrap, .about-content, .beans-content, .beans-img-wrap, .contact-info, .contact-item, .stat'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));

  // ===== SMOOTH COUNTER ANIMATION =====
  const statNums = document.querySelectorAll('.stat-num, .badge-num, .rating-big');

  const animateCounter = (el) => {
    const target = parseFloat(el.textContent.replace('+', ''));
    const hasPlus = el.textContent.includes('+');
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current = Math.min(current + step, target);
      if (target % 1 !== 0) {
        el.textContent = current.toFixed(1) + (hasPlus && current >= target ? '+' : '');
      } else {
        el.textContent = Math.floor(current) + (hasPlus && current >= target ? '+' : '');
      }
      if (current < target) requestAnimationFrame(update);
    };

    update();
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  // ===== COFFEE CANVAS SCROLL ANIMATION =====
  (function initCoffeeCanvas() {
    const TOTAL_FRAMES  = 210;
    const FOLDER        = 'Coffe animation/';
    const PREFIX        = 'ezgif-frame-';
    const EXT           = '.jpg';

    const canvas   = document.getElementById('coffeeCanvas');
    const loader   = document.getElementById('canvasLoader');
    const bar      = document.getElementById('loaderBar');
    const pct      = document.getElementById('loaderPct');
    const scrollHint = document.getElementById('scrollHint');

    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // --- Resize canvas to always fill hero ---
    function resizeCanvas() {
      canvas.width  = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
      if (images[currentFrame] && images[currentFrame].complete) {
        drawFrame(currentFrame);
      }
    }

    // --- Cover-fit draw ---
    function drawFrame(index) {
      const img = images[index];
      if (!img || !img.complete || !img.naturalWidth) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const ox = (cw - sw) / 2;
      const oy = (ch - sh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, ox, oy, sw, sh);
    }

    // --- Preload all frames ---
    const images = new Array(TOTAL_FRAMES);
    let loaded = 0;
    let currentFrame = 0;
    let rafId = null;
    let targetFrame = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i + 1).padStart(3, '0');
      img.src = FOLDER + PREFIX + num + EXT;

      img.onload = () => {
        loaded++;
        const progress = Math.round((loaded / TOTAL_FRAMES) * 100);
        bar.style.width  = progress + '%';
        pct.textContent  = progress + '%';

        // Show first frame as soon as it loads
        if (i === 0) {
          resizeCanvas();
          drawFrame(0);
        }

        // All frames ready — hide loader
        if (loaded === TOTAL_FRAMES) {
          loader.classList.add('hidden');
          startRender();
        }
      };

      img.onerror = () => {
        loaded++; // count errors too so we don't hang
        if (loaded === TOTAL_FRAMES) {
          loader.classList.add('hidden');
          startRender();
        }
      };

      images[i] = img;
    }

    // --- Smooth render loop (lerps currentFrame toward targetFrame) ---
    function startRender() {
      const heroContent = document.getElementById('heroContent');
      
      function updateVisuals(progress) {
        if (heroContent) {
          let fadeProgress = 0;
          if (progress > 0.75) {
            fadeProgress = (progress - 0.75) / 0.25;
          }
          heroContent.style.opacity = fadeProgress;
          heroContent.style.transform = `translateY(${(1 - fadeProgress) * 40}px)`;
          heroContent.style.pointerEvents = fadeProgress > 0.8 ? 'auto' : 'none';
        }
        if (scrollHint) {
          if (progress > 0.05) {
            scrollHint.classList.add('hidden');
          } else {
            scrollHint.classList.remove('hidden');
          }
        }
      }

      function loop() {
        // Ease toward target
        const diff = targetFrame - currentFrame;
        // Threshold dan multiplier diturunkan untuk animasi super mulus
        if (Math.abs(diff) > 0.01) {
          currentFrame += diff * 0.025;
          drawFrame(Math.round(currentFrame));
          
          // Sinkronkan text dan elemen visual lainnya dengan frame yang tertampil
          const currentProgress = currentFrame / (TOTAL_FRAMES - 1 || 1);
          updateVisuals(currentProgress);
        }
        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);
    }

    // --- Map scroll to frame index ---
    function onScroll() {
      const hero = document.getElementById('home');
      if (!hero) return;

      const heroTop = hero.offsetTop;
      const heroH   = hero.offsetHeight;
      const viewportH = window.innerHeight;
      
      // Jarak scroll yang digunakan untuk animasi (tinggi hero dikurangi 1 viewport)
      const scrollableDistance = Math.max(heroH - viewportH, 1);
      
      // Posisi scroll relatif terhadap elemen hero
      const scrollY = window.scrollY - heroTop;
      const progress = Math.min(Math.max(scrollY / scrollableDistance, 0), 1);

      // Memberikan buffer 25% di akhir scroll area untuk membaca teks
      // (animasi frame dan efek text muncul selesai pada progress scroll 75%)
      let animProgress = progress / 0.75;
      if (animProgress > 1) animProgress = 1;

      // Map animProgress to frame index
      targetFrame = animProgress * (TOTAL_FRAMES - 1);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    resizeCanvas();
    onScroll(); // Set text state awal
  })();

  // ===== MENU CARD HOVER RIPPLE =====
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(45, 90, 61, 0.05);
        width: 0; height: 0;
        top: ${y}px; left: ${x}px;
        transform: translate(-50%, -50%);
        animation: ripple 0.6s ease-out forwards;
        pointer-events: none;
        z-index: 0;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ===== MAP EMBED FIX =====
  // Replace with better embed coordinates
  const mapEmbed = document.getElementById('mapEmbed');
  if (mapEmbed) {
    const iframe = mapEmbed.querySelector('iframe');
    if (iframe) {
      iframe.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.616000000001!2d112.73836700000001!3d-7.2614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb9c5bdac167%3A0x1e5d9d2b3e5e9b7d!2sToko+Kopi+Meraya!5e0!3m2!1sid!2sid!4v1711607234000!5m2!1sid!2sid';
    }
  }

  // ===== ADD RIPPLE KEYFRAME =====
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        width: 400px;
        height: 400px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // ===== INITIAL SCROLL CHECK =====
  handleScroll();
});
