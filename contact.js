// Contact Form JavaScript
(function () {
  'use strict';

  // ── Service Chip Selection ─────────────────────────────────
  const chips = document.querySelectorAll('.chip');
  const serviceInput = document.getElementById('contact-service');
  const selectedServices = new Set();

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const val = chip.getAttribute('data-val');
      if (chip.classList.toggle('active')) {
        selectedServices.add(val);
      } else {
        selectedServices.delete(val);
      }
      if (serviceInput) {
        serviceInput.value = Array.from(selectedServices).join(', ');
      }
    });
  });

  // ── Form Validation & Submission ──────────────────────────
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form) return;

  function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) field.closest('.form-group')?.classList.add('error');
    if (error) {
      error.textContent = message;
      error.classList.add('visible');
    }
  }

  function clearErrors() {
    document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
    document.querySelectorAll('.form-error').forEach(e => {
      e.textContent = '';
      e.classList.remove('visible');
    });
  }

  function validateForm() {
    clearErrors();
    let valid = true;

    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const message = document.getElementById('contact-message')?.value.trim();

    if (!name || name.length < 2) {
      showError('contact-name', 'name-error', 'Please enter your name (min 2 characters).');
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('contact-email', 'email-error', 'Please enter a valid email address.');
      valid = false;
    }
    if (!message || message.length < 20) {
      showError('contact-message', 'message-error', 'Please tell us more about your project (min 20 characters).');
      valid = false;
    }

    return valid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate submission (replace with actual endpoint)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Show success
    form.style.display = 'none';
    if (formSuccess) {
      formSuccess.classList.add('visible');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // ── Real-time validation feedback ─────────────────────────
  ['contact-name', 'contact-email', 'contact-message'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => {
      clearErrors();
      // Subtle validation per field
    });
  });

})();
