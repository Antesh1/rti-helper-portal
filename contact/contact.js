/**
 * Contact Page — Form Validation & Submission Handler
 */
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const successBanner = document.getElementById('contactSuccess');

  if (!form) return;

  const fields = {
    name: document.getElementById('contactName'),
    email: document.getElementById('contactEmail'),
    topic: document.getElementById('contactTopic'),
    message: document.getElementById('contactMessage')
  };

  function setError(input, hasError) {
    const group = input.closest('.form-group');
    if (group) {
      group.classList.toggle('has-error', hasError);
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  Object.values(fields).forEach((input) => {
    input.addEventListener('input', () => setError(input, false));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!fields.name.value.trim()) {
      setError(fields.name, true);
      isValid = false;
    }

    if (!validateEmail(fields.email.value.trim())) {
      setError(fields.email, true);
      isValid = false;
    }

    if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
      setError(fields.message, true);
      isValid = false;
    }

    if (!isValid) return;

    successBanner.classList.add('visible');
    form.reset();

    const lang = window.getPortalLang ? window.getPortalLang() : 'en';
    window.showToast(
      lang === 'hi'
        ? 'आपका संदेश सफलतापूर्वक प्राप्त हो गया!'
        : 'Your message has been submitted!'
    );
  });
})();
