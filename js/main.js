/* ============================================
   MARKER — main.js
   Navigation, animations, forms, motion effects
   Motion-Driven Design System
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initBurger();
  initScrollAnimations();
  initSmoothScroll();
  initForms();
  initHeaderScroll();
  initHeroParticles();
  initParallaxOrbs();
});

/* --- Mobile menu --- */
function initBurger() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav.querySelectorAll('a:not(.btn)').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* --- Scroll animations (IntersectionObserver) --- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* --- Smooth scroll for anchor links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    });
  });
}

/* --- Telegram Bot config --- */
const TG_TOKEN = '8621150817:AAE9ay5kTbX8HKMZ8x3zj6Dyj992G_iGZ3k';
const TG_CHAT_ID = '329770357';

async function sendToTelegram(formData, pageName) {
  let lines = [`📩 <b>Новая заявка</b> — ${pageName}`, ''];
  for (const [key, value] of formData.entries()) {
    if (!value) continue;
    const label = {
      name: '👤 Имя', phone: '📱 Телефон', email: '📧 Email',
      company: '🏢 Компания', message: '💬 Сообщение',
      brand: '🏢 Бренд', sku: '📦 SKU', 
      product: '👕 Категория товаров', 
      marketplace: '🛒 Площадки',
      volume: '📦 Объем (заказов/мес)'
    }[key] || key;
    lines.push(`${label}: ${value}`);
  }
  lines.push('', `🕐 ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`);

  const text = lines.join('\n');
  const url = `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`;

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TG_CHAT_ID, text, parse_mode: 'HTML' })
  });
  return resp.ok;
}

/* --- Form handling --- */
function initForms() {
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"], .btn-primary');
      const originalText = btn ? btn.textContent : '';

      if (btn) {
        btn.textContent = 'Отправляем...';
        btn.disabled = true;
        btn.style.opacity = '0.7';
      }

      const formData = new FormData(form);
      const pageName = document.title.split('—')[0].trim() || 'Сайт';

      try {
        const ok = await sendToTelegram(formData, pageName);
        if (!ok) throw new Error('Telegram API error');

        const successEl = form.parentElement.querySelector('.form-success');
        if (successEl) {
          form.style.display = 'none';
          successEl.classList.add('visible');
        } else {
          if (btn) {
            btn.textContent = 'Заявка отправлена!';
            btn.style.background = 'linear-gradient(135deg, #a3a6ff, #ac8aff)';
            btn.style.borderColor = 'transparent';
            btn.style.opacity = '1';
          }
          setTimeout(() => {
            form.reset();
            if (btn) {
              btn.textContent = originalText;
              btn.disabled = false;
              btn.style.background = '';
              btn.style.borderColor = '';
            }
          }, 3000);
        }
      } catch (err) {
        console.error('Ошибка отправки:', err);
        if (btn) {
          btn.textContent = 'Ошибка, попробуйте ещё раз';
          btn.style.opacity = '1';
          btn.disabled = false;
        }
      }
    });
  });
}

/* --- Header scroll effect --- */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* --- Hero floating particles --- */
function initHeroParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const colors = ['#a3a6ff', '#ac8aff', '#7c7fff', '#c4b5fd', '#818cf8'];
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;

    container.appendChild(particle);
  }
}

/* --- Parallax orbs on scroll --- */
function initParallaxOrbs() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrollY < heroHeight) {
      const progress = scrollY / heroHeight;
      hero.style.setProperty('--parallax-y', `${progress * 40}px`);

      const beforeEl = hero.querySelector('::before');
      hero.style.backgroundPositionY = `${scrollY * 0.3}px`;
    }
  }, { passive: true });
}

/* --- Counter animation (for stats section) --- */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = Math.ceil(easedProgress * target);

      counter.textContent = current.toLocaleString('ru-RU') + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  });
}

// Start counters when stats section is visible
const statsSection = document.querySelector('#stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

/* --- Magnetic hover effect for cards --- */
document.querySelectorAll('.card, .stat-card, .review-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
