/* ═══════════════════════════════════════════════════════════
   OAKLINE — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ─── HELPERS ───────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // ─── STICKY NAV SHADOW ─────────────────────────────────
  function initStickyHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ─── MOBILE MENU ───────────────────────────────────────
  function initMobileMenu() {
    const hamburger = $('#hamburger');
    const menu = $('#mobileMenu');
    const overlay = $('#mobileOverlay');
    if (!hamburger || !menu) return;

    function openMenu() {
      hamburger.classList.add('open');
      menu.classList.add('open');
      overlay.classList.add('show');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      hamburger.classList.remove('open');
      menu.classList.remove('open');
      overlay.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      const isOpen = menu.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // Close on nav link click
    $$('.mobile-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ─── SCROLL ANIMATIONS ─────────────────────────────────
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      $$('[data-animate]').forEach(el => el.classList.add('animated'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    $$('[data-animate]').forEach(el => observer.observe(el));
  }

  // ─── FORM VALIDATION ───────────────────────────────────
  function validateForm(form) {
    let valid = true;

    // Clear previous errors
    $$('.form-error', form).forEach(el => el.textContent = '');
    $$('.form-input', form).forEach(el => el.classList.remove('error'));

    // Required fields
    $$('[required]', form).forEach(input => {
      const value = input.value.trim();
      const errorEl = input.parentElement.querySelector('.form-error');

      if (!value) {
        if (errorEl) errorEl.textContent = 'This field is required.';
        input.classList.add('error');
        valid = false;
      } else if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
          input.classList.add('error');
          valid = false;
        }
      }
    });

    return valid;
  }

  function initForms() {
    const forms = $$('form');
    forms.forEach(form => {
      const successEl = form.parentElement.querySelector('.form-success') || form.querySelector('.form-success');
      const submitBtn = $('[type="submit"]', form);

      form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateForm(form)) {
          // Focus first error
          const firstError = $('.form-input.error', form);
          if (firstError) firstError.focus();
          return;
        }

        // Simulate submission
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending…';
        }

        setTimeout(() => {
          form.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }
          if (successEl) {
            successEl.removeAttribute('hidden');
            successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            setTimeout(() => successEl.setAttribute('hidden', ''), 6000);
          }
        }, 1200);
      });

      // Clear error on input
      $$('.form-input', form).forEach(input => {
        input.addEventListener('input', () => {
          input.classList.remove('error');
          const errorEl = input.parentElement.querySelector('.form-error');
          if (errorEl) errorEl.textContent = '';
        });
      });
    });
  }

  // ─── ACTIVE NAV LINK ───────────────────────────────────
  function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === currentPage || (currentPage === '' && href === 'index.html'));
    });
  }

  // ─── FOOTER YEAR ───────────────────────────────────────
  function initFooterYear() {
    const yearEls = $$('#footerYear');
    yearEls.forEach(el => el.textContent = new Date().getFullYear());
  }

  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = $(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const navHeight = document.querySelector('.site-header')?.offsetHeight || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ─── INIT ───────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileMenu();
    initScrollAnimations();
    initForms();
    initActiveNav();
    initFooterYear();
    initSmoothScroll();
  });

})();
