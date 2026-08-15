/* =========================================================
   PLAYHUB — main.js
   Preloader, nav, sliders, reveal, counters, lightbox, forms
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initScrollTop();
  initPreloader();
  initHeader();
  initActiveNav();
  initMobileMenu();
  initDashMenu();
  initHeroSlider();
  initReveal();
  initCounters();
  initTestimonials();
  initGallery();
  initFaq();
  initBackTop();
  initCart();
  initForms();
  initYear();
  initMarquee();
  initCountdown();
  initAuth();
  initDashboardLinks();
  initDashboardUser();
  initDashLogo();
  initCursor();
  initSparkles();
  initTilt();
  initMagnetic();
});

/* ---------- SCROLL TO TOP ON PAGE LOAD / REFRESH ---------- */
function initScrollTop() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
}

/* ---------- PRELOADER (only on first visit per session) ---------- */
function initPreloader() {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  if (sessionStorage.getItem('playhub-preloaded')) {
    pre.classList.add('done');
    return;
  }
  sessionStorage.setItem('playhub-preloaded', '1');
  window.addEventListener('load', () => {
    setTimeout(() => pre.classList.add('done'), 900);
    document.body.style.overflow = 'hidden';
  });
  const finish = () => {
    setTimeout(() => {
      pre.classList.add('done');
      document.body.style.overflow = '';
    }, 500);
  };
  const maxWait = setTimeout(finish, 3500);
  window.addEventListener('load', () => { clearTimeout(maxWait); finish(); });
}

/* ---------- STICKY HEADER ---------- */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll);
}

/* ---------- ACTIVE NAV (desktop + mobile) ---------- */
function initActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('#')[0];
    if (href === page) a.classList.add('active');
  });
}

/* ---------- MOBILE MENU ---------- */
function initMobileMenu() {
  const burger = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  if (!burger || !menu) return;
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
    const isOpen = menu.classList.contains('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    if (isOpen) menu.scrollTop = 0;
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.classList.contains('open')) return;
    burger.classList.remove('open');
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    burger.focus();
  });
}

/* ---------- DASHBOARD MOBILE MENU ---------- */
function initDashMenu() {
  const burger = document.querySelector('.dash-menu-btn');
  const sidebar = document.querySelector('.dash-sidebar');
  if (!burger || !sidebar) return;
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    sidebar.classList.toggle('open');
    const isOpen = sidebar.classList.contains('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    sidebar.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !sidebar.classList.contains('open')) return;
    burger.classList.remove('open');
    sidebar.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    burger.focus();
  });
}

/* ---------- HERO SLIDER ---------- */
function initHeroSlider() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = hero.querySelectorAll('.hero-slide');
  const dots = hero.querySelectorAll('.hero-dots button');
  let idx = 0;
  let timer;

  const go = (n) => {
    slides[idx].classList.remove('active');
    dots[idx] && dots[idx].classList.remove('active');
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('active');
    dots[idx] && dots[idx].classList.add('active');
  };

  const next = () => go(idx + 1);
  const prev = () => go(idx - 1);
  const start = () => { timer = setInterval(next, 6000); };
  const reset = () => { clearInterval(timer); start(); };

  hero.querySelector('.hero-arrow-next')?.addEventListener('click', () => { next(); reset(); });
  hero.querySelector('.hero-arrow-prev')?.addEventListener('click', () => { prev(); reset(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); reset(); }));

  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', start);
  start();
}

/* ---------- SCROLL REVEAL ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

/* ---------- COUNTERS ---------- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      const dur = 1800;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => io.observe(c));
}

/* ---------- TESTIMONIALS ---------- */
function initTestimonials() {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;
  const slides = track.querySelectorAll('.testimonial-slide');
  let idx = 0;
  const show = (n) => {
    slides[idx].classList.remove('active');
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('active');
  };
  const wrap = document.querySelector('.testimonial-slider');
  const btnPrev = wrap?.querySelector('.t-prev');
  const btnNext = wrap?.querySelector('.t-next');
  btnPrev?.addEventListener('click', () => show(idx - 1));
  btnNext?.addEventListener('click', () => show(idx + 1));
}

/* ---------- GALLERY LIGHTBOX ---------- */
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;
  const lb = document.querySelector('.lightbox');
  if (!lb) return;
  const img = lb.querySelector('img');
  const cap = lb.querySelector('.lightbox-cap');
  const close = lb.querySelector('.lightbox-close');
  items.forEach(item => item.addEventListener('click', () => {
    img.src = item.dataset.full || item.querySelector('img').src;
    cap.textContent = item.dataset.title || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }));
  const hide = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  close.addEventListener('click', hide);
  lb.addEventListener('click', (e) => { if (e.target === lb) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
}

/* ---------- FAQ ---------- */
function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;
  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!open) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ---------- BACK TO TOP ---------- */
function initBackTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  const onScroll = () => btn.classList.toggle('show', window.scrollY > 500);
  onScroll();
  window.addEventListener('scroll', onScroll);
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- CART ---------- */
function initCart() {
  let count = 0;
  const badge = document.querySelector('.cart-badge');
  const bump = () => {
    count++;
    if (badge) {
      badge.textContent = count;
      badge.classList.remove('pop');
      void badge.offsetWidth;
      badge.classList.add('pop');
    }
  };
  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => bump());
  });
}

/* ---------- FORMS ---------- */
function initForms() {
  document.querySelectorAll('.news-form, .news-form-footer').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = form.querySelector('input[type="email"], input');
      const label = form.querySelector('.btn');
      if (!inp.value.trim()) return;
      const prev = label.innerHTML;
      label.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
      inp.value = '';
      setTimeout(() => { label.innerHTML = prev; }, 2500);
    });
  });

  const cForm = document.getElementById('contactForm');
  if (cForm) {
    ['cName', 'cEmail', 'cMsg'].forEach(id => {
      const f = document.getElementById(id);
      if (!f) return;
      f.addEventListener('input', () => {
        f.style.borderColor = '';
        const err = document.getElementById(id + 'Error');
        if (err) { err.classList.remove('show'); err.innerHTML = ''; }
      });
    });
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName');
      const email = document.getElementById('cEmail');
      const msg = document.getElementById('cMsg');
      const setErr = (field, el, message) => {
        field.style.borderColor = message ? '#ff5a5f' : '';
        if (el) {
          el.innerHTML = message ? '<i class="fa-solid fa-circle-exclamation"></i> ' + message : '';
          el.classList.toggle('show', !!message);
        }
      };
      let valid = true;
      const nameVal = name.value.trim();
      if (!nameVal) { setErr(name, document.getElementById('cNameError'), 'Please enter your name.'); valid = false; }
      else if (!/^[A-Za-z\s]+$/.test(nameVal)) { setErr(name, document.getElementById('cNameError'), 'Name can only contain letters.'); valid = false; }
      else setErr(name, document.getElementById('cNameError'), '');
      const emailVal = email.value.trim();
      if (!emailVal) { setErr(email, document.getElementById('cEmailError'), 'Please enter your email address.'); valid = false; }
      else if (!/^[^\s@]+@gmail\.com$/i.test(emailVal)) { setErr(email, document.getElementById('cEmailError'), 'Email must end with @gmail.com.'); valid = false; }
      else setErr(email, document.getElementById('cEmailError'), '');
      const msgVal = msg.value.trim();
      if (!msgVal) { setErr(msg, document.getElementById('cMsgError'), 'Please enter your message.'); valid = false; }
      else setErr(msg, document.getElementById('cMsgError'), '');
      if (!valid) return;
      const btn = cForm.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      setTimeout(() => {
        window.location.href = '404.html';
      }, 1400);
    });
  }
}

/* ---------- YEAR ---------- */
function initYear() {
  document.querySelectorAll('.year-now').forEach(el => el.textContent = new Date().getFullYear());
}

