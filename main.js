/**
 * main.js
 * FIX B4: interval clearInterval moved to finally so it ALWAYS clears,
 *         even if renderResult() itself throws
 * FIX B7: updateReadyState() in finally correctly disables button if
 *         content was cleared while optimization was running
 */
import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';

import { Header }                                      from './components/Header.js';
import { Hero }                                        from './components/Hero.js';
import { ApiSetup, initApiSetup }                      from './components/ApiSetup.js';
import { InputPanel, initInputPanel, resetInputPanel } from './components/InputPanel.js';
import { ResultPanel, initResultPanel,
         renderResult, hideResult }                    from './components/ResultPanel.js';
import { Features }                                    from './components/Features.js';

import { optimizeCV, GROQ_MODELS } from './services/groqService.js';
import { getApiKey }               from './services/storageService.js';
import { $, sleep }                from './utils/dom.js';

const state = { apiConnected: false, cvText: '', jdText: '' };

const PROGRESS_MESSAGES = [
  'Analyzing job description keywords…',
  'Identifying locked fields to preserve…',
  'Mapping JD keywords to your experience…',
  'Rewriting bullets with Llama 3.3 70B…',
  'Updating skills section…',
  'Rewriting professional summary…',
  'Calculating ATS compatibility score…',
  'Finalizing — education & titles unchanged…',
];

function render() {
  document.getElementById('app').innerHTML = `
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    ${Header()}
    <main class="wrap">
      ${Hero()}
      ${ApiSetup()}
      ${InputPanel()}
      <div class="error-box" id="error-box"></div>
      <div class="action-bar">
        <button class="btn btn--optimize" id="btn-optimize" disabled>
          <span class="shine"></span>⚡ Optimize My CV — Free
        </button>
        <button class="btn btn--ghost" id="btn-clear">Clear All</button>
        <span class="status-msg" id="status-msg">Connect your free Groq key to start</span>
      </div>
      <div class="progress" id="progress">
        <div class="progress__top">
          <div class="spinner"></div>
          <span class="progress__msg" id="progress-msg">${PROGRESS_MESSAGES[0]}</span>
        </div>
        <div class="progress__track">
          <div class="progress__fill" id="progress-fill"></div>
        </div>
      </div>
      ${ResultPanel()}
      ${Features()}
    </main>
    <footer class="footer">
      <div class="wrap">
        <p>
          ATS CV Optimizer — powered by Groq + Llama 3.3 70B. Runs locally in your browser.<br/>
          CV data goes directly to <strong>api.groq.com</strong> — no backend, nothing stored.<br/>
          <a href="https://console.groq.com/keys" target="_blank" rel="noopener">Get your free Groq API key →</a>
        </p>
      </div>
    </footer>`;
}

function init() {
  render();
  initApiSetup({
    onStatusChange: (connected) => {
      state.apiConnected = connected;
      updateReadyState();
    },
  });
  initInputPanel({
    onCVChange: (text) => { state.cvText = text; updateReadyState(); },
    onJDChange: (text) => { state.jdText = text; updateReadyState(); },
  });
  initResultPanel();
  $('#btn-optimize').addEventListener('click', runOptimize);
  $('#btn-clear').addEventListener('click', () => {
    state.cvText = '';
    state.jdText = '';
    resetInputPanel();
    hideResult();
    hideError();
    hideProgress();
    updateReadyState();
  });
}

function updateReadyState() {
  const hasKey = state.apiConnected || !!getApiKey();
  const hasCV  = state.cvText.length > 50;
  const hasJD  = state.jdText.length > 50;
  const ready  = hasKey && hasCV && hasJD;
  $('#btn-optimize').disabled = !ready;
  $('#status-msg').textContent =
    !hasKey ? 'Connect your free Groq key to start' :
    !hasCV  ? 'Add your CV to continue' :
    !hasJD  ? 'Paste a job description to continue' :
              '✓ Ready — click to optimize!';
}

async function runOptimize() {
  const key = getApiKey();
  const cv  = state.cvText;
  const jd  = state.jdText;
  if (!key || !cv || !jd) return;

  hideError();
  hideResult();
  $('#btn-optimize').disabled = true;
  showProgress();

  let step = 0;
  // FIX B4: declare interval outside try so finally can always clear it
  let interval = null;
  interval = setInterval(() => {
    step = (step + 1) % PROGRESS_MESSAGES.length;
    $('#progress-msg').textContent = PROGRESS_MESSAGES[step];
    $('#progress-fill').style.width = Math.min(88, (step / PROGRESS_MESSAGES.length) * 100) + '%';
  }, 2000);

  try {
    const result = await optimizeCV(key, cv, jd, (modelId) => {
      const m = GROQ_MODELS.find(x => x.id === modelId);
      $('#progress-msg').textContent = `Using ${m?.label || modelId}…`;
    });

    $('#progress-fill').style.width = '100%';
    await sleep(300);
    hideProgress();
    renderResult(result);

  } catch (err) {
    hideProgress();
    let msg = err.message;
    if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('Load failed')) {
      msg = 'Network error — check your internet connection and that your API key is correct.';
    }
    showError(msg);

  } finally {
    // FIX B4: always clear the interval, even if renderResult() throws
    if (interval) clearInterval(interval);
    // FIX B7: re-check state — if user cleared while optimizing, keep button disabled
    $('#btn-optimize').disabled = false;
    updateReadyState();
  }
}

const RATE_LIMIT_PHRASES = ['rate limit', 'quota', 'console.groq.com/settings', 'all 3 groq'];

function showProgress() {
  $('#progress').classList.add('progress--show');
  $('#progress-fill').style.width = '4%';
  $('#progress-msg').textContent  = PROGRESS_MESSAGES[0];
}
function hideProgress() { $('#progress').classList.remove('progress--show'); }

function showError(msg) {
  const el = $('#error-box');
  const isRateLimit = RATE_LIMIT_PHRASES.some(p => msg.toLowerCase().includes(p));
  if (isRateLimit) {
    el.innerHTML = `${msg} &nbsp;<a href="https://console.groq.com/settings/limits" target="_blank" rel="noopener" style="color:var(--red);text-decoration:underline;font-weight:500">Check limits →</a>`;
  } else {
    el.textContent = msg;
  }
  el.classList.add('error-box--show');
}
function hideError() { $('#error-box').classList.remove('error-box--show'); }

init();
