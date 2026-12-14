export function initNav() {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const stickyBar = document.getElementById('mobile-sticky-bar');
  const hero = document.getElementById('hero');
  const navLinks = Array.from(document.querySelectorAll('.header-nav .nav-link'));

  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.hidden = !open;
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      window.__vektorLenis?.stop();
      closeBtn?.focus({ preventScroll: true });
    } else {
      window.__vektorLenis?.start();
      openBtn.focus({ preventScroll: true });
    }
  }

  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));

  drawer?.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('[data-open-dialog]')) {
      setDrawer(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      setDrawer(false);
    }
  });

  // Active nav highlight with IntersectionObserver
  if ('IntersectionObserver' in window && navLinks.length) {
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href')?.replace('#', '');
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.setAttribute('aria-current', link.getAttribute('href') === targetHref ? 'true' : 'false');
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Dynamic dark/light header theme sync (accurate in slow & fast scroll, both directions)
  const header = document.getElementById('site-header');
  if (header) {
    const themedSections = Array.from(
      document.querySelectorAll('#hero, #sections-mount .panel')
    );
    let themeRaf = 0;

    const syncHeaderTheme = () => {
      themeRaf = 0;
      const probeY = header.getBoundingClientRect().bottom + 6;
      if (window.scrollY < 8) {
        header.setAttribute('data-theme', 'dark');
        return;
      }

      let matched = null;
      for (let i = 0; i < themedSections.length; i++) {
        const sec = themedSections[i];
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          matched = sec;
        }
      }

      if (!matched) {
        // If probeY sits inside a 12px bone gap between panels, check the next panel just below
        for (let i = 0; i < themedSections.length; i++) {
          const sec = themedSections[i];
          const rect = sec.getBoundingClientRect();
          if (rect.top >= probeY - 14 && rect.top <= probeY + 18) {
            matched = sec;
            break;
          }
        }
      }

      if (matched) {
        const isDark = matched.classList.contains('panel-dark') || matched.classList.contains('panel-carbon');
        header.setAttribute('data-theme', isDark ? 'dark' : 'light');
      }
    };

    const scheduleThemeSync = () => {
      if (!themeRaf) {
        themeRaf = requestAnimationFrame(syncHeaderTheme);
      }
    };

    window.addEventListener('scroll', scheduleThemeSync, { passive: true });
    window.addEventListener('resize', scheduleThemeSync, { passive: true });
    syncHeaderTheme();
  }

  // Mobile sticky CTA bar shows only after hero leaves top viewport
  if (stickyBar && hero && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const show = !entry.isIntersecting && entry.boundingClientRect.bottom < 80;
        stickyBar.classList.toggle('is-visible', show);
        stickyBar.setAttribute('aria-hidden', show ? 'false' : 'true');
      },
      { threshold: 0 }
    );
    heroObs.observe(hero);
  }
}