/* ---------- AUTH FORMS (LOGIN / SIGNUP) ---------- */
function initAuth() {
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      const input = btn.closest('.password-wrap').querySelector('input');
      const isPw = input.type === 'password';
      input.type = isPw ? 'text' : 'password';
      btn.innerHTML = isPw ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
      btn.setAttribute('aria-pressed', String(isPw));
      btn.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
    });
  });

  const strength = document.getElementById('pwStrength');
  const strengthLabel = document.getElementById('pwStrengthLabel');
  const pw = document.getElementById('pwPassword');
  if (strength && pw) {
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    pw.addEventListener('input', () => {
      const v = pw.value;
      let score = 0;
      if (v.length >= 8) score++;
      if (v.length >= 12) score++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
      if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) score++;
      strength.querySelectorAll('span').forEach((s, i) => s.classList.toggle('on', i < score));
      if (strengthLabel) {
        strengthLabel.innerHTML = score === 0 ? 'Enter a password to check strength' : `Strength: <strong>${labels[score - 1]}</strong>`;
      }
    });
  }

  const form = document.getElementById('authForm');
  if (form) {
    const setErr = (field, el, message) => {
      field.style.borderColor = message ? '#ff5a5f' : '';
      if (el) {
        el.innerHTML = message ? '<i class="fa-solid fa-circle-exclamation"></i> ' + message : '';
        el.classList.toggle('show', !!message);
      }
    };
    ['authName', 'authEmail', 'authPassword', 'pwPassword', 'authConfirm'].forEach(id => {
      const f = document.getElementById(id);
      if (!f) return;
      f.addEventListener('input', () => {
        f.style.borderColor = '';
        const err = document.getElementById(id + 'Error');
        if (err) { err.classList.remove('show'); err.innerHTML = ''; }
      });
    });
    const terms = document.getElementById('authTerms');
    if (terms) {
      terms.addEventListener('change', () => {
        const err = document.getElementById('authTermsError');
        if (err) { err.classList.remove('show'); err.innerHTML = ''; }
      });
    }
    const roleSel = document.getElementById('authRole');
    if (roleSel) {
      roleSel.addEventListener('change', () => {
        const err = document.getElementById('authRoleError');
        if (err) { err.classList.remove('show'); err.innerHTML = ''; }
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmail');
      const pass = document.getElementById('authPassword');
      const name = document.getElementById('authName');
      const confirm = document.getElementById('authConfirm');
      const isSignup = !!confirm;
      let valid = true;

      if (isSignup) {
        const nameVal = name.value.trim();
        if (!nameVal) { setErr(name, document.getElementById('authNameError'), 'Please enter your full name.'); valid = false; }
        else if (!/^[A-Za-z\s]+$/.test(nameVal)) { setErr(name, document.getElementById('authNameError'), 'Full name can only contain letters.'); valid = false; }
        else setErr(name, document.getElementById('authNameError'), '');

        const emailVal = email.value.trim();
        if (!emailVal) { setErr(email, document.getElementById('authEmailError'), 'Please enter your email address.'); valid = false; }
        else if (!/^[^\s@]+@gmail\.com$/i.test(emailVal)) { setErr(email, document.getElementById('authEmailError'), 'Email must end with @gmail.com.'); valid = false; }
        else setErr(email, document.getElementById('authEmailError'), '');

        const pwVal = pw.value;
        if (!pwVal) { setErr(pw, document.getElementById('pwPasswordError'), 'Please enter a password.'); valid = false; }
        else if (pwVal.length < 6) { setErr(pw, document.getElementById('pwPasswordError'), 'Password must be at least 6 characters long.'); valid = false; }
        else setErr(pw, document.getElementById('pwPasswordError'), '');

        const confirmVal = confirm.value;
        if (!confirmVal) { setErr(confirm, document.getElementById('authConfirmError'), 'Please confirm your password.'); valid = false; }
        else if (confirmVal !== pwVal) { setErr(confirm, document.getElementById('authConfirmError'), 'Passwords do not match.'); valid = false; }
        else setErr(confirm, document.getElementById('authConfirmError'), '');

        const termsErr = document.getElementById('authTermsError');
        if (!terms.checked) {
          if (termsErr) { termsErr.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Please accept the Terms &amp; Conditions.'; termsErr.classList.add('show'); }
          valid = false;
        } else if (termsErr) { termsErr.classList.remove('show'); termsErr.innerHTML = ''; }

        const roleEl = document.getElementById('authRole');
        const roleErr = document.getElementById('authRoleError');
        if (!roleEl || !roleEl.value) {
          if (roleErr) { roleErr.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Please choose a role first.'; roleErr.classList.add('show'); }
          valid = false;
        } else if (roleErr) { roleErr.classList.remove('show'); roleErr.innerHTML = ''; }
      } else {
        const emailVal = email.value.trim();
        if (!emailVal) { setErr(email, document.getElementById('authEmailError'), 'Please enter your email address.'); valid = false; }
        else if (!/^[^\s@]+@gmail\.com$/i.test(emailVal)) { setErr(email, document.getElementById('authEmailError'), 'Email must end with @gmail.com.'); valid = false; }
        else setErr(email, document.getElementById('authEmailError'), '');

        if (!pass.value) { setErr(pass, document.getElementById('authPasswordError'), 'Please enter your password.'); valid = false; }
        else setErr(pass, document.getElementById('authPasswordError'), '');
      }

      if (!valid) return;
      const role = document.getElementById('authRole');
      if (isSignup) {
        window.location.href = '404.html';
        return;
      }
      const emailLocal = email.value.trim().split('@')[0];
      const displayName = emailLocal.replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      localStorage.setItem('playhubUser', JSON.stringify({ name: displayName, email: email.value.trim(), role: role.value }));
      window.location.href = role.value === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    });
  }
}

/* ---------- DASHBOARD LINK REDIRECT (all buttons -> 404) ---------- */
function initDashboardLinks() {
  const shell = document.querySelector('.dash-shell');
  if (!shell) return;
  shell.querySelectorAll('a[href]').forEach(a => {
    if (a.closest('.dash-nav')) return;
    if (a.classList.contains('dash-logo')) return;
    if (a.classList.contains('side-logout')) return;
    if (a.closest('.dash-mobile-header')) return;
    a.setAttribute('href', '404.html');
  });
}

/* ---------- DASHBOARD LOGO -> ROLE BASED PAGE ---------- */
function initDashLogo() {
  document.querySelectorAll('.dash-logo').forEach(logo => {
    const saved = localStorage.getItem('playhubUser');
    let role = '';
    if (saved) {
      try { role = (JSON.parse(saved).role || '').toLowerCase(); } catch (e) {}
    }
    if (role === 'admin') logo.setAttribute('href', 'admin-dashboard.html');
    else if (role === 'user') logo.setAttribute('href', 'user-dashboard.html');
  });
}

/* ---------- DASHBOARD USER GREETING ---------- */
function initDashboardUser() {
  const saved = localStorage.getItem('playhubUser');
  if (!saved) return;
  let user = null;
  try { user = JSON.parse(saved); } catch (e) { return; }
  if (!user) return;
  if (user.name) {
    document.querySelectorAll('.dash-welcome h2 span').forEach(span => {
      span.textContent = user.name + '!';
    });
    const nameEl = document.getElementById('sideName');
    if (nameEl) nameEl.textContent = user.name;
  }
  if (user.email) {
    const emailEl = document.getElementById('sideEmail');
    if (emailEl) emailEl.textContent = user.email;
  }
}

/* ---------- MARQUEE CLONE ---------- */
function initMarquee() {
  const track = document.querySelector('.marquee-track');
  if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone;
  }
}

/* ---------- CUSTOM CURSOR (dot + trailing ring) ---------- */
function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.classList.add('cursor-on');

  const HOVER = 'a, button, .btn, .product-card, .category-card, .feature-card, .team-card, .service-card, .blog-card, .value-card, .contact-card, .mv-card, .gallery-item, .hamburger, .back-top, .logo, .footer a';
  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;
  let shown = false;

  const place = () => {
    const dw = dot.offsetWidth / 2, dh = dot.offsetHeight / 2;
    const rw = ring.offsetWidth / 2, rh = ring.offsetHeight / 2;
    dot.style.transform = `translate3d(${mx - dw}px, ${my - dh}px, 0)`;
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate3d(${rx - rw}px, ${ry - rh}px, 0)`;
    requestAnimationFrame(place);
  };
  requestAnimationFrame(place);

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (!shown) {
      shown = true;
      dot.classList.add('show');
      ring.classList.add('show');
    }
  });
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(HOVER)) ring.classList.add('hovering');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(HOVER)) ring.classList.remove('hovering');
  });
  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup', () => ring.classList.remove('clicking'));
  document.addEventListener('mouseleave', () => {
    shown = false;
    dot.classList.remove('show');
    ring.classList.remove('show');
  });
}

/* ---------- SPARKLE TRAIL ---------- */
function initSparkles() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'cursor-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const colors = ['#ff5a5f', '#ffc93c', '#16c79a', '#8b5cf6'];
  const parts = [];
  let w = 0, h = 0;
  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  let last = 0;
  window.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - last < 24) return;
    last = now;
    parts.push({
      x: e.clientX + (Math.random() - .5) * 12,
      y: e.clientY + (Math.random() - .5) * 12,
      vx: (Math.random() - .5) * 1.4,
      vy: (Math.random() - .5) * 1.4 - .3,
      life: 1,
      decay: .02 + Math.random() * .03,
      size: 2 + Math.random() * 3.5,
      color: colors[(Math.random() * colors.length) | 0]
    });
    if (parts.length > 70) parts.splice(0, parts.length - 70);
  });

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- 3D TILT ON CARDS ---------- */
function initTilt() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cards = document.querySelectorAll('.product-card, .category-card, .feature-card, .team-card, .service-card, .blog-card, .value-card, .contact-card, .mv-card, .gallery-item');
  if (!cards.length) return;
  let raf = null;
  cards.forEach(card => {
    card.classList.add('tiltable');
    card.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty('--rx', (-py * 8).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (px * 8).toFixed(2) + 'deg');
        raf = null;
      });
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- MAGNETIC BUTTONS ---------- */
function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.btn, .nav-auth').forEach(el => {
    el.classList.add('magnetic');
    const pull = .28;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * pull;
      const y = (e.clientY - (r.top + r.height / 2)) * pull;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    const reset = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', reset);
  });
}

/* ---------- PROMO COUNTDOWN ---------- */
function initCountdown() {
  const el = document.querySelector('[data-countdown]');
  if (!el) return;
  const target = new Date(el.dataset.countdown).getTime();
  const dEl = el.querySelector('[data-days]');
  const hEl = el.querySelector('[data-hours]');
  const mEl = el.querySelector('[data-mins]');
  const sEl = el.querySelector('[data-secs]');
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    dEl.textContent = pad(Math.floor(diff / 86400000));
    hEl.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
    sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
  };
  tick();
  setInterval(tick, 1000);
}
