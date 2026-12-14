export function initPricing() {
  const buttons = Array.from(document.querySelectorAll('[data-billing]'));
  const prices = Array.from(document.querySelectorAll('.plan-price[data-price-monthly]'));
  if (!buttons.length || !prices.length) return;

  let current = 'monthly';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyBilling(mode) {
    if (mode === current) return;
    current = mode;

    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-billing') === mode ? 'true' : 'false');
    });

    prices.forEach((el) => {
      const nextText =
        mode === 'yearly' ? el.getAttribute('data-price-yearly') : el.getAttribute('data-price-monthly');
      if (reduced) {
        el.textContent = nextText;
        return;
      }
      el.classList.add('is-swapping');
      window.setTimeout(() => {
        el.textContent = nextText;
        el.classList.remove('is-swapping');
      }, 110);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyBilling(btn.getAttribute('data-billing') || 'monthly');
    });
  });
}
