import { CONFIG, track } from '../config.js';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

let activeDialog = null;
let lastTrigger = null;

function getFocusable(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

function handleKeydown(e) {
  if (!activeDialog) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeDialog();
    return;
  }
  if (e.key === 'Tab') {
    const items = getFocusable(activeDialog);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

export function openDialog(kind, triggerEl) {
  if (kind === 'signup' && CONFIG.APP_URL.value) {
    window.location.assign(CONFIG.APP_URL.value);
    return;
  }
  if (kind === 'demo' && CONFIG.DEMO_URL.value) {
    window.location.assign(CONFIG.DEMO_URL.value);
    return;
  }

  const dialog = document.getElementById(`dialog-${kind}`);
  if (!dialog) return;

  lastTrigger = triggerEl || document.activeElement;
  activeDialog = dialog;
  dialog.hidden = false;
  document.body.style.overflow = 'hidden';
  window.__vektorLenis?.stop();

  const items = getFocusable(dialog);
  const firstInput = dialog.querySelector('input, textarea') || items[0];
  if (firstInput) firstInput.focus();

  document.addEventListener('keydown', handleKeydown);
}

export function closeDialog() {
  if (!activeDialog) return;
  activeDialog.hidden = true;
  document.body.style.overflow = '';
  window.__vektorLenis?.start();
  document.removeEventListener('keydown', handleKeydown);
  const restoreTo = lastTrigger;
  activeDialog = null;
  lastTrigger = null;
  if (restoreTo && typeof restoreTo.focus === 'function') {
    restoreTo.focus({ preventScroll: true });
  }
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

export function initDialogs() {
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-dialog]');
    if (opener) {
      const kind = opener.getAttribute('data-open-dialog');
      const loc = opener.getAttribute('data-cta-loc') || 'unknown';
      if (loc.startsWith('pricing_')) {
        track('pricing_cta_click', { loc });
      } else {
        track('cta_click', { loc, kind });
      }
      openDialog(kind, opener);
      return;
    }

    if (e.target.closest('[data-close-dialog]')) {
      closeDialog();
      return;
    }

    if (activeDialog && e.target === activeDialog) {
      closeDialog();
    }
  });

  const signupForm = document.getElementById('signup-form');
  const signupSuccess = document.getElementById('signup-success');
  const signupErr = document.getElementById('signup-error');

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('signup-email');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!isValidEmail(email)) {
        if (signupErr) {
          signupErr.textContent = 'Enter a valid work email address.';
          signupErr.hidden = false;
        }
        emailInput?.focus();
        return;
      }
      if (signupErr) signupErr.hidden = true;
      track('signup_submit', { emailDomain: email.split('@')[1] || '' });
      signupForm.hidden = true;
      const confirmed = document.getElementById('signup-confirmed-email');
      if (confirmed) confirmed.textContent = email;
      if (signupSuccess) signupSuccess.hidden = false;
    });
  }

  const demoForm = document.getElementById('demo-form');
  const demoSuccess = document.getElementById('demo-success');
  const demoErr = document.getElementById('demo-error');

  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('demo-name')?.value.trim() || '';
      const email = document.getElementById('demo-email')?.value.trim() || '';
      const company = document.getElementById('demo-company')?.value.trim() || '';

      if (!name || !isValidEmail(email) || !company) {
        if (demoErr) {
          demoErr.textContent = 'Please enter your name, a valid work email, and company name.';
          demoErr.hidden = false;
        }
        return;
      }
      if (demoErr) demoErr.hidden = true;
      track('demo_submit', { company });
      demoForm.hidden = true;
      const confirmed = document.getElementById('demo-confirmed-name');
      if (confirmed) confirmed.textContent = name;
      if (demoSuccess) demoSuccess.hidden = false;
    });
  }
}
