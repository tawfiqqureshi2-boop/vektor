export const PRICING = {
  title: 'Simple, predictable plans for your team',
  subtitle: 'Start any paid plan with a 14-day free trial. No credit card required.',
  placeholder: true,
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: '$0',
      yearlyPrice: '$0',
      unit: '/month',
      summary: 'For individual operators testing workflows and webhooks.',
      ctaLabel: 'Start free',
      ctaAction: 'signup',
      recommended: false,
      items: [
        '1 workspace seat included',
        '3 active automated flows',
        '1,500 monthly task runs',
        '7-day run log retention',
        'Signed webhook & CLI access'
      ]
    },
    {
      id: 'team',
      name: 'Team',
      monthlyPrice: '$29',
      yearlyPrice: '$23',
      unit: '/seat/month',
      summary: 'For product and operations teams running daily routines.',
      ctaLabel: 'Start 14-day trial',
      ctaAction: 'signup',
      recommended: true,
      recommendedLabel: 'Recommended',
      items: [
        'Up to 25 workspace seats',
        'Unlimited active flows',
        '50,000 monthly task runs',
        '30-day full payload logs',
        'Human approval gates',
        'Role-based access controls'
      ]
    },
    {
      id: 'scale',
      name: 'Scale',
      monthlyPrice: '$79',
      yearlyPrice: '$63',
      unit: '/seat/month',
      summary: 'For larger organizations needing SSO and long retention.',
      ctaLabel: 'Start 14-day trial',
      ctaAction: 'signup',
      recommended: false,
      items: [
        'Unlimited workspace seats',
        '250,000 monthly task runs',
        '180-day searchable audit log',
        'SAML single sign-on (SSO)',
        'Dedicated service tokens',
        'Priority email & call support'
      ]
    }
  ],
  enterprise: {
    name: 'Enterprise',
    badge: 'Custom volume',
    description: 'Dedicated concurrency pools, custom log retention, invoice billing, and onboarding review for large teams.',
    priceLabel: 'Custom',
    ctaLabel: 'Book a demo',
    ctaAction: 'demo'
  }
};
