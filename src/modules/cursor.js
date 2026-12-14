// Concentric square custom cursor with delta-time exponential damping.
// Runs only on fine-pointer desktop (>= 900px), respects reduced motion,
// hides on touch/inputs/window leave, and inverts cleanly over --signal fills.

export function initCustomCursor() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fineDesktopMq = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  if (reduced || !fineDesktopMq.matches) return;

  const frame = document.createElement('div');
  frame.className = 'vk-cursor-frame';
  frame.setAttribute('aria-hidden', 'true');

  const dot = document.createElement('div');
  dot.className = 'vk-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  document.body.append(frame, dot);

  let enabled = false;
  let visible = false;
  let mx = -100;
  let my = -100;
  let dx = -100;
  let dy = -100;
  let fx = -100;
  let fy = -100;
  let targetFrameScale = 1;
  let curFrameScale = 1;
  let targetDotScale = 1;
  let curDotScale = 1;
  let isDown = false;
  let isHover = false;
  let lastTime = performance.now();
  let rafId = 0;

  const INTERACTIVE_SEL = 'a, button, [role="button"], [tabindex="0"], summary, label';
  const INPUT_SEL = 'input, textarea, select';
  const SIGNAL_SEL =
    '.btn-primary-dark, .btn-signal-light, .integration-chip.is-active, .orbit-node-btn.is-active, .role-filter-btn[aria-pressed="true"], .hero-ui-badge';

  const enableCursor = () => {
    if (enabled) return;
    enabled = true;
    document.documentElement.classList.add('has-custom-cursor');
  };

  const setVisible = (next) => {
    if (visible === next) return;
    visible = next;
    frame.classList.toggle('is-visible', next);
    dot.classList.toggle('is-visible', next);
    if (next && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    }
  };

  const updateContext = (target) => {
    if (!(target instanceof Element)) return;
    if (target.closest(INPUT_SEL)) {
      setVisible(false);
      return;
    }
    isHover = Boolean(target.closest(INTERACTIVE_SEL));
    const onSignal = Boolean(target.closest(SIGNAL_SEL));
    frame.classList.toggle('is-on-signal', onSignal);
    dot.classList.toggle('is-on-signal', onSignal);
  };

  const render = (now) => {
    if (!visible) {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
    lastTime = now;

    // Frame-rate-independent exponential damping (identical feel across 60/120/144Hz)
    const dotAlpha = 1 - Math.exp(-34 * dt);
    const frameAlpha = 1 - Math.exp(-11.5 * dt);
    const scaleAlpha = 1 - Math.exp(-14 * dt);

    targetFrameScale = isDown ? 0.84 : isHover ? 1.38 : 1;
    targetDotScale = isDown ? 1.2 : 1;

    dx += (mx - dx) * dotAlpha;
    dy += (my - dy) * dotAlpha;
    fx += (mx - fx) * frameAlpha;
    fy += (my - fy) * frameAlpha;
    curFrameScale += (targetFrameScale - curFrameScale) * scaleAlpha;
    curDotScale += (targetDotScale - curDotScale) * scaleAlpha;

    dot.style.transform = `translate3d(${(dx - 3.5).toFixed(2)}px, ${(dy - 3.5).toFixed(2)}px, 0) scale(${curDotScale.toFixed(3)})`;
    frame.style.transform = `translate3d(${(fx - 16).toFixed(2)}px, ${(fy - 16).toFixed(2)}px, 0) scale(${curFrameScale.toFixed(3)})`;

    rafId = requestAnimationFrame(render);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || !fineDesktopMq.matches) {
        setVisible(false);
        return;
      }
      enableCursor();
      if (!visible) {
        dx = e.clientX;
        dy = e.clientY;
        fx = e.clientX;
        fy = e.clientY;
      }
      mx = e.clientX;
      my = e.clientY;
      updateContext(e.target);
      if (!e.target?.closest?.(INPUT_SEL)) {
        setVisible(true);
      }
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    isDown = true;
    updateContext(e.target);
  });

  window.addEventListener('pointerup', () => {
    isDown = false;
  });

  document.addEventListener('pointerleave', () => setVisible(false));
  window.addEventListener('blur', () => setVisible(false));
  if (typeof fineDesktopMq.addEventListener === 'function') {
    fineDesktopMq.addEventListener('change', () => {
      if (!fineDesktopMq.matches) {
        setVisible(false);
        document.documentElement.classList.remove('has-custom-cursor');
      }
    });
  }
}
