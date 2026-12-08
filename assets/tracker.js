// Transformation progress tracker.
// Renders every <div data-tracker="/data/....json"> on the page from one data file.
// data-variant="compact" renders a one-line summary (homepage); the default shows figures, bar and history.
(() => {
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = iso => { const d = new Date(iso + 'T12:00:00Z'); return isNaN(d) ? iso : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
  const pct = (from, to) => Math.round(((from - to) / from) * 1000) / 10;
  const one = n => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, '');
  function render(el, d) {
    const ms = (d.measurements || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const latest = ms[ms.length - 1];
    const u = esc(d.unit || '');
    const done = latest ? pct(d.baseline, latest.value) : 0;
    const goal = pct(d.baseline, d.target);
    const reached = latest && latest.value <= d.target;
    const compact = el.dataset.variant === 'compact';
    const width = v => Math.max(0, Math.min(100, (d.baseline - v) / d.baseline * 100));
    if (compact) {
      el.innerHTML = `
<p class="tracker-eyebrow">${esc(d.status || '')}</p>
<h2 class="tracker-title">${esc(d.title)}</h2>
<p class="tracker-line"><span class="tracker-num">${esc(d.baseline)} → ${latest ? esc(latest.value) : '–'}<small>${u}</small></span></p>
<p class="tracker-desc">${esc(d.description)} ${latest ? `${one(done)}% shorter at the ${esc(latest.stage.toLowerCase())}. ` : ''}Target: ${esc(d.target)} ${u}, ${reached ? 'reached' : 'not yet reached'}.</p>
<p class="tracker-meta">${latest ? `Last review: <b>${fmtDate(latest.date)}</b>.` : ''}</p>`;
      el.setAttribute('aria-busy', 'false');
      return;
    }
    el.innerHTML = `
<p class="tracker-eyebrow">${esc(d.status || '')}</p>
<h2 class="tracker-title">${esc(d.title)}</h2>
<p class="tracker-desc">${esc(d.description)}</p>
<dl class="tracker-figs">
  <div class="tracker-fig is-base"><dt>Original baseline</dt><dd><span class="tracker-num">${esc(d.baseline)}<small>${u}</small></span></dd></div>
  <div class="tracker-fig is-latest"><dt>Latest result${latest ? ', ' + esc(latest.stage.toLowerCase()) : ''}</dt><dd><span class="tracker-num">${latest ? esc(latest.value) : '–'}<small>${u}</small></span><span class="tracker-tag is-achieved">Achieved</span><span class="tracker-pct">${one(done)}% shorter than the baseline</span></dd></div>
  <div class="tracker-fig is-target"><dt>Target</dt><dd><span class="tracker-num">${esc(d.target)}<small>${u}</small></span><span class="tracker-tag ${reached ? 'is-achieved' : 'is-target'}">${reached ? 'Reached' : 'Not yet reached'}</span><span class="tracker-pct">${one(goal)}% shorter than the baseline</span></dd></div>
</dl>
<div aria-hidden="true">
  <div class="tracker-bar"><span class="done" style="width:${width(latest ? latest.value : d.baseline)}%"></span><span class="togo" style="left:${width(latest ? latest.value : d.baseline)}%;width:${Math.max(0, width(d.target) - width(latest ? latest.value : d.baseline))}%"></span></div>
  <div class="tracker-scale"><span>${esc(d.baseline)} ${u}</span><span>Target ${esc(d.target)} ${u}</span></div>
</div>
${latest && latest.summary ? `<p class="tracker-summary">${esc(latest.summary)}</p>` : ''}
<p class="tracker-meta">${latest ? `Last review: <b>${fmtDate(latest.date)}</b>, ${esc(latest.stage.toLowerCase())}. ` : ''}${esc(d.note || '')}</p>
${!compact && ms.length ? `<details class="tracker-history"><summary>Review history (${ms.length})</summary><table><thead><tr><th>Date</th><th>Review</th><th>Result</th><th>Change from baseline</th></tr></thead><tbody>${ms.map(m => `<tr><td>${fmtDate(m.date)}</td><td>${esc(m.stage)}</td><td>${esc(m.value)} ${u}</td><td>${one(pct(d.baseline, m.value))}% shorter</td></tr>`).join('')}</tbody></table></details>` : ''}`;
    el.setAttribute('aria-busy', 'false');
  }
  document.querySelectorAll('[data-tracker]').forEach(el => {
    el.setAttribute('aria-busy', 'true');
    fetch(el.dataset.tracker, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(d => render(el, d)).catch(() => { el.setAttribute('aria-busy', 'false'); });
  });
})();
