export function initPreloader(onFinish) {
  const root = document.documentElement;
  const overlay = document.getElementById('boot-preloader');
  const pctEl = document.getElementById('boot-pct');
  const barEl = document.getElementById('boot-bar');
  const statusEl = document.getElementById('boot-status');
  const gridCells = Array.from(document.querySelectorAll('[data-grid-cell]'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealGridCells() {
    root.classList.remove('is-boot-pending');
    if (reduced) return;
    gridCells.forEach((cell) => {
      const idx = Number(cell.getAttribute('data-grid-cell') || '0');
      cell.style.transitionDelay = `${idx * 65}ms`;
    });
    window.setTimeout(() => {
      gridCells.forEach((cell) => {
        cell.style.transitionDelay = '';
      });
    }, 600);
  }

  if (reduced || root.classList.contains('js-boot-skip') || !overlay) {
    revealGridCells();
    if (typeof onFinish === 'function') onFinish(true);
    return;
  }

  let finished = false;
  let rafId = 0;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (pctEl) pctEl.textContent = '100%';
    if (barEl) barEl.style.transform = 'scaleX(1)';
    if (statusEl) statusEl.textContent = 'READY';

    overlay.classList.add('is-done');
    revealGridCells();
    if (typeof onFinish === 'function') onFinish(false);
    window.setTimeout(() => {
      overlay.remove();
    }, 380);
  };

  const duration = 1020;
  const start = performance.now();

  const step = (now) => {
    if (finished) return;
    const raw = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - raw, 3);
    const pct = Math.min(99, Math.round(eased * 100));

    if (pctEl) pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
    if (barEl) barEl.style.transform = `scaleX(${eased.toFixed(4)})`;
    if (statusEl) {
      statusEl.textContent = pct < 45 ? 'SYNCING GRID' : pct < 85 ? 'MOUNTING CORE' : 'READY';
    }

    if (raw < 1) {
      rafId = requestAnimationFrame(step);
    }
  };

  rafId = requestAnimationFrame(step);

  const minWait = new Promise((res) => window.setTimeout(res, duration));
  const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const maxWait = new Promise((res) => window.setTimeout(res, 1600));

  Promise.race([Promise.all([minWait, fontsReady]), maxWait]).then(finish);
  window.setTimeout(finish, 2800);
}
