/* ==========================================================================
   Sujan Kurumbang — Portfolio Scripts (Vanilla JS, no dependencies)
   --------------------------------------------------------------------------
   Modules
   1.  Config & helpers
   2.  Theme (dark / light) with persistence
   3.  Mobile navigation (hamburger)
   4.  Header state, scroll progress, back-to-top
   5.  Active navigation link (scroll spy)
   6.  Scroll-reveal animations
   7.  Typing effect for hero roles
   8.  Image fallbacks (profile + project screenshots)
   9.  Decorative QR code preview
   10. Portfolio filtering
   11. Service card spotlight
   12. FAQ accordion
   13. Contact form validation + WhatsApp / email hand-off
   14. Copy email, toast, footer year
   ========================================================================== */
(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     1. CONFIG & HELPERS
     ---------------------------------------------------------------------- */
  const CONFIG = {
    whatsappNumber: '9779842510526',          // international format, no "+"
    email: 'sujankurumbang2@gmail.com',
    roles: [
      'Web Developer',
      'Python Developer',
      'FastAPI Backend Builder',
      'Technology Enthusiast',
    ],
    themeKey: 'sk-theme',
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Safe localStorage wrapper — storage can throw in private mode. */
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } },
  };

  /** Run fn at most once per animation frame (for scroll handlers). */
  function rafThrottle(fn) {
    let ticking = false;
    return function (...args) {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { fn.apply(this, args); ticking = false; });
    };
  }

  /* ----------------------------------------------------------------------
     2. THEME
     ---------------------------------------------------------------------- */
  function initTheme() {
    const root = document.documentElement;
    const btn = $('#themeToggle');
    const metaTheme = $('meta[name="theme-color"]');
    if (!btn) return;

    const apply = (theme) => {
      root.setAttribute('data-theme', theme);
      const next = theme === 'dark' ? 'light' : 'dark';
      btn.setAttribute('aria-label', `Switch to ${next} mode`);
      if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0a1628' : '#f6f8fb');
    };

    apply(root.getAttribute('data-theme') || 'dark');

    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      storage.set(CONFIG.themeKey, next);
    });

    // Follow OS changes only if the user hasn't chosen explicitly
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener?.('change', (e) => {
      if (!storage.get(CONFIG.themeKey)) apply(e.matches ? 'light' : 'dark');
    });
  }

  /* ----------------------------------------------------------------------
     3. MOBILE NAVIGATION
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    const burger = $('#hamburger');
    const menu = $('#navMenu');
    const header = $('#header');
    if (!burger || !menu) return;

    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      header.classList.toggle('menu-active', open);
      document.body.classList.toggle('menu-open', open);
    };

    burger.addEventListener('click', () => {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    // Close when a link is chosen, on Escape, or when resizing to desktop
    $$('.nav__link', menu).forEach((link) => link.addEventListener('click', () => setOpen(false)));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        burger.focus();
      }
    });

    window.matchMedia('(min-width: 921px)').addEventListener?.('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ----------------------------------------------------------------------
     4. HEADER STATE, SCROLL PROGRESS, BACK-TO-TOP
     ---------------------------------------------------------------------- */
  function initScrollUI() {
    const header = $('#header');
    const progress = $('#scrollProgress');
    const toTop = $('#toTop');

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle('is-scrolled', y > 20);
      toTop?.classList.toggle('is-visible', y > 600);
      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
    update();
  }

  /* ----------------------------------------------------------------------
     5. ACTIVE NAVIGATION (scroll spy)
     ---------------------------------------------------------------------- */
  function initScrollSpy() {
    const links = $$('.nav__link');
    const map = new Map();
    links.forEach((link) => {
      const section = $(link.getAttribute('href'));
      if (section) map.set(section, link);
    });
    if (!map.size || !('IntersectionObserver' in window)) return;

    // Sections without their own nav link highlight the nearest related one
    const aliases = { philosophy: '#portfolio' };
    $$('main > section[id]').forEach((s) => {
      if (!map.has(s) && aliases[s.id]) map.set(s, $(`.nav__link[href="${aliases[s.id]}"]`));
    });

    const setActive = (link) => {
      links.forEach((l) => {
        const on = l === link;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    };

    // A thin band across the upper-middle of the viewport decides the active section
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(map.get(entry.target));
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    map.forEach((_, section) => observer.observe(section));
  }

  /* ----------------------------------------------------------------------
     6. SCROLL-REVEAL
     ---------------------------------------------------------------------- */
  function initReveal() {
    const items = $$('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------------------
     7. TYPING EFFECT
     ---------------------------------------------------------------------- */
  function initTyping() {
    const el = $('#typedRole');
    if (!el || prefersReducedMotion) return;

    const roles = CONFIG.roles;
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    const tick = () => {
      const word = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      el.textContent = word.slice(0, charIndex);

      let delay = deleting ? 45 : 85;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 2000; }
      else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 2200);
  }

  /* ----------------------------------------------------------------------
     8. IMAGE FALLBACKS
     If an image is missing, hide it so the designed fallback shows instead.
     ---------------------------------------------------------------------- */
  function initImageFallbacks() {
    $$('#profileImg, .project__shot').forEach((img) => {
      const markMissing = () => img.classList.add('is-missing');
      // The error may have fired before this script ran
      if (img.complete && img.naturalWidth === 0) markMissing();
      img.addEventListener('error', markMissing, { once: true });
    });
  }

  /* ----------------------------------------------------------------------
     9. DECORATIVE QR PREVIEW
     Builds a QR-like pattern (with the three finder squares) for the
     QR Code Generator card's illustration. Deterministic, so it never flickers.
     ---------------------------------------------------------------------- */
  function initQrMock() {
    const box = $('#qrMock');
    if (!box) return;
    const size = 21;
    let seed = 7;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

    const inFinder = (r, c) => {
      const corners = [[0, 0], [0, size - 7], [size - 7, 0]];
      for (const [fr, fc] of corners) {
        if (r >= fr && r < fr + 7 && c >= fc && c < fc + 7) {
          const lr = r - fr, lc = c - fc;
          const ring = lr === 0 || lr === 6 || lc === 0 || lc === 6;
          const core = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
          return ring || core ? 1 : 0;
        }
        // Quiet separator around each finder
        if (r >= fr - 1 && r <= fr + 7 && c >= fc - 1 && c <= fc + 7) return 0;
      }
      return -1;
    };

    const frag = document.createDocumentFragment();
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const cell = document.createElement('i');
        const f = inFinder(r, c);
        const on = f === -1 ? rand() > 0.52 : f === 1;
        if (!on) cell.className = 'off';
        frag.appendChild(cell);
      }
    }
    box.appendChild(frag);
  }

  /* ----------------------------------------------------------------------
     10. PORTFOLIO FILTERING
     ---------------------------------------------------------------------- */
  function initFilters() {
    const buttons = $$('.filter');
    const projects = $$('.project');
    const empty = $('#projectsEmpty');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });

        let shown = 0;
        projects.forEach((p) => {
          const cats = (p.dataset.category || '').split(/\s+/);
          const match = filter === 'all' || cats.includes(filter);
          p.classList.toggle('is-hidden', !match);
          if (match) { shown++; p.classList.add('is-visible'); }
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  }

  /* ----------------------------------------------------------------------
     11. SERVICE CARD SPOTLIGHT (pointer-following glow)
     ---------------------------------------------------------------------- */
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    $$('.service:not(.service--cta)').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ----------------------------------------------------------------------
     11b. PHOTO GALLERY LIGHTBOX
     Uses the native <dialog> element: Esc closes it and focus is trapped
     inside automatically. Arrow keys and swipe navigate between photos.
     ---------------------------------------------------------------------- */
  function initGallery() {
    const dialog = $('#lightbox');
    const buttons = $$('.gallery__btn');
    if (!dialog || !buttons.length || typeof dialog.showModal !== 'function') return;

    const img = $('#lightboxImg');
    const cap = $('#lightboxCap');
    const count = $('#lightboxCount');
    const photos = buttons.map((btn) => {
      const thumb = $('img', btn);
      return { src: thumb.getAttribute('src'), alt: thumb.alt, caption: $('.gallery__cap', btn).textContent };
    });
    let current = 0;
    let opener = null;

    const show = (index) => {
      current = (index + photos.length) % photos.length;
      const p = photos[current];
      img.classList.add('is-loading');
      img.onload = () => img.classList.remove('is-loading');
      img.src = p.src;
      img.alt = p.alt;
      cap.textContent = p.caption;
      count.textContent = `${current + 1} / ${photos.length}`;
      // Preload neighbours for instant navigation
      [current + 1, current - 1].forEach((i) => {
        new Image().src = photos[(i + photos.length) % photos.length].src;
      });
    };

    const open = (index, trigger) => {
      opener = trigger;
      show(index);
      dialog.showModal();
      document.body.classList.add('menu-open'); // locks page scroll
    };

    dialog.addEventListener('close', () => {
      document.body.classList.remove('menu-open');
      opener?.focus();
    });

    buttons.forEach((btn, i) => btn.addEventListener('click', () => open(i, btn)));

    dialog.addEventListener('click', (e) => {
      const action = e.target.closest('[data-lb]')?.dataset.lb;
      if (action === 'close') dialog.close();
      else if (action === 'prev') show(current - 1);
      else if (action === 'next') show(current + 1);
      // Clicking the dark area around the photo closes the viewer
      else if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    });

    // Touch swipe
    let startX = null;
    dialog.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ----------------------------------------------------------------------
     12. FAQ ACCORDION (one open at a time, keyboard accessible)
     ---------------------------------------------------------------------- */
  function initFaq() {
    const items = $$('.faq__item');
    const toggle = (item, open) => {
      item.classList.toggle('is-open', open);
      $('.faq__q', item).setAttribute('aria-expanded', String(open));
    };

    items.forEach((item) => {
      const btn = $('.faq__q', item);
      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => { if (other !== item) toggle(other, false); });
        toggle(item, willOpen);
      });
    });

    // Arrow-key navigation between questions
    const buttons = items.map((i) => $('.faq__q', i));
    buttons.forEach((btn, idx) => {
      btn.addEventListener('keydown', (e) => {
        let target = null;
        if (e.key === 'ArrowDown') target = buttons[(idx + 1) % buttons.length];
        if (e.key === 'ArrowUp') target = buttons[(idx - 1 + buttons.length) % buttons.length];
        if (e.key === 'Home') target = buttons[0];
        if (e.key === 'End') target = buttons[buttons.length - 1];
        if (target) { e.preventDefault(); target.focus(); }
      });
    });

    if (items[0]) toggle(items[0], true); // open the first answer by default
  }

  /* ----------------------------------------------------------------------
     13. CONTACT FORM
     Validates input, then opens WhatsApp or the user's email client with a
     pre-filled message. No backend required (works on GitHub Pages/Netlify).
     ---------------------------------------------------------------------- */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    const status = $('#formStatus');
    const message = $('#message');
    const counter = $('#messageCount');
    let channel = 'whatsapp';

    /** Validation rules: return an error string, or '' when valid. */
    const rules = {
      name(v) {
        if (!v) return 'Please enter your name.';
        if (v.length < 2) return 'Name should be at least 2 characters.';
        if (!/^[\p{L}\p{M}\s.'-]+$/u.test(v)) return 'Name can only contain letters, spaces, . \' and -';
        return '';
      },
      email(v) {
        if (!v) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email (e.g. you@example.com).';
        return '';
      },
      subject(v) { return v ? '' : 'Please choose a topic.'; },
      message(v) {
        if (!v) return 'Please write a short message.';
        if (v.length < 20) return `Please add a little more detail (${20 - v.length} more characters).`;
        return '';
      },
    };

    const validateField = (field) => {
      const value = field.value.trim();
      const error = rules[field.name] ? rules[field.name](value) : '';
      const wrapper = field.closest('.field');
      const errorEl = $(`#${field.id}-error`);
      wrapper.classList.toggle('is-invalid', !!error);
      wrapper.classList.toggle('is-valid', !error);
      field.setAttribute('aria-invalid', String(!!error));
      if (errorEl) errorEl.textContent = error;
      return !error;
    };

    const fields = $$('input, select, textarea', form);

    // Validate on blur; once a field has been flagged, re-check as the user types
    fields.forEach((field) => {
      field.addEventListener('blur', () => { if (field.value.trim()) validateField(field); });
      field.addEventListener('input', () => {
        if (field.closest('.field').classList.contains('is-invalid')) validateField(field);
      });
    });

    // Character counter
    const updateCount = () => {
      if (counter) counter.textContent = `${message.value.length} / ${message.maxLength}`;
    };
    message.addEventListener('input', updateCount);
    updateCount();

    // Remember which submit button was used
    $$('button[type="submit"]', form).forEach((btn) => {
      btn.addEventListener('click', () => { channel = btn.dataset.channel; });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Fallback for Enter-key submits that don't set the channel via click
      if (e.submitter?.dataset.channel) channel = e.submitter.dataset.channel;

      const results = fields.map(validateField);
      const firstInvalid = fields[results.indexOf(false)];

      if (firstInvalid) {
        status.textContent = 'Please fix the highlighted fields.';
        status.classList.add('is-error');
        firstInvalid.focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const text =
        `Hello Sujan,\n\n${data.message.trim()}\n\n` +
        `— ${data.name.trim()}\n${data.email.trim()}`;

      let url;
      if (channel === 'email') {
        url = `mailto:${CONFIG.email}` +
          `?subject=${encodeURIComponent(`[Portfolio] ${data.subject}`)}` +
          `&body=${encodeURIComponent(text)}`;
        window.location.href = url;
      } else {
        url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`*${data.subject}*\n\n${text}`)}`;
        window.open(url, '_blank', 'noopener');
      }

      status.classList.remove('is-error');
      status.textContent = channel === 'email'
        ? 'Opening your email app with the message ready to send…'
        : 'Opening WhatsApp with your message ready to send…';
      showToast('Almost there — just press send!');

      form.reset();
      updateCount();
      $$('.field', form).forEach((f) => f.classList.remove('is-valid', 'is-invalid'));
    });
  }

  /* ----------------------------------------------------------------------
     14. COPY EMAIL, TOAST, YEAR
     ---------------------------------------------------------------------- */
  let toastTimer;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function initCopyEmail() {
    const btn = $('#copyEmail');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard');
      } catch (e) {
        // Clipboard API unavailable (e.g. insecure context) — fall back to a prompt-free selection
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand && document.execCommand('copy');
        ta.remove();
        showToast(ok ? 'Email address copied to clipboard' : email);
      }
    });
  }

  function initYear() {
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------------------
     INIT
     ---------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initScrollUI();
    initScrollSpy();
    initReveal();
    initTyping();
    initImageFallbacks();
    initQrMock();
    initFilters();
    initSpotlight();
    initGallery();
    initFaq();
    initContactForm();
    initCopyEmail();
    initYear();
  });
})();
