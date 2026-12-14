import { INTEGRATIONS } from '../content/features.js';

export function initOrbit() {
  const stage = document.querySelector('[data-orbit-stage]');
  const nodes = Array.from(document.querySelectorAll('[data-orbit-item]'));
  const chips = Array.from(document.querySelectorAll('[data-orbit-chip]'));
  const nameEl = document.querySelector('[data-inspector-name]');
  const modeEl = document.querySelector('[data-inspector-mode]');
  const eventEl = document.querySelector('[data-inspector-event]');
  const noteEl = document.querySelector('[data-inspector-note]');

  if (!stage || !nodes.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopHoverMq = window.matchMedia('(min-width: 1024px) and (hover: hover)');
  const itemsById = new Map(INTEGRATIONS.items.map((i) => [i.id, i]));

  let isHoverPaused = false;
  let visible = true;
  let tabActive = !document.hidden;
  let activeId = INTEGRATIONS.items[0].id;
  let phaseOuter = 0;
  let phaseInner = 0;
  let lastTime = performance.now();
  let rafId = 0;

  function renderInspector(id) {
    const item = itemsById.get(id);
    if (!item) return;
    activeId = id;
    if (nameEl) nameEl.textContent = item.label;
    if (modeEl) modeEl.textContent = item.mode;
    if (eventEl) eventEl.textContent = item.event;
    if (noteEl) noteEl.textContent = item.note;
    nodes.forEach((n) => n.classList.toggle('is-active', n.getAttribute('data-orbit-item') === id));
    chips.forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-orbit-chip') === id));
  }

  function layoutNodes() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width || 480;
    const h = rect.height || 360;
    const cx = w * 0.5;
    const cy = h * 0.5;

    // Match SVG viewBox (560x420) proportions cleanly with vertical clearance on mobile
    const scaleX = w / 560;
    const scaleY = h / 420;
    const rxOuter = 224 * scaleX;
    const ryOuter = 138 * scaleY;
    const rxInner = 138 * scaleX;
    const ryInner = 86 * scaleY;

    nodes.forEach((node) => {
      const id = node.getAttribute('data-orbit-item');
      const item = itemsById.get(id);
      if (!item) return;

      const isOuter = item.ring === 'outer';
      const baseRad = (item.angle * Math.PI) / 180;
      const angle = baseRad + (isOuter ? phaseOuter : -phaseInner);
      const rx = isOuter ? rxOuter : rxInner;
      const ry = isOuter ? ryOuter : ryInner;

      const x = cx + Math.cos(angle) * rx;
      const y = cy + Math.sin(angle) * ry;
      const depthNorm = (Math.sin(angle) + 1) * 0.5;
      const scale = 0.88 + depthNorm * 0.2;

      node.style.transform = `translate3d(${(x - 26).toFixed(1)}px, ${(y - 26).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      node.style.zIndex = depthNorm > 0.52 ? '6' : '2';
    });
  }

  function tick(now) {
    if (reduced || isHoverPaused || !visible || !tabActive) {
      rafId = 0;
      return;
    }
    const dt = Math.min(0.1, (now - lastTime) * 0.001);
    lastTime = now;

    // Outer: 60s full turn; Inner: 40s reverse full turn
    phaseOuter += (Math.PI * 2 * dt) / 60;
    phaseInner += (Math.PI * 2 * dt) / 40;
    layoutNodes();
    rafId = requestAnimationFrame(tick);
  }

  function syncLoop() {
    const shouldRun = !reduced && !isHoverPaused && visible && tabActive;
    stage.setAttribute('data-paused', isHoverPaused ? 'true' : 'false');
    if (shouldRun && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function bindInteractive(el, id) {
    el.addEventListener('pointerenter', (e) => {
      renderInspector(id);
      if (desktopHoverMq.matches && e.pointerType !== 'touch') {
        isHoverPaused = true;
        syncLoop();
      }
    });
    el.addEventListener('pointerleave', () => {
      if (isHoverPaused) {
        isHoverPaused = false;
        syncLoop();
      }
    });
    el.addEventListener('focus', () => renderInspector(id));
    el.addEventListener('click', () => renderInspector(id));
  }

  nodes.forEach((node) => bindInteractive(node, node.getAttribute('data-orbit-item')));
  chips.forEach((chip) => bindInteractive(chip, chip.getAttribute('data-orbit-chip')));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  document.addEventListener('visibilitychange', () => {
    tabActive = !document.hidden;
    syncLoop();
  });

  if (typeof desktopHoverMq.addEventListener === 'function') {
    desktopHoverMq.addEventListener('change', () => {
      if (!desktopHoverMq.matches && isHoverPaused) {
        isHoverPaused = false;
      }
      syncLoop();
    });
  }

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(layoutNodes);
    ro.observe(stage);
  } else {
    window.addEventListener('resize', layoutNodes, { passive: true });
  }

  renderInspector(activeId);
  layoutNodes();
  syncLoop();
}
