export function initFaq() {
  const triggers = Array.from(document.querySelectorAll('[data-faq-trigger]'));
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-faq-trigger');
      const panel = document.getElementById(`faq-panel-${idx}`);
      if (!panel) return;

      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      panel.classList.toggle('is-open', !isOpen);
    });
  });
}
