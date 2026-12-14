import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { renderSections } from './modules/render.js';
import { initNav } from './modules/nav.js';
import { initDialogs } from './modules/dialogs.js';
import { initPricing } from './modules/pricing.js';
import { initFaq } from './modules/faq.js';
import { initMockups } from './modules/mockups.js';
import { initOrbit } from './modules/orbit.js';
import { initCounters } from './modules/counters.js';
import { initPixelFields } from './modules/pixel-field.js';
import { initPreloader } from './modules/preloader.js';
import { initHeroExploded } from './modules/hero-exploded.js';
import { initCustomCursor } from './modules/cursor.js';
import { initSmoothScroll } from './modules/smooth-scroll.js';

gsap.registerPlugin(ScrollTrigger);

// Render static sections synchronously so DOM is complete immediately
renderSections();

// Initialize smooth scrolling & core interactive systems
initSmoothScroll(gsap, ScrollTrigger);
initNav();
initDialogs();
initPricing();
initFaq();
initMockups();
initOrbit();
initCounters();
initPixelFields();
initCustomCursor();

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function runHeroTextReveal(skip) {
  if (skip || prefersReduced) return;
  const targets = document.querySelectorAll('[data-hero-reveal]');
  gsap.fromTo(
    targets,
    { opacity: 0, y: 18 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'expo.out',
      stagger: 0.08,
      clearProps: 'transform'
    }
  );
}

// Boot preloader + hero reveal
initPreloader((skipped) => {
  runHeroTextReveal(skipped);
});

// Exploded-view floating UI panels & live connectors
initHeroExploded(gsap, ScrollTrigger);

// Scroll-linked unmasked text reveals & desktop mockup 3D tilt (NO pinning)
if (!prefersReduced) {
  const mm = gsap.matchMedia();

  mm.add('(min-width: 900px)', () => {
    document.querySelectorAll('[data-mockup-tilt]').forEach((win) => {
      gsap.fromTo(
        win,
        { rotateX: 10, y: 24, opacity: 0.72 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: win,
            start: 'top 92%',
            end: 'top 52%',
            scrub: 0.5
          }
        }
      );
    });
  });

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
}

// Lazy-load Three.js Hero 3D core AFTER first paint so LCP is never blocked
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    import('./modules/hero-3d.js')
      .then((mod) => mod.initHero3D())
      .catch((err) => {
        console.warn('[vektor:hero-3d] fallback active', err);
      });
  });
});
