import { CONFIG } from '../config.js';
import { FEATURES, BEYOND_CARDS, INTEGRATIONS, TEAMS_DATA } from '../content/features.js';
import { PRICING } from '../content/pricing.js';
import { FAQ_ITEMS } from '../content/faq.js';
import { LOGOS, QUOTE_STRIP, STATS, STORIES, TESTIMONIALS } from '../content/testimonials.js';

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getBeyondIsoSvg(id) {
  if (id === 'scheduling') {
    return `
      <svg width="168" height="120" viewBox="0 0 168 120" fill="none" aria-hidden="true">
        <ellipse cx="84" cy="30" rx="44" ry="14" stroke="#0B0C0D" stroke-width="1.3" />
        <ellipse cx="84" cy="54" rx="44" ry="14" stroke="#FF5A1F" stroke-width="1.5" />
        <ellipse cx="84" cy="78" rx="44" ry="14" stroke="#0B0C0D" stroke-width="1.3" />
        <line x1="84" y1="12" x2="84" y2="104" stroke="#0B0C0D" stroke-opacity="0.4" stroke-dasharray="3 4" />
        <circle cx="112" cy="54" r="4" fill="#FF5A1F" />
      </svg>`;
  }
  if (id === 'approvals') {
    return `
      <svg width="168" height="120" viewBox="0 0 168 120" fill="none" aria-hidden="true">
        <polygon points="84,18 126,38 84,58 42,38" stroke="#0B0C0D" stroke-width="1.3" />
        <polygon points="84,48 126,68 84,88 42,68" stroke="#FF5A1F" stroke-width="1.5" />
        <path d="M72 67L80 74L96 59" stroke="#0B0C0D" stroke-width="1.7" />
        <line x1="84" y1="58" x2="84" y2="48" stroke="#0B0C0D" stroke-opacity="0.4" />
      </svg>`;
  }
  return `
    <svg width="168" height="120" viewBox="0 0 168 120" fill="none" aria-hidden="true">
      <polygon points="44,34 104,22 124,42 64,54" stroke="#0B0C0D" stroke-width="1.3" />
      <polygon points="44,58 104,46 124,66 64,78" stroke="#0B0C0D" stroke-width="1.3" />
      <polygon points="44,82 104,70 124,90 64,102" stroke="#FF5A1F" stroke-width="1.5" />
      <circle cx="64" cy="54" r="3" fill="#FF5A1F" />
      <circle cx="104" cy="46" r="3" fill="#0B0C0D" />
    </svg>`;
}

function getIntegrationGlyph(id) {
  const icons = {
    mail: '<rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M5 7L12 13L19 7" stroke="currentColor" stroke-width="1.5"/>',
    issues: '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>',
    sheets: '<rect x="5" y="4" width="14" height="16" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M5 10H19M11 10V20" stroke="currentColor" stroke-width="1.5"/>',
    webhooks: '<circle cx="7" cy="17" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="17" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M9 15L11 9M15 15L13 9" stroke="currentColor" stroke-width="1.5"/>',
    chat: '<path d="M5 6H19V16H10L6 19V16H5V6Z" stroke="currentColor" stroke-width="1.5"/>',
    crm: '<circle cx="12" cy="9" r="3.2" stroke="currentColor" stroke-width="1.5"/><path d="M6 19C6 15.8 8.7 14 12 14C15.3 14 18 15.8 18 19" stroke="currentColor" stroke-width="1.5"/>',
    docs: '<path d="M7 4H14L18 8V20H7V4Z" stroke="currentColor" stroke-width="1.5"/><path d="M10 12H15M10 15.5H15" stroke="currentColor" stroke-width="1.5"/>',
    calendar: '<rect x="4" y="6" width="16" height="14" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M4 10H20M8 4V7M16 4V7" stroke="currentColor" stroke-width="1.5"/>'
  };
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">${icons[id] || icons.webhooks}</svg>`;
}

