export const FEATURES = [
  {
    id: 'feature-01',
    numeral: '01',
    theme: 'light',
    title: 'Connect the tools your team opens every day',
    description:
      'Link issue trackers, spreadsheets, mail, and webhooks in one workspace. Toggle connectors on or off without touching deployment pipelines.',
    placeholder: true,
    connectors: [
      { id: 'conn-mail', name: 'Workspace Mail', category: 'Trigger', scope: 'Inbound triage & thread labels', enabled: true, latency: '140ms' },
      { id: 'conn-issues', name: 'Issue Tracker', category: 'Action', scope: 'Create, assign & close tickets', enabled: true, latency: '190ms' },
      { id: 'conn-sheets', name: 'Operations Ledger', category: 'Sync', scope: 'Append rows & reconcile totals', enabled: true, latency: '210ms' },
      { id: 'conn-chat', name: 'Team Messenger', category: 'Notify', scope: 'Post summaries & approval prompts', enabled: false, latency: '115ms' },
      { id: 'conn-hook', name: 'Custom Webhook', category: 'Ingress', scope: 'Signed JSON event receiver', enabled: true, latency: '85ms' }
    ]
  },
  {
    id: 'feature-02',
    numeral: '02',
    theme: 'light',
    title: 'Describe the rule once and inspect every step',
    description:
      'Write what should happen in plain English. Vektor drafts a deterministic step plan you can verify and edit before turning it on.',
    placeholder: true,
    presets: [
      {
        id: 'preset-triage',
        label: 'Invoice & ticket triage',
        prompt: 'When an invoice PDF arrives in Workspace Mail, extract vendor and total, log a row in Operations Ledger, and request approval in Team Messenger if over $1,500.',
        steps: [
          { index: '01', verb: 'TRIGGER', target: 'Workspace Mail · label:invoices', detail: 'Poll inbound attachment (PDF/JSON)' },
          { index: '02', verb: 'EXTRACT', target: 'Structured Parser', detail: 'Fields: vendor_name, currency, total_cents, due_date' },
          { index: '03', verb: 'WRITE', target: 'Operations Ledger · Q4 Payables', detail: 'Append normalized row with source message ID' },
          { index: '04', verb: 'GATE', target: 'Approval Rule · total_cents > 150000', detail: 'Route to finance lead before marking queued' }
        ]
      },
      {
        id: 'preset-handoff',
        label: 'Release bug handoff',
        prompt: 'Every Friday at 16:00 UTC, collect closed issues tagged release-blocker, summarize counts by owner, and send a digest to Product Ops.',
        steps: [
          { index: '01', verb: 'SCHEDULE', target: 'Cron · 0 16 * * 5 UTC', detail: 'Weekly release cutoff window' },
          { index: '02', verb: 'QUERY', target: 'Issue Tracker · tag:release-blocker', detail: 'Fetch resolved items from past 7 days' },
          { index: '03', verb: 'GROUP', target: 'Aggregate by assignee', detail: 'Compute cycle time median & count' },
          { index: '04', verb: 'NOTIFY', target: 'Team Messenger · #ops-release', detail: 'Post formatted markdown summary table' }
        ]
      },
      {
        id: 'preset-renewal',
        label: 'Renewal check-in',
        prompt: 'Thirty days before a customer contract renews, verify account owner in CRM and open a renewal prep task with last quarter usage notes.',
        steps: [
          { index: '01', verb: 'WATCH', target: 'CRM · renewal_date - 30d', detail: 'Daily check at 08:00 local workspace time' },
          { index: '02', verb: 'VERIFY', target: 'Directory · active_owner', detail: 'Fallback to team lead if owner is away' },
          { index: '03', verb: 'CREATE', target: 'Issue Tracker · Renewal Prep', detail: 'Attach account metrics & billing contact' }
        ]
      }
    ]
  },
  {
    id: 'feature-03',
    numeral: '03',
    theme: 'light',
    title: 'Inspect every run, payload, and retry',
    description:
      'Select any execution row to inspect the exact inputs, response headers, and step timings. Replay failed runs with one click.',
    placeholder: true,
    runs: [
      {
        id: 'run_8941',
        method: 'POST',
        route: '/flows/invoice-triage',
        status: '200 OK',
        ok: true,
        timestamp: 'Today 14:54:03 UTC',
        duration: '342ms',
        source: 'Workspace Mail · 198.51.100.14',
        headers: {
          'X-Vektor-Flow': 'invoice-triage-v4',
          'X-Trigger-Source': 'mail-ingress',
          'Content-Type': 'application/json',
          'X-Retry-Count': '0'
        },
        body: '{\n  "run_id": "run_8941",\n  "vendor": "Kestrel Freight",\n  "amount_usd": 1840.00,\n  "ledger_row": 412,\n  "approval": "pending_owner"\n}'
      },
      {
        id: 'run_8940',
        method: 'SYNC',
        route: '/flows/release-digest',
        status: '200 OK',
        ok: true,
        timestamp: 'Today 14:40:18 UTC',
        duration: '518ms',
        source: 'Scheduler · cron-utc',
        headers: {
          'X-Vektor-Flow': 'release-digest-v2',
          'X-Trigger-Source': 'cron-worker',
          'Content-Type': 'application/json',
          'X-Retry-Count': '0'
        },
        body: '{\n  "run_id": "run_8940",\n  "issues_closed": 14,\n  "median_hours": 11.4,\n  "channel": "#ops-release",\n  "delivered": true\n}'
      },
      {
        id: 'run_8939',
        method: 'POST',
        route: '/flows/crm-webhook',
        status: '502 ERR',
        ok: false,
        timestamp: 'Today 14:31:27 UTC',
        duration: '1240ms',
        source: 'Custom Webhook · 203.0.113.42',
        headers: {
          'X-Vektor-Flow': 'crm-sync-v1',
          'X-Trigger-Source': 'signed-webhook',
          'X-Upstream-Error': 'gateway_timeout',
          'X-Retry-Count': '2'
        },
        body: '{\n  "run_id": "run_8939",\n  "error": "upstream_timeout",\n  "step": "02_upsert_account",\n  "replay_available": true,\n  "payload_saved": true\n}'
      },
      {
        id: 'run_8938',
        method: 'GET',
        route: '/flows/renewal-prep',
        status: '200 OK',
        ok: true,
        timestamp: 'Today 14:12:09 UTC',
        duration: '276ms',
        source: 'Scheduler · daily-08',
        headers: {
          'X-Vektor-Flow': 'renewal-prep-v3',
          'X-Trigger-Source': 'daily-sweep',
          'Content-Type': 'application/json',
          'X-Retry-Count': '0'
        },
        body: '{\n  "run_id": "run_8938",\n  "accounts_checked": 28,\n  "tasks_opened": 3,\n  "owner_assigned": "m.solis"\n}'
      }
    ]
  },
  {
    id: 'feature-04',
    numeral: '04',
    theme: 'dark',
    title: 'Everything above, your scripts and agents can call',
    description:
      'Trigger workflows, read execution logs, and update schedules from the CLI or typed REST API with scoped tokens.',
    placeholder: true,
    commands: [
      {
        id: 'cmd-create',
        label: 'Create workflow',
        lines: [
          { type: 'prompt', text: '> vektor flow create --name "invoice-triage" --trigger mail:invoices' },
          { type: 'out', text: 'flow_id: fl_09c41a  status: draft  steps: 4' },
          { type: 'prompt', text: '> vektor flow verify fl_09c41a --dry-run' },
          { type: 'ok', text: '[ok] 4/4 connectors reachable · avg dry-run 290ms' },
          { type: 'prompt', text: '> vektor flow enable fl_09c41a' },
          { type: 'ok', text: '[live] listening on mail:invoices · logs streaming to run_8941+' }
        ]
      },
      {
        id: 'cmd-replay',
        label: 'Inspect & replay failed run',
        lines: [
          { type: 'prompt', text: '> vektor runs list --status failed --limit 1' },
          { type: 'out', text: 'run_8939  /flows/crm-webhook  502 upstream_timeout  retries: 2' },
          { type: 'prompt', text: '> vektor runs replay run_8939 --from-step 02_upsert_account' },
          { type: 'ok', text: '[ok] replayed run_8939 -> run_8942 (200 OK in 312ms)' }
        ]
      },
      {
        id: 'cmd-token',
        label: 'Issue scoped agent token',
        lines: [
          { type: 'prompt', text: '> vektor token create --scope "flows:run,logs:read" --ttl 30d' },
          { type: 'out', text: 'token: vk_live_94d1...e02b  (write access excluded)' },
          { type: 'ok', text: '[saved] bound to service account ops-runner' }
        ]
      }
    ]
  }
];

