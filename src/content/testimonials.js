export const LOGOS = {
  caption: '',
  placeholder: true,
  items: ['NORTHLINE', 'KESTREL', 'BARDEN', 'SOLWAY', 'MERIDIAN']
};

export const QUOTE_STRIP = {
  quote:
    '“Before Vektor, our ops lead spent Monday mornings copying invoice totals and ticket links between four tabs. Now the whole handoff finishes before nine and leaves a clean log.”',
  author: 'Hana Lindqvist · Operations Lead, Northline (Placeholder)',
  placeholder: true
};

export const STATS = {
  placeholder: true,
  items: [
    { value: 14, suffix: ' min', label: 'Median time from signup to first live workflow' },
    { value: 420, suffix: 'k+', label: 'Routine tasks executed across placeholder beta teams' },
    { value: 6, suffix: ' hrs', label: 'Average weekly manual handoff saved per team' }
  ]
};

export const STORIES = {
  title: 'How teams cut manual handoffs',
  placeholder: true,
  items: [
    {
      initials: 'NK',
      company: 'Northline Logistics (Placeholder)',
      metric: '11 hrs saved / week',
      quote: '“We wired inbound vendor PDFs straight into our payables sheet with a human approval step for anything above threshold.”',
      author: 'Nadia Kowalski',
      role: 'Head of Operations'
    },
    {
      initials: 'BM',
      company: 'Barden Software (Placeholder)',
      metric: '3x faster triage',
      quote: '“Every customer bug report lands with log context attached and routes to the right engineering squad automatically.”',
      author: 'Benny Morales',
      role: 'Product Operations Manager'
    }
  ]
};

export const TESTIMONIALS = {
  title: 'What operators say',
  placeholder: true,
  items: [
    {
      initials: 'TR',
      name: 'Tessa Reid',
      role: 'Operations Lead · Solway',
      quote: 'The dry-run step list stopped two bad rules before they ever touched our live ledger.'
    },
    {
      initials: 'DL',
      name: 'Devon Lin',
      role: 'Staff Engineer · Kestrel',
      quote: 'Having a clickable run log with exact headers and one-click replay saved us hours of debugging.'
    },
    {
      initials: 'AK',
      name: 'Amara Khoury',
      role: 'Finance Ops · Meridian',
      quote: 'Approvals land right where the team works instead of getting buried in an inbox.'
    },
    {
      initials: 'JS',
      name: 'Jonas Lind',
      role: 'Product Manager · Barden',
      quote: 'Clean permissions mean anyone on ops can draft a workflow while admins keep connector keys locked.'
    }
  ]
};
