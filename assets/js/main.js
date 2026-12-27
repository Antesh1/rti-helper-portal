/**
 * RTI Helper Portal — Shared Navigation, Language Toggle & UI Helpers
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'rti_portal_lang';

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menuToggleBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // Toast Helper
  let toastTimer = null;
  window.showToast = function (message) {
    let toast = document.getElementById('portalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portalToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  // Language Switcher (EN / HI)
  window.getPortalLang = function () {
    return localStorage.getItem(STORAGE_KEY) || 'en';
  };

  function applyLanguage(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Update elements with data-en / data-hi attributes
    document.querySelectorAll('[data-en][data-hi]').forEach((el) => {
      const text = lang === 'hi' ? el.getAttribute('data-hi') : el.getAttribute('data-en');
      if (text !== null) {
        el.textContent = text;
      }
    });

    // Update placeholders if provided
    document.querySelectorAll('[data-ph-en][data-ph-hi]').forEach((el) => {
      const ph = lang === 'hi' ? el.getAttribute('data-ph-hi') : el.getAttribute('data-ph-en');
      if (ph !== null) {
        el.setAttribute('placeholder', ph);
      }
    });

    // Notify page-specific scripts
    window.dispatchEvent(new CustomEvent('portalLangChange', { detail: { lang } }));
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // Initialize language on load
  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(window.getPortalLang());
  });
})();
