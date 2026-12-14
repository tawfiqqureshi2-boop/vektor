import { FEATURES } from '../content/features.js';

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function initMockups() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Feature 01: Toggle switches
  const f1 = FEATURES[0];
  const toggles = Array.from(document.querySelectorAll('[data-conn-toggle]'));
  const countEl = document.querySelector('[data-conn-count]');
  if (toggles.length && f1) {
    const syncCount = () => {
      const active = toggles.filter((b) => b.getAttribute('aria-checked') === 'true').length;
      if (countEl) countEl.textContent = `${active} of ${toggles.length} active`;
    };
    toggles.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-conn-toggle');
        const next = btn.getAttribute('aria-checked') !== 'true';
        btn.setAttribute('aria-checked', next ? 'true' : 'false');
        const rowEl = document.querySelector(`[data-conn-row="${id}"]`);
        if (rowEl) rowEl.classList.toggle('is-active', next);
        const stateEl = document.querySelector(`[data-conn-state-for="${id}"]`);
        const meta = f1.connectors.find((c) => c.id === id);
        if (stateEl && meta) {
          stateEl.textContent = `${next ? 'ACTIVE' : 'PAUSED'} · ${meta.latency}`;
          stateEl.classList.toggle('is-ok', next);
        }
        syncCount();
      });
    });
  }

  // Feature 02: Presets + Simulate plan
  const f2 = FEATURES[1];
  const presetBtns = Array.from(document.querySelectorAll('[data-preset-id]'));
  const promptEl = document.querySelector('[data-preset-prompt]');
  const stepsEl = document.querySelector('[data-preset-steps]');
  const runPlanBtn = document.querySelector('[data-run-plan]');

  const renderSteps = (steps) => {
    if (!stepsEl) return;
    stepsEl.innerHTML = steps
      .map(
        (s, idx) => `
      <div class="plan-step plan-step-${idx % 4}">
        <div class="plan-step-head">
          <span class="plan-step-verb">${esc(s.index)} ${esc(s.verb)}</span>
          <span>${esc(s.target)}</span>
        </div>
        <div class="plan-step-detail">${esc(s.detail)}</div>
      </div>`
      )
      .join('');
  };

  if (presetBtns.length && f2) {
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-preset-id');
        const preset = f2.presets.find((p) => p.id === id);
        if (!preset) return;
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        if (promptEl) promptEl.textContent = preset.prompt;
        renderSteps(preset.steps);
      });
    });

    runPlanBtn?.addEventListener('click', () => {
      if (!stepsEl) return;
      const cards = Array.from(stepsEl.querySelectorAll('.plan-step'));
      runPlanBtn.textContent = 'Simulating...';
      cards.forEach((card, i) => {
        window.setTimeout(
          () => {
            card.style.borderColor = 'var(--signal-ink)';
            window.setTimeout(() => {
              card.style.borderColor = '';
              if (i === cards.length - 1) runPlanBtn.textContent = 'Plan verified';
            }, 340);
          },
          reduced ? 0 : i * 160
        );
      });
    });
  }

  // Feature 03: Run History selection + Replay
  const f3 = FEATURES[2];
  const runRows = Array.from(document.querySelectorAll('[data-run-id]'));
  const runTitle = document.querySelector('[data-run-title]');
  const runMeta = document.querySelector('[data-run-meta]');
  const runHeaders = document.querySelector('[data-run-headers]');
  const runBody = document.querySelector('[data-run-body]');
  const replayBtn = document.querySelector('[data-run-replay]');

  if (runRows.length && f3) {
    let activeRun = f3.runs[0];
    runRows.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-run-id');
        const run = f3.runs.find((r) => r.id === id);
        if (!run) return;
        activeRun = run;
        runRows.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
        if (runTitle) runTitle.textContent = `${run.method} ${run.route}`;
        if (runMeta) runMeta.textContent = `${run.source} · ${run.duration}`;
        if (runHeaders) {
          runHeaders.innerHTML = Object.entries(run.headers)
            .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
            .join('');
        }
        if (runBody) runBody.textContent = run.body;
        if (replayBtn) replayBtn.textContent = 'Replay run';
      });
    });

    replayBtn?.addEventListener('click', () => {
      replayBtn.textContent = `Replayed ${activeRun.id}`;
    });
  }

  // Feature 04: CLI / API Terminal with one-time typing on entry
  const f4 = FEATURES[3];
  const cmdBtns = Array.from(document.querySelectorAll('[data-cmd-id]'));
  const screen = document.querySelector('[data-terminal-screen]');
  if (cmdBtns.length && screen && f4) {
    let timerIds = [];
    const clearTimers = () => {
      timerIds.forEach((t) => window.clearTimeout(t));
      timerIds = [];
    };

    const showLinesInstant = (lines) => {
      clearTimers();
      screen.innerHTML = lines
        .map((line) => `<div class="term-line-${esc(line.type)}">${esc(line.text)}</div>`)
        .join('');
    };

    const typeLinesOnce = (lines) => {
      if (reduced) {
        showLinesInstant(lines);
        return;
      }
      clearTimers();
      screen.innerHTML = '';
      let delay = 0;
      lines.forEach((line) => {
        const row = document.createElement('div');
        row.className = `term-line-${line.type}`;
        screen.appendChild(row);
        if (line.type === 'prompt') {
          const chars = line.text.split('');
          chars.forEach((ch, ci) => {
            timerIds.push(
              window.setTimeout(() => {
                row.textContent += ch;
              }, delay + ci * 14)
            );
          });
          delay += chars.length * 14 + 140;
        } else {
          timerIds.push(
            window.setTimeout(() => {
              row.textContent = line.text;
            }, delay)
          );
          delay += 180;
        }
      });
    };

    let hasTypedOnEntry = false;
    if ('IntersectionObserver' in window && !reduced) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !hasTypedOnEntry) {
            hasTypedOnEntry = true;
            typeLinesOnce(f4.commands[0].lines);
            io.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      io.observe(screen);
    }

    cmdBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cmd-id');
        const cmd = f4.commands.find((c) => c.id === id);
        if (!cmd) return;
        cmdBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        hasTypedOnEntry = true;
        showLinesInstant(cmd.lines);
      });
    });
  }

  // Built for Teams: Role Filter
  const roleBtns = Array.from(document.querySelectorAll('[data-role-filter]'));
  const memberRows = Array.from(document.querySelectorAll('[data-member-role]'));
  if (roleBtns.length && memberRows.length) {
    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-role-filter');
        roleBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        memberRows.forEach((row) => {
          const role = row.getAttribute('data-member-role');
          row.hidden = filter !== 'all' && role !== filter;
        });
      });
    });
  }
}