export const BEYOND_CARDS = [
  {
    id: 'scheduling',
    caption: 'SCHEDULING',
    title: 'Time-zone aware schedules',
    description: 'Run recurring checks on business days, local workspace hours, or exact cron expressions without drift.',
    placeholder: true
  },
  {
    id: 'approvals',
    caption: 'APPROVALS',
    title: 'Human sign-off gates',
    description: 'Pause sensitive transfers or customer replies until an owner clicks approve with full context attached.',
    placeholder: true
  },
  {
    id: 'audit',
    caption: 'AUDIT TRAIL',
    title: 'Searchable change history',
    description: 'Track who edited a rule, toggled a connector, or replayed a payload across your workspace.',
    placeholder: true
  }
];

export const INTEGRATIONS = {
  title: 'Connects across your stack',
  description: 'Eight core connector classes cover the tools product and operations teams already rely on.',
  placeholder: true,
  items: [
    { id: 'mail', label: 'Team Mail', ring: 'outer', angle: 0, mode: 'TRIGGER · ACTION', event: 'mail.invoice_received', note: 'Inbound triage & reply drafts' },
    { id: 'issues', label: 'Issue Trackers', ring: 'outer', angle: 90, mode: 'TWO-WAY SYNC', event: 'issue.status_updated', note: 'Two-way ticket sync' },
    { id: 'sheets', label: 'Spreadsheets', ring: 'outer', angle: 180, mode: 'LEDGER WRITE', event: 'ledger.row_appended', note: 'Structured ledger appends' },
    { id: 'webhooks', label: 'Webhooks', ring: 'outer', angle: 270, mode: 'SIGNED INGRESS', event: 'hook.payload_verified', note: 'Signed JSON endpoints' },
    { id: 'chat', label: 'Team Chat', ring: 'inner', angle: 45, mode: 'APPROVAL GATE', event: 'chat.approval_granted', note: 'Approvals & digest alerts' },
    { id: 'crm', label: 'Customer CRM', ring: 'inner', angle: 135, mode: 'RECORD WATCH', event: 'crm.renewal_30d', note: 'Account & renewal triggers' },
    { id: 'docs', label: 'Docs & Wikis', ring: 'inner', angle: 225, mode: 'RUNBOOK SYNC', event: 'docs.page_published', note: 'Automated runbook updates' },
    { id: 'calendar', label: 'Calendars', ring: 'inner', angle: 315, mode: 'SCHEDULE ROUTE', event: 'cal.oncall_handoff', note: 'On-call & handoff routing' }
  ]
};

export const TEAMS_DATA = {
  title: 'Built for teams',
  description:
    'Role-based permissions, SAML single sign-on, and a searchable audit log keep shared workflows predictable as your team grows.',
  ctaLabel: 'Start team trial',
  placeholder: true,
  members: [
    { name: 'Elena Vasquez', email: 'elena@northline.example', role: 'Owner', scope: 'All spaces', joined: 'Oct 18, 2025' },
    { name: 'Marcus Bennett', email: 'marcus@northline.example', role: 'Admin', scope: 'Ops & Billing', joined: 'Nov 04, 2025' },
    { name: 'Priya Nair', email: 'priya@northline.example', role: 'Admin', scope: 'Integrations', joined: 'Dec 12, 2025' },
    { name: 'David Kim', email: 'david@northline.example', role: 'Builder', scope: 'Product Ops', joined: 'Jan 19, 2026' },
    { name: 'Sofia Rossi', email: 'sofia@northline.example', role: 'Builder', scope: 'Finance Flows', joined: 'Feb 08, 2026' }
  ]
};
