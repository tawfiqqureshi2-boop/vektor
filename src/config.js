// Site-wide configuration and launch-blocker flags.
// Every field marked `placeholder: true` MUST be replaced before launch (see README.md).

export const CONFIG = {
  PRODUCT_NAME: 'Vektor',
  TAGLINE: 'Automate the routine work across your tools.',
  ONE_SENTENCE: 'An automation platform that connects your tools and runs routine work for your team.',
  AUDIENCE: 'Product and operations teams',
  SITE_URL: { value: 'https://vektor.example', placeholder: true },
  APP_URL: { value: '', placeholder: true }, // Set to live signup URL when ready; empty opens signup dialog
  DEMO_URL: { value: '', placeholder: true }, // Set to live booking URL when ready; empty opens demo dialog
  LOGIN_URL: { value: '', placeholder: true }, // Empty opens signup/login dialog
  DOCS_URL: '#feature-04',
  CONTACT_EMAIL: { value: 'hello@vektor.example', placeholder: true },
  SIGNUP_ENDPOINT: { value: '', placeholder: true }, // TODO: connect form POST endpoint
  DEMO_ENDPOINT: { value: '', placeholder: true }, // TODO: connect form POST endpoint
  SHOW_LOGOS: true,
  TRIAL_COPY: 'Free 14-day trial. No credit card required.',
  STATUS_LINE: { value: 'All workflow runners operational', placeholder: true },
  COPYRIGHT: '© 2026 Vektor Systems Inc. All rights reserved.',
  PRICING_NOTES: {
    tax: 'Listed prices exclude applicable VAT or local sales tax.',
    cancellation: 'Cancel anytime from workspace settings with zero exit fees.',
    placeholder: true
  },
  SECTIONS: {
    hero: true,
    logos: true,
    quote: true,
    features: true,
    beyond: true,
    integrations: true,
    stats: true,
    stories: true,
    teams: true,
    pricing: true,
    faq: true,
    testimonials: true,
    cta: true,
    footer: true
  }
};

export function track(eventName, payload = {}) {
  console.debug('[vektor:track]', eventName, payload);
}
