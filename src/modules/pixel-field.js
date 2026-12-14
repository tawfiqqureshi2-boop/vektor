// 2D pixel-field canvas for Quote Strip & Final CTA:
// 7px square cells on 8px pitch, discrete flat palette (no gradients),
// idle 12fps + subtle cursor density lift, paused off-screen.

function valueNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;

  const hash = (ix, iy) => {
    const s = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };

  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function initPixelFields() {
  const canvases = Array.from(document.querySelectorAll('[data-pixel-field]'));
  if (!canvases.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const palette = ['#151719', '#4A1E10', '#96300E', '#FF5A1F', '#E9E7E0'];

  canvases.forEach((canvas, idx) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hostPanel = canvas.closest('.quote-panel') || canvas.parentElement;
    let width = 0;
    let height = 0;
    let visible = true;
    let tabActive = !document.hidden;
    let lastDraw = 0;
    let rafId = 0;
    const phaseOffset = idx * 4.7;

    // Cursor interactivity state (damped)
    let targetX = 0.5;
    let targetY = 0.7;
    let curX = 0.5;
    let curY = 0.7;
    let targetHover = 0;
    let curHover = 0;

    if (hostPanel && !reduced) {
      hostPanel.addEventListener(
        'pointermove',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          if (!rect.width) return;
          targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
          targetHover = 1;
        },
        { passive: true }
      );
      hostPanel.addEventListener('pointerleave', () => {
        targetHover = 0;
      });
    }

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(88, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
      drawFrame(performance.now());
    };

    const drawFrame = (now) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      curHover += (targetHover - curHover) * 0.16;

      const pitch = 8;
      const cell = 7;
      const cols = Math.ceil(width / pitch);
      const rows = Math.ceil(height / pitch);
      const t = now * 0.00045 + phaseOffset;
      const moundCenter = 0.72 + Math.sin(t * 0.8) * 0.14;
      const cursorRadiusPx = Math.max(96, width * 0.14);
      const pointerPxX = curX * width;
      const pointerPxY = curY * height;

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1);
        const py = r * pitch + cell * 0.5;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);
          const px = c * pitch + cell * 0.5;
          const dx = (nx - moundCenter) * 2.1;
          const mound = Math.max(0, 1 - dx * dx);
          const n = valueNoise(c * 0.24 + t, r * 0.28 - t * 0.35);

          let boost = 0;
          if (curHover > 0.02) {
            const dist = Math.hypot(px - pointerPxX, (py - pointerPxY) * 1.15);
            if (dist < cursorRadiusPx) {
              const f = 1 - dist / cursorRadiusPx;
              boost = f * f * 0.28 * curHover;
            }
          }

          const density = ny * 0.68 + mound * 0.36 + n * 0.42 + boost - 0.56;

          if (density <= 0.12) continue;

          let colorIndex = 0;
          if (density > 0.72) colorIndex = 4;
          else if (density > 0.52) colorIndex = 3;
          else if (density > 0.34) colorIndex = 2;
          else if (density > 0.2) colorIndex = 1;

          ctx.fillStyle = palette[colorIndex];
          ctx.fillRect(c * pitch, r * pitch, cell, cell);
        }
      }
    };

    const tick = (now) => {
      if (reduced || !visible || !tabActive) {
        rafId = 0;
        return;
      }
      const interval = curHover > 0.04 || targetHover > 0 ? 42 : 83;
      if (now - lastDraw >= interval) {
        lastDraw = now;
        drawFrame(now);
      }
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      if (reduced) {
        drawFrame(1200);
        return;
      }
      if (visible && tabActive && !rafId) {
        rafId = requestAnimationFrame(tick);
      } else if ((!visible || !tabActive) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          sync();
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      tabActive = !document.hidden;
      sync();
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    resize();
    sync();
  });
}