function renderLogos() {
  if (!CONFIG.SECTIONS.logos || !CONFIG.SHOW_LOGOS) return '';
  return `
    <section id="logos" class="panel panel-light" aria-label="Customer wordmarks">
      <div class="logos-inner">
        ${LOGOS.caption ? `<p class="logos-caption">${esc(LOGOS.caption)}</p>` : ''}
        <div class="logos-grid">
          ${LOGOS.items.map((name) => `<div class="logo-cell">${esc(name)}</div>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderQuote() {
  if (!CONFIG.SECTIONS.quote) return '';
  return `
    <section id="quote" class="panel panel-dark quote-panel" aria-label="Customer quote">
      <div class="quote-content" data-reveal>
        <blockquote class="quote-text">${esc(QUOTE_STRIP.quote)}</blockquote>
        <p class="quote-author">${esc(QUOTE_STRIP.author)}</p>
      </div>
      <div class="pixel-field-wrap" aria-hidden="true">
        <canvas class="pixel-field-canvas" data-pixel-field="quote"></canvas>
      </div>
    </section>
  `;
}

function renderFeature01Mockup(f) {
  const activeCount = f.connectors.filter((c) => c.enabled).length;
  return `
    <div class="mockup-stage">
      <div class="mockup-window" data-mockup-tilt>
        <div class="window-chrome">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
          </div>
          <span class="window-title">workspace / connectors</span>
        </div>
        <div class="conn-layout">
          <aside class="conn-sidebar">
            <div class="conn-summary-box conn-summary-accent">
              <div class="mono" data-conn-count>${activeCount} of ${f.connectors.length} active</div>
              <p class="conn-scope">Scoped keys stay editable without redeploying.</p>
            </div>
            <div class="conn-summary-box">
              <div class="mono">Sync health</div>
              <p class="conn-scope">Toggle any route live below.</p>
            </div>
          </aside>
          <div class="conn-list" role="group" aria-label="Workspace tool connectors">
            ${f.connectors
              .map(
                (c) => `
              <div class="conn-row ${c.enabled ? 'is-active' : ''}" data-conn-row="${esc(c.id)}">
                <div class="conn-info">
                  <span class="conn-name">${esc(c.name)}</span>
                  <span class="conn-scope">${esc(c.category)} · ${esc(c.scope)}</span>
                </div>
                <div class="conn-controls">
                  <span class="conn-state ${c.enabled ? 'is-ok' : ''}" data-conn-state-for="${esc(c.id)}">${c.enabled ? 'ACTIVE' : 'PAUSED'} · ${esc(c.latency)}</span>
                  <button
                    type="button"
                    class="switch-btn"
                    role="switch"
                    aria-checked="${c.enabled ? 'true' : 'false'}"
                    aria-label="Toggle ${esc(c.name)}"
                    data-conn-toggle="${esc(c.id)}"
                  >
                    <span class="switch-track"><span class="switch-thumb"></span></span>
                  </button>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFeature02Mockup(f) {
  const first = f.presets[0];
  return `
    <div class="mockup-stage">
      <div class="mockup-window" data-mockup-tilt>
        <div class="window-chrome">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
          </div>
          <span class="window-title">workspace / rule-builder</span>
        </div>
        <div class="planner-layout">
          <div class="planner-prompt-pane">
            <div class="preset-tabs" role="group" aria-label="Workflow prompt presets">
              ${f.presets
                .map(
                  (p, idx) => `
                <button
                  type="button"
                  class="preset-btn"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                  data-preset-id="${esc(p.id)}"
                >${esc(p.label)}</button>`
                )
                .join('')}
            </div>
            <div class="prompt-preview" data-preset-prompt>${esc(first.prompt)}</div>
            <div>
              <button type="button" class="btn btn-signal-light btn-sm" data-run-plan>
                Simulate plan
              </button>
            </div>
          </div>
          <div class="planner-steps-pane" data-preset-steps aria-live="polite">
            ${first.steps
              .map(
                (s, sIdx) => `
              <div class="plan-step plan-step-${sIdx % 4}">
                <div class="plan-step-head">
                  <span class="plan-step-verb">${esc(s.index)} ${esc(s.verb)}</span>
                  <span>${esc(s.target)}</span>
                </div>
                <div class="plan-step-detail">${esc(s.detail)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFeature03Mockup(f) {
  const first = f.runs[0];
  return `
    <div class="mockup-stage">
      <div class="mockup-window" data-mockup-tilt>
        <div class="window-chrome">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
          </div>
          <span class="window-title">workspace / run-history</span>
        </div>
        <div class="inspector-layout">
          <div class="runs-list" role="listbox" aria-label="Recent workflow runs">
            ${f.runs
              .map(
                (r, idx) => `
              <button
                type="button"
                class="run-row-btn"
                role="option"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-run-id="${esc(r.id)}"
              >
                <div>
                  <div class="run-route">${esc(r.method)} ${esc(r.route)}</div>
                  <div class="run-time">${esc(r.timestamp)} · ${esc(r.duration)}</div>
                </div>
                <span class="run-status-pill ${r.ok ? 'is-ok' : 'is-err'}">${esc(r.status)}</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="run-detail-pane" data-run-detail aria-live="polite">
            <div class="run-detail-head">
              <div>
                <div class="mono" data-run-title>${esc(first.method)} ${esc(first.route)}</div>
                <div class="run-time" data-run-meta>${esc(first.source)} · ${esc(first.duration)}</div>
              </div>
              <button type="button" class="btn btn-secondary-light btn-sm" data-run-replay>
                Replay run
              </button>
            </div>
            <table class="run-headers-table">
              <tbody data-run-headers>
                ${Object.entries(first.headers)
                  .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
                  .join('')}
              </tbody>
            </table>
            <pre class="run-json" data-run-body>${esc(first.body)}</pre>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFeature04Mockup(f) {
  const first = f.commands[0];
  return `
    <div class="mockup-stage">
      <div class="mockup-window" data-mockup-tilt>
        <div class="window-chrome">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
          </div>
          <span class="window-title">vektor-cli · api / mcp</span>
        </div>
        <div class="terminal-layout">
          <div class="terminal-presets" role="group" aria-label="CLI command examples">
            ${f.commands
              .map(
                (cmd, idx) => `
              <button
                type="button"
                class="term-cmd-btn"
                aria-pressed="${idx === 0 ? 'true' : 'false'}"
                data-cmd-id="${esc(cmd.id)}"
              >${esc(cmd.label)}</button>`
              )
              .join('')}
          </div>
          <div class="terminal-screen" data-terminal-screen aria-live="polite">
            ${first.lines
              .map((line) => `<div class="term-line-${esc(line.type)}">${esc(line.text)}</div>`)
              .join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderFeatures() {
  if (!CONFIG.SECTIONS.features) return '';
  const panels = FEATURES.map((f, idx) => {
    const isDark = f.theme === 'dark';
    const mockupHtml =
      idx === 0
        ? renderFeature01Mockup(f)
        : idx === 1
          ? renderFeature02Mockup(f)
          : idx === 2
            ? renderFeature03Mockup(f)
            : renderFeature04Mockup(f);

    return `
      <article id="${esc(f.id)}" class="panel ${isDark ? 'panel-dark' : 'panel-light'}">
        <div class="panel-inner">
          <div class="feature-head" data-reveal>
            <div class="feature-num">${esc(f.numeral)}</div>
            <h2>${esc(f.title)}</h2>
            <p class="feature-desc">${esc(f.description)}</p>
          </div>
          ${mockupHtml}
        </div>
      </article>
    `;
  }).join('');

  return `
    <section id="features" class="features-stack" aria-label="Product features">
      ${panels}
      <div class="panel panel-light">
        <div class="features-cta-bar">
          <div>
            <strong>Ready to wire your first routine?</strong>
            <span class="run-time"> ${esc(CONFIG.TRIAL_COPY)}</span>
          </div>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary-light" data-open-dialog="signup" data-cta-loc="features_end_primary">
              Start free
            </button>
            <button type="button" class="btn btn-secondary-light" data-open-dialog="demo" data-cta-loc="features_end_demo">
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderBeyond() {
  if (!CONFIG.SECTIONS.beyond) return '';
  return `
    <section id="beyond" class="panel panel-light" aria-labelledby="beyond-heading">
      <div class="panel-inner">
        <h2 id="beyond-heading" data-reveal>Beyond simple triggers</h2>
        <div class="beyond-grid">
          ${BEYOND_CARDS.map(
            (card) => `
            <article class="beyond-card" data-reveal>
              <div class="beyond-illustration">${getBeyondIsoSvg(card.id)}</div>
              <span class="beyond-caption">${esc(card.caption)}</span>
              <h3 class="beyond-card-title">${esc(card.title)}</h3>
              <p class="beyond-card-copy">${esc(card.description)}</p>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderIntegrations() {
  if (!CONFIG.SECTIONS.integrations) return '';
  const initial = INTEGRATIONS.items[0];

  return `
    <section id="integrations" class="panel panel-dark" aria-labelledby="integrations-heading">
      <div class="panel-inner">
        <div class="integrations-layout">
          <div class="integrations-col-copy" data-reveal>
            <h2 id="integrations-heading">${esc(INTEGRATIONS.title)}</h2>
            <p class="integrations-desc">${esc(INTEGRATIONS.description)}</p>

            <div class="orbit-inspector" data-orbit-inspector aria-live="polite">
              <div class="orbit-inspector-top">
                <span class="orbit-inspector-title" data-inspector-name>${esc(initial.label)}</span>
                <span class="orbit-inspector-mode" data-inspector-mode>${esc(initial.mode)}</span>
              </div>
              <div class="orbit-inspector-event mono" data-inspector-event>${esc(initial.event)}</div>
              <p class="orbit-inspector-note" data-inspector-note>${esc(initial.note)}</p>
            </div>

            <div class="integration-chips" role="group" aria-label="Supported connector categories">
              ${INTEGRATIONS.items
                .map(
                  (item, idx) => `
                <button
                  type="button"
                  class="integration-chip ${idx === 0 ? 'is-active' : ''}"
                  data-orbit-chip="${esc(item.id)}"
                >
                  ${getIntegrationGlyph(item.id)}
                  <span>${esc(item.label)}</span>
                </button>`
                )
                .join('')}
            </div>

            <div class="integrations-next">
              <button
                type="button"
                class="integrations-request-link"
                data-open-dialog="demo"
                data-cta-loc="integrations_request_connector"
              >
                Missing a tool? Request a connector &rarr;
              </button>
            </div>
          </div>

          <div class="orbit-stage" data-orbit-stage data-paused="false">
            <svg class="orbit-tracks-svg" viewBox="0 0 560 420" fill="none" aria-hidden="true">
              <line x1="280" y1="24" x2="280" y2="396" stroke="rgba(233,231,224,0.08)" stroke-width="1" />
              <line x1="24" y1="210" x2="536" y2="210" stroke="rgba(233,231,224,0.08)" stroke-width="1" />
              <ellipse cx="280" cy="210" rx="224" ry="138" stroke="rgba(233,231,224,0.18)" stroke-width="1.2" />
              <ellipse cx="280" cy="210" rx="138" ry="86" stroke="rgba(233,231,224,0.22)" stroke-width="1.2" stroke-dasharray="4 6" />
            </svg>

            <div class="orbit-core" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <polygon points="6,8.5 9.2,8.5 16,20.3 22.8,8.5 26,8.5 17.6,23.5 14.4,23.5" fill="#E9E7E0" />
                <rect x="13" y="9" width="6" height="6" rx="1" fill="#FF5A1F" />
              </svg>
            </div>

            ${INTEGRATIONS.items
              .map(
                (item, idx) => `
              <button
                type="button"
                class="orbit-node-btn ${idx === 0 ? 'is-active' : ''}"
                data-orbit-item="${esc(item.id)}"
                aria-label="${esc(item.label)}: ${esc(item.note)}"
                title="${esc(item.label)}"
              >
                ${getIntegrationGlyph(item.id)}
              </button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderStats() {
  if (!CONFIG.SECTIONS.stats) return '';
  return `
    <section id="stats" class="panel panel-light" aria-label="Key metrics">
      <div class="panel-inner">
        <div class="stats-grid">
          ${STATS.items
            .map(
              (s, idx) => `
            <div class="stat-cell stat-cell-${idx}" data-reveal>
              <div class="stat-num tabular" data-counter-target="${s.value}" data-counter-suffix="${esc(s.suffix)}">
                ${s.value}${esc(s.suffix)}
              </div>
              <p class="stat-label">${esc(s.label)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderStories() {
  if (!CONFIG.SECTIONS.stories) return '';
  return `
    <section id="stories" class="panel panel-light" aria-labelledby="stories-heading">
      <div class="panel-inner">
        <h2 id="stories-heading" data-reveal>${esc(STORIES.title)}</h2>
        <div class="stories-grid">
          ${STORIES.items
            .map(
              (item) => `
            <article class="story-card" data-reveal>
              <div class="story-visual">
                <div class="story-metric">${esc(item.metric)}</div>
                <div class="story-avatar" aria-hidden="true">${esc(item.initials)}</div>
              </div>
              <div class="story-body">
                <blockquote class="story-quote">${esc(item.quote)}</blockquote>
                <div class="story-meta">
                  <strong>${esc(item.author)}</strong> · ${esc(item.role)}, ${esc(item.company)}
                </div>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderTeams() {
  if (!CONFIG.SECTIONS.teams) return '';
  return `
    <section id="teams" class="panel panel-dark" aria-labelledby="teams-heading">
      <div class="panel-inner">
        <div class="teams-layout">
          <div class="teams-copy" data-reveal>
            <h2 id="teams-heading">${esc(TEAMS_DATA.title)}</h2>
            <p class="teams-desc">${esc(TEAMS_DATA.description)}</p>
            <div class="teams-pillars">
              <div class="teams-pillar"><span class="status-dot" aria-hidden="true"></span> Role-based permissions (Owner, Admin, Builder)</div>
              <div class="teams-pillar"><span class="status-dot" aria-hidden="true"></span> SAML single sign-on on Scale and Enterprise</div>
              <div class="teams-pillar"><span class="status-dot" aria-hidden="true"></span> Exportable workspace audit log</div>
            </div>
            <div>
              <button type="button" class="btn btn-primary-dark" data-open-dialog="signup" data-cta-loc="teams_cta">
                ${esc(TEAMS_DATA.ctaLabel)}
              </button>
            </div>
          </div>

          <div class="mockup-stage">
            <div class="mockup-window" data-mockup-tilt>
              <div class="window-chrome">
                <div class="window-dots" aria-hidden="true">
                  <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
                </div>
                <span class="window-title">workspace / members</span>
              </div>
              <div class="members-toolbar">
                <div class="role-filters" role="group" aria-label="Filter team members by role">
                  <button type="button" class="role-filter-btn" aria-pressed="true" data-role-filter="all">All (${TEAMS_DATA.members.length})</button>
                  <button type="button" class="role-filter-btn" aria-pressed="false" data-role-filter="Admin">Admins</button>
                  <button type="button" class="role-filter-btn" aria-pressed="false" data-role-filter="Builder">Builders</button>
                </div>
              </div>
              <div class="members-list" data-members-list>
                ${TEAMS_DATA.members
                  .map(
                    (m) => `
                  <div class="member-row" data-member-role="${esc(m.role)}">
                    <div>
                      <div class="member-name">${esc(m.name)}</div>
                      <div class="member-email">${esc(m.email)}</div>
                    </div>
                    <span class="member-role-badge ${m.role === 'Owner' ? 'is-owner' : ''}">${esc(m.role)}</span>
                    <span class="member-meta">${esc(m.scope)}</span>
                    <span class="member-meta">${esc(m.joined)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPricing() {
  if (!CONFIG.SECTIONS.pricing) return '';
  return `
    <section id="pricing" class="panel panel-light" aria-labelledby="pricing-heading">
      <div class="panel-inner">
        <div class="pricing-head" data-reveal>
          <h2 id="pricing-heading">${esc(PRICING.title)}</h2>
          <p class="pricing-sub">${esc(PRICING.subtitle)}</p>
          <div class="billing-toggle" role="group" aria-label="Billing interval">
            <button type="button" class="billing-btn" aria-pressed="true" data-billing="monthly">Monthly</button>
            <button type="button" class="billing-btn" aria-pressed="false" data-billing="yearly">
              Yearly <span class="billing-save">Save 20%</span>
            </button>
          </div>
        </div>

        <div class="pricing-grid">
          ${PRICING.plans
            .map(
              (plan) => `
            <article class="plan-card ${plan.recommended ? 'is-recommended' : ''}" data-reveal>
              <div class="plan-top">
                <h3 class="plan-name">${esc(plan.name)}</h3>
                ${plan.recommended ? `<span class="plan-tag">${esc(plan.recommendedLabel)}</span>` : ''}
              </div>
              <div class="plan-price-row">
                <span
                  class="plan-price tabular"
                  data-price-monthly="${esc(plan.monthlyPrice)}"
                  data-price-yearly="${esc(plan.yearlyPrice)}"
                >${esc(plan.monthlyPrice)}</span>
                <span class="plan-unit">${esc(plan.unit)}</span>
              </div>
              <p class="plan-summary">${esc(plan.summary)}</p>
              <button
                type="button"
                class="btn ${plan.recommended ? 'btn-primary-light' : 'btn-secondary-light'}"
                data-open-dialog="${esc(plan.ctaAction)}"
                data-cta-loc="pricing_${esc(plan.id)}"
              >
                ${esc(plan.ctaLabel)}
              </button>
              <ul class="plan-features">
                ${plan.items
                  .map(
                    (item) => `
                  <li class="plan-feature-item">
                    <svg class="plan-check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" />
                    </svg>
                    <span>${esc(item)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </article>`
            )
            .join('')}
        </div>

        <div class="enterprise-row" data-reveal>
          <div class="enterprise-info">
            <div class="plan-top">
              <h3 class="plan-name">${esc(PRICING.enterprise.name)}</h3>
              <span class="member-role-badge" style="color: var(--void); border-color: var(--line-light);">${esc(PRICING.enterprise.badge)}</span>
            </div>
            <p class="plan-summary">${esc(PRICING.enterprise.description)}</p>
          </div>
          <div class="enterprise-actions">
            <span class="plan-price">${esc(PRICING.enterprise.priceLabel)}</span>
            <button
              type="button"
              class="btn btn-primary-light"
              data-open-dialog="${esc(PRICING.enterprise.ctaAction)}"
              data-cta-loc="pricing_enterprise"
            >
              ${esc(PRICING.enterprise.ctaLabel)}
            </button>
          </div>
        </div>

        <div class="pricing-notes">
          <span>${esc(CONFIG.PRICING_NOTES.tax)}</span>
          <span>${esc(CONFIG.PRICING_NOTES.cancellation)}</span>
        </div>
      </div>
    </section>
  `;
}

function renderFaq() {
  if (!CONFIG.SECTIONS.faq) return '';
  return `
    <section id="faq" class="panel panel-light" aria-labelledby="faq-heading">
      <div class="panel-inner">
        <div class="faq-layout">
          <div class="faq-aside" data-reveal>
            <h2 id="faq-heading">Frequently asked questions</h2>
            <p class="plan-summary">Clear answers on trials, permissions, billing, and data handling.</p>
            <button type="button" class="faq-support-link" data-open-dialog="demo" data-cta-loc="faq_talk">
              Still unsure? Talk to us
            </button>
          </div>
          <div class="faq-list">
            ${FAQ_ITEMS.map(
              (item, idx) => `
              <div class="faq-item">
                <button
                  type="button"
                  class="faq-trigger"
                  aria-expanded="false"
                  aria-controls="faq-panel-${idx}"
                  id="faq-btn-${idx}"
                  data-faq-trigger="${idx}"
                >
                  <span>${esc(item.q)}</span>
                  <svg class="faq-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M9 3.5V14.5M3.5 9H14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" />
                  </svg>
                </button>
                <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}">
                  <div class="faq-panel-inner">
                    <p class="faq-answer">${esc(item.a)}</p>
                  </div>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderTestimonials() {
  if (!CONFIG.SECTIONS.testimonials) return '';
  return `
    <section id="testimonials" class="panel panel-light" aria-labelledby="testimonials-heading">
      <div class="panel-inner">
        <h2 id="testimonials-heading" data-reveal>${esc(TESTIMONIALS.title)}</h2>
        <div class="testimonials-grid">
          ${TESTIMONIALS.items
            .map(
              (t) => `
            <article class="testimonial-card" data-reveal>
              <p class="testimonial-quote">${esc(t.quote)}</p>
              <div class="testimonial-person">
                <div class="testimonial-initials" aria-hidden="true">${esc(t.initials)}</div>
                <div>
                  <div class="testimonial-name">${esc(t.name)}</div>
                  <div class="testimonial-role">${esc(t.role)}</div>
                </div>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderFinalCta() {
  if (!CONFIG.SECTIONS.cta) return '';
  return `
    <section id="cta" class="panel panel-dark quote-panel" aria-labelledby="final-cta-heading">
      <div class="final-cta-inner" data-reveal>
        <h2 id="final-cta-heading">Put routine handoffs on autopilot today.</h2>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary-dark" data-open-dialog="signup" data-cta-loc="final_primary">
            Start free
          </button>
          <button type="button" class="btn btn-secondary-dark" data-open-dialog="demo" data-cta-loc="final_demo">
            Book a demo
          </button>
        </div>
        <p class="hero-trust">${esc(CONFIG.TRIAL_COPY)}</p>
      </div>
      <div class="pixel-field-wrap" aria-hidden="true">
        <canvas class="pixel-field-canvas" data-pixel-field="cta"></canvas>
      </div>
    </section>
  `;
}

function renderFooter() {
  if (!CONFIG.SECTIONS.footer) return '';
  return `
    <footer id="footer" class="panel panel-carbon">
      <div class="panel-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#top" class="brand-link" aria-label="Vektor top">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="7" fill="#0B0C0D" />
                <path d="M7 9L14.5 23H17.5L25 9" stroke="#E9E7E0" stroke-width="2.5" stroke-linecap="square" />
                <rect x="13" y="10" width="6" height="6" rx="1" fill="#FF5A1F" />
              </svg>
              <span>${esc(CONFIG.PRODUCT_NAME)}</span>
            </a>
            <p class="footer-tagline">${esc(CONFIG.ONE_SENTENCE)}</p>
          </div>

          <div>
            <div class="footer-col-title">Product</div>
            <div class="footer-links">
              <a class="footer-link" href="#features">Features</a>
              <a class="footer-link" href="#integrations">Integrations</a>
              <a class="footer-link" href="#teams">Built for Teams</a>
              <a class="footer-link" href="#pricing">Pricing</a>
            </div>
          </div>

          <div>
            <div class="footer-col-title">Resources</div>
            <div class="footer-links">
              <a class="footer-link" href="#feature-04">CLI &amp; API</a>
              <a class="footer-link" href="#beyond">Scheduling &amp; Logs</a>
              <a class="footer-link" href="#stories">Customer Stories</a>
              <a class="footer-link" href="#faq">FAQ</a>
            </div>
          </div>

          <div>
            <div class="footer-col-title">Company</div>
            <div class="footer-links">
              <a class="footer-link" href="#testimonials">Operators</a>
              <a class="footer-link" href="mailto:${esc(CONFIG.CONTACT_EMAIL.value)}">Contact</a>
              <button type="button" class="footer-link" data-open-dialog="demo" data-cta-loc="footer_demo">Book a demo</button>
              <button type="button" class="footer-link" data-open-dialog="signup" data-cta-loc="footer_signup">Start free</button>
            </div>
          </div>

          <div>
            <div class="footer-col-title">Legal</div>
            <div class="footer-links">
              <a class="footer-link" href="/privacy/">Privacy Policy</a>
              <a class="footer-link" href="/terms/">Terms of Service</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${esc(CONFIG.STATUS_LINE.value)}</span>
          </div>
          <span>${esc(CONFIG.COPYRIGHT)}</span>
        </div>
      </div>
    </footer>
  `;
}

export function renderSections() {
  const mount = document.getElementById('sections-mount');
  if (!mount) return;
  mount.innerHTML = [
    renderLogos(),
    renderQuote(),
    renderFeatures(),
    renderBeyond(),
    renderIntegrations(),
    renderStats(),
    renderStories(),
    renderTeams(),
    renderPricing(),
    renderFaq(),
    renderTestimonials(),
    renderFinalCta(),
    renderFooter()
  ].join('');
}
