// Exploded-view scroll choreography, interactive click-to-inspect straightening,
// and real-time SVG connectors for Hero 3D floating UI panels.
// Native scroll only (GSAP ScrollTrigger scrub, zero pinning).

function elbowPath(x1, y1, x2, y2) {
  const midX = Math.round((x1 + x2) * 0.5);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${midX} ${y1.toFixed(1)} L ${midX} ${y2.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function setDot(svg, name, x, y) {
  const dot = svg.querySelector(`[data-dot="${name}"]`);
  if (!dot) return;
  dot.setAttribute('cx', x.toFixed(1));
  dot.setAttribute('cy', y.toFixed(1));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function initHeroExploded(gsap, ScrollTrigger) {
  const hero = document.getElementById('hero');
  const stage = document.querySelector('.hero-visual-stage');
  const svg = document.getElementById('hero-ui-connectors');
  const panelA = document.querySelector('[data-exploded-panel="a"]');
  const panelB = document.querySelector('[data-exploded-panel="b"]');
  const panelC = document.querySelector('[data-exploded-panel="c"]');

  if (!hero || !stage || !svg || !panelA || !panelB || !panelC) return;

  const panels = [
    { key: 'a', el: panelA, focus: 0 },
    { key: 'b', el: panelB, focus: 0 },
    { key: 'c', el: panelC, focus: 0 }
  ];

  const pathAB = svg.querySelector('[data-conn="a-b"]');
  const pathBC = svg.querySelector('[data-conn="b-c"]');
  const pathBG = svg.querySelector('[data-conn="b-globe"]');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollProgress = 0;
  let activeKey = null;

  const updateConnectors = () => {
    const sRect = stage.getBoundingClientRect();
    if (!sRect.width || !sRect.height) return;

    svg.setAttribute('viewBox', `0 0 ${sRect.width.toFixed(0)} ${sRect.height.toFixed(0)}`);

    const aRect = panelA.getBoundingClientRect();
    const bRect = panelB.getBoundingClientRect();
    const cRect = panelC.getBoundingClientRect();

    const aOutX = aRect.right - sRect.left - 18;
    const aOutY = aRect.bottom - sRect.top;

    const bInTopX = bRect.left - sRect.left + 28;
    const bInTopY = bRect.top - sRect.top;

    const bOutBotX = bRect.left - sRect.left + 34;
    const bOutBotY = bRect.bottom - sRect.top;

    const cInX = cRect.right - sRect.left - 22;
    const cInY = cRect.top - sRect.top;

    const bEastX = bRect.right - sRect.left;
    const bEastY = bRect.top - sRect.top + bRect.height * 0.5;

    const globeX = sRect.width * 0.74;
    const globeY = sRect.height * 0.5;

    if (pathAB) {
      const midY = Math.round((aOutY + bInTopY) * 0.5);
      pathAB.setAttribute(
        'd',
        `M ${aOutX.toFixed(1)} ${aOutY.toFixed(1)} L ${aOutX.toFixed(1)} ${midY} L ${bInTopX.toFixed(1)} ${midY} L ${bInTopX.toFixed(1)} ${bInTopY.toFixed(1)}`
      );
    }
    if (pathBC) {
      const midY = Math.round((bOutBotY + cInY) * 0.5);
      pathBC.setAttribute(
        'd',
        `M ${bOutBotX.toFixed(1)} ${bOutBotY.toFixed(1)} L ${bOutBotX.toFixed(1)} ${midY} L ${cInX.toFixed(1)} ${midY} L ${cInX.toFixed(1)} ${cInY.toFixed(1)}`
      );
    }
    if (pathBG) {
      pathBG.setAttribute('d', elbowPath(bEastX, bEastY, globeX, globeY));
    }

    setDot(svg, 'a-out', aOutX, aOutY);
    setDot(svg, 'b-in', bInTopX, bInTopY);
    setDot(svg, 'b-out', bOutBotX, bOutBotY);
    setDot(svg, 'c-in', cInX, cInY);
    setDot(svg, 'b-east', bEastX, bEastY);
    setDot(svg, 'globe-in', globeX, globeY);
  };

  const applyTransforms = () => {
    const isDesktop = window.innerWidth >= 960;
    const baseRotY = isDesktop ? -12 : -10;
    const baseRotX = isDesktop ? 6 : 5;

    const scrollTargets = isDesktop
      ? {
          a: { x: -24, y: -48, rY: -18, rX: 11, s: 1 },
          b: { x: 12, y: -6, rY: -6, rX: 3, s: 1.03 },
          c: { x: -12, y: 50, rY: -16, rX: 10, s: 1 }
        }
      : {
          a: { x: -8, y: -20, rY: -14, rX: 8, s: 1 },
          b: { x: 4, y: -2, rY: -6, rX: 3, s: 1.02 },
          c: { x: -6, y: 22, rY: -13, rX: 8, s: 1 }
        };

    const fA = panels[0].focus;
    const fB = panels[1].focus;
    const fC = panels[2].focus;

    panels.forEach((p) => {
      const st = scrollTargets[p.key];
      const sp = reduced ? 0 : scrollProgress;

      // Baseline + scroll-exploded state
      const slX = lerp(0, st.x, sp);
      let slY = lerp(0, st.y, sp);
      const slRY = lerp(baseRotY, st.rY, sp);
      const slRX = lerp(baseRotX, st.rX, sp);
      const slS = lerp(1, st.s, sp);

      // Gentle sibling nudge so scaled focused card never collides
      if (p.key === 'a') slY += fB * -12;
      if (p.key === 'b') slY += fA * 10 + fC * -10;
      if (p.key === 'c') slY += fB * 12;

      // Interpolate from slanted state -> straight & slightly scaled up
      const x = lerp(slX, isDesktop ? 10 : 4, p.focus);
      const y = lerp(slY, slY, p.focus);
      const rY = lerp(slRY, 0, p.focus);
      const rX = lerp(slRX, 0, p.focus);
      const s = lerp(slS, 1.08, p.focus);

      gsap.set(p.el, {
        x,
        y,
        z: 0,
        rotateY: rY,
        rotateX: rX,
        scale: s,
        transformPerspective: 1200
      });
    });

    updateConnectors();
  };

  const setFocusedPanel = (nextKey) => {
    activeKey = nextKey === activeKey ? null : nextKey;

    panels.forEach((p) => {
      const isActive = p.key === activeKey;
      p.el.classList.toggle('is-focused', isActive);
      p.el.setAttribute('aria-pressed', isActive ? 'true' : 'false');

      gsap.killTweensOf(p);
      if (reduced) {
        p.focus = isActive ? 1 : 0;
        applyTransforms();
      } else {
        gsap.to(p, {
          focus: isActive ? 1 : 0,
          duration: 0.46,
          ease: 'power3.out',
          onUpdate: applyTransforms,
          onComplete: applyTransforms
        });
      }
    });
  };

  panels.forEach((p) => {
    p.el.addEventListener('click', (e) => {
      e.stopPropagation();
      setFocusedPanel(p.key);
    });
    p.el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setFocusedPanel(p.key);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (activeKey && !e.target.closest('[data-exploded-panel]')) {
      setFocusedPanel(null);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeKey) {
      setFocusedPanel(null);
    }
  });

  if (!reduced) {
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.45,
      onUpdate: (self) => {
        scrollProgress = self.progress;
        applyTransforms();
      }
    });
  }

  requestAnimationFrame(applyTransforms);
  window.addEventListener('resize', applyTransforms, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(applyTransforms);
    ro.observe(stage);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(applyTransforms);
  }
}
