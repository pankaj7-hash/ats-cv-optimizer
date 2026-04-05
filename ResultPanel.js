/**
 * ResultPanel.js
 * FIX B2: SVG dial gradient 100% stop changed from blue #1a8cff to orange #ff6b35
 * FIX B5: clipboard.writeText() now has .catch() handler for HTTP environments
 */

import { $, $$, esc } from '../utils/dom.js';
import { downloadTXT, downloadMD } from '../utils/download.js';

let _result = null;

export function ResultPanel() {
  return `
    <div class="result-panel" id="result-panel">
      <div class="result-panel__header">
        <div class="result-panel__title">⚡ Your ATS-Optimized CV</div>
        <div class="dial-wrap">
          <svg class="dial-svg" width="56" height="56" viewBox="0 0 56 56">
            <circle class="dial-bg" cx="28" cy="28" r="23"/>
            <circle class="dial-fill" id="dial-circle" cx="28" cy="28" r="23"
              stroke="url(#dialGrad)" stroke-dasharray="144.5" stroke-dashoffset="144.5"/>
            <defs>
              <linearGradient id="dialGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stop-color="#00e676"/>
                <stop offset="100%" stop-color="#ff6b35"/>
              </linearGradient>
            </defs>
          </svg>
          <div>
            <div class="dial-pct" id="dial-pct">—</div>
            <div class="dial-lbl">ATS Score</div>
          </div>
        </div>
      </div>

      <div class="metrics-row">
        <div class="metric">
          <div class="metric__val metric__val--green"  id="m-score">—</div>
          <div class="metric__lbl">ATS Score</div>
        </div>
        <div class="metric">
          <div class="metric__val metric__val--blue"   id="m-matched">—</div>
          <div class="metric__lbl">Keywords Matched</div>
        </div>
        <div class="metric">
          <div class="metric__val metric__val--amber"  id="m-added">—</div>
          <div class="metric__lbl">Keywords Added</div>
        </div>
        <div class="metric">
          <div class="metric__val metric__val--purple" id="m-improvements">—</div>
          <div class="metric__lbl">Improvements</div>
        </div>
      </div>

      <div class="tabs" id="result-tabs">
        <button class="tab-btn tab-btn--active" data-tab="cv">Optimized CV</button>
        <button class="tab-btn" data-tab="keywords">Keywords</button>
        <button class="tab-btn" data-tab="changes">Changes Made</button>
        <button class="tab-btn" data-tab="tips">Pro Tips</button>
      </div>

      <div class="tab-pane tab-pane--active" id="tab-cv">
        <div class="cv-output" id="cv-output"></div>
      </div>
      <div class="tab-pane" id="tab-keywords">
        <div class="kw-pane" id="kw-pane"></div>
      </div>
      <div class="tab-pane" id="tab-changes">
        <div class="changes-pane" id="changes-pane"></div>
      </div>
      <div class="tab-pane" id="tab-tips">
        <div class="tips-pane" id="tips-pane"></div>
      </div>

      <div class="result-panel__footer">
        <button class="btn--dl"               id="btn-dl-txt">⬇ Download .txt</button>
        <button class="btn--dl btn--dl--green" id="btn-dl-md">⬇ Download .md</button>
        <button class="btn--copy"             id="btn-copy-cv">⎘ Copy Text</button>
      </div>
    </div>`;
}

export function initResultPanel() {
  $('#result-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    $$('.tab-btn').forEach(b  => b.classList.remove('tab-btn--active'));
    $$('.tab-pane').forEach(p => p.classList.remove('tab-pane--active'));
    btn.classList.add('tab-btn--active');
    $(`#tab-${btn.dataset.tab}`).classList.add('tab-pane--active');
  });

  $('#btn-dl-txt').addEventListener('click', () => {
    if (_result?.optimized_cv) downloadTXT(_result.optimized_cv);
  });
  $('#btn-dl-md').addEventListener('click', () => {
    if (_result?.optimized_cv) downloadMD(_result.optimized_cv);
  });

  // FIX B5: added .catch() for HTTP / non-secure contexts
  $('#btn-copy-cv').addEventListener('click', () => {
    if (!_result?.optimized_cv) return;
    const btn = $('#btn-copy-cv');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(_result.optimized_cv)
        .then(() => {
          btn.textContent = '✓ Copied!';
          setTimeout(() => (btn.textContent = '⎘ Copy Text'), 1600);
        })
        .catch(() => fallbackCopy(_result.optimized_cv, btn));
    } else {
      fallbackCopy(_result.optimized_cv, btn);
    }
  });
}

// FIX B5: textarea-based fallback for HTTP / older browsers
function fallbackCopy(text, btn) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    btn.textContent = '✓ Copied!';
  } catch {
    btn.textContent = '✗ Copy failed';
  }
  document.body.removeChild(ta);
  setTimeout(() => (btn.textContent = '⎘ Copy Text'), 1600);
}

export function renderResult(data) {
  _result = data;
  const score = data.ats_score || 95;

  $('#dial-pct').textContent = score + '%';
  setTimeout(() => {
    $('#dial-circle').style.strokeDashoffset = 144.5 - (score / 100) * 144.5;
  }, 150);

  $('#m-score').textContent        = score + '%';
  $('#m-matched').textContent      = (data.keywords_matched || []).length;
  $('#m-added').textContent        = (data.keywords_added   || []).length;
  $('#m-improvements').textContent = data.improvements_count || '—';

  $('#cv-output').textContent = data.optimized_cv || '';

  const matched = (data.keywords_matched || [])
    .map(k => `<span class="chip chip--matched">${esc(k)}</span>`).join('');
  const added = (data.keywords_added || [])
    .map(k => `<span class="chip chip--added">${esc(k)}</span>`).join('');

  $('#kw-pane').innerHTML =
    `<div class="kw-head">✓ Already in your CV (${(data.keywords_matched||[]).length})</div>
     <div class="chips">${matched || '<span style="color:var(--text3);font-size:13px">None detected</span>'}</div>
     <div class="kw-head" style="margin-top:18px">✦ Injected from job description (${(data.keywords_added||[]).length})</div>
     <div class="chips">${added || '<span style="color:var(--text3);font-size:13px">None added</span>'}</div>`;

  $('#changes-pane').textContent = data.summary_of_changes || 'No summary provided.';

  $('#tips-pane').innerHTML = (data.tips || []).map((t, i) => `
    <div class="tip-row">
      <div class="tip-num">${i + 1}</div>
      <div class="tip-body">${esc(t)}</div>
    </div>`).join('');

  $$('.tab-btn').forEach(b  => b.classList.remove('tab-btn--active'));
  $$('.tab-pane').forEach(p => p.classList.remove('tab-pane--active'));
  $('[data-tab="cv"]').classList.add('tab-btn--active');
  $('#tab-cv').classList.add('tab-pane--active');

  $('#result-panel').classList.add('result-panel--show');
  setTimeout(() => $('#result-panel').scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}

export function hideResult() {
  _result = null;
  $('#result-panel').classList.remove('result-panel--show');
}
