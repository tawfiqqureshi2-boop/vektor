import Lenis from 'lenis';

export function initSmoothScroll(gsap, ScrollTrigger) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return null;

  const lenis = new Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.35
  });

  document.documentElement.classList.add('lenis-smooth');

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling with sticky header offset
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    const header = document.getElementById('site-header');
    const offset = header ? -(header.getBoundingClientRect().height + 12) : -76;
    lenis.scrollTo(target, { offset: href === '#top' ? 0 : offset });
  });

  window.__vektorLenis = lenis;
  return lenis;
}
