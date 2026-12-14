# Vektor — One-Page Futuristic SaaS Website

Production-ready one-page marketing site built with Vite, Vanilla ES modules, flat-token CSS, GSAP `ScrollTrigger` (native scroll, zero pinning), and lazily loaded Three.js WebGL hero core.

## Local Development & Build

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs production assets to dist/
npm run preview   # previews dist/ at http://localhost:4180
```

## Project Structure

- `index.html` — One-page landing entry (static LCP hero + SEO metadata + JSON-LD)
- `privacy/index.html`, `terms/index.html`, `404.html` — Legal stub pages and 404 route
- `src/config.js` — Brand identity, URLs, section visibility flags (`SECTIONS`, `SHOW_LOGOS`), pricing notes, and `track()` stub
- `src/content/` — Modular content for features/mockups (`features.js`), pricing (`pricing.js`), FAQ (`faq.js`), and logos/quote/stats/stories/testimonials (`testimonials.js`)
- `src/modules/` — `preloader.js`, `hero-3d.js` (lazy Three.js), `pixel-field.js`, `mockups.js`, `orbit.js`, `counters.js`, `dialogs.js`, `pricing.js`, `faq.js`, `nav.js`, `render.js`
- `src/styles/` — `tokens.css` (4 font-size tokens + flat colors), `base.css`, `layout.css`, `sections.css`, `mockups.css`, `motion.css`

## MUST REPLACE BEFORE LAUNCH

Every placeholder below is marked `placeholder: true` in code:

1. **`src/config.js`**:
   - `SITE_URL` (`https://vektor.example` -> production domain; also update `<link rel="canonical">`, OG/Twitter URLs in `index.html`, and `public/sitemap.xml` + `public/robots.txt`)
   - `APP_URL`, `DEMO_URL`, `LOGIN_URL` (connect to live app/calendar URLs or leave empty to keep dialogs)
   - `CONTACT_EMAIL` (`hello@vektor.example` -> real support/sales address)
   - `SIGNUP_ENDPOINT`, `DEMO_ENDPOINT` (wire real `POST` API endpoints in `src/modules/dialogs.js`)
   - `STATUS_LINE` (`All workflow runners operational` -> live status feed or verified copy)
   - `PRICING_NOTES` (verify regional tax and cancellation terms)
   - `track(eventName, payload)` (replace `console.debug` with production analytics if desired)
2. **`src/content/features.js`**:
   - Features 01–04 descriptions, connector rows, prompt presets, sample run logs, and CLI outputs
   - `BEYOND_CARDS`, `INTEGRATIONS`, and `TEAMS_DATA.members` placeholder team directory
3. **`src/content/pricing.js`**:
   - Plan prices (`$0`, `$29`/`$23`, `$79`/`$63`), seat limits, task run quotas, and Enterprise copy
4. **`src/content/faq.js`**:
   - Review all 8 FAQ answers for exact product and billing policy accuracy
5. **`src/content/testimonials.js`**:
   - `LOGOS` placeholder wordmarks (`NORTHLINE`, `KESTREL`, `BARDEN`, `SOLWAY`, `MERIDIAN`) — hide with `SHOW_LOGOS: false` in `src/config.js` until real customers approve
   - `QUOTE_STRIP`, `STATS`, `STORIES`, and `TESTIMONIALS` placeholder quotes, metrics, names, and companies
6. **`privacy/index.html` & `terms/index.html`**:
   - Replace both legal stub documents with attorney-reviewed copy and legal entity details
