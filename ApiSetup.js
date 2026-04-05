/**
 * ApiSetup.js — Groq API key connection card.
 */
import { $, toggleClass }                    from '../utils/dom.js';
import { saveApiKey, clearApiKey, getApiKey } from '../services/storageService.js';
import { GROQ_MODELS }                       from '../services/groqService.js';

export function ApiSetup() {
  return `
    <div class="setup-card" id="setup-card">
      <div class="setup-card__top">
        <div class="setup-card__icon" style="background:linear-gradient(135deg,#f55036,#ff8c00)">⚡</div>
        <div class="setup-card__texts">
          <div class="setup-card__title">Connect Groq — Fastest Free AI, No Credit Card</div>
          <div class="setup-card__sub">14,400 free requests/day · Llama 3.3 70B quality · Auto-fallback across ${GROQ_MODELS.length} models</div>
        </div>
      </div>
      <div class="setup-card__body">
        <div class="setup-steps">
          <div class="setup-step">
            <div class="setup-step__num">Step 1</div>
            <div class="setup-step__title">Go to Groq Console</div>
            <div class="setup-step__desc">
              Visit <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>
              and sign up free with Google or email. No credit card.
            </div>
          </div>
          <div class="setup-step">
            <div class="setup-step__num">Step 2</div>
            <div class="setup-step__title">Create API Key</div>
            <div class="setup-step__desc">
              Click "Create API Key", give it a name, copy the key (starts with <strong>gsk_</strong>).
            </div>
          </div>
          <div class="setup-step">
            <div class="setup-step__num">Step 3</div>
            <div class="setup-step__title">Paste Below</div>
            <div class="setup-step__desc">
              Saved in your browser only. Direct calls to Groq's API — no backend, nothing logged.
            </div>
          </div>
        </div>

        <div id="key-input-section">
          <div class="key-row">
            <input type="password" class="key-input" id="api-key-input"
              placeholder="gsk_..." autocomplete="off" />
            <button class="btn btn--primary" id="btn-save-key">Save Key →</button>
          </div>
          <p class="key-note">
            Key stored in browser localStorage only. Calls go directly to
            <strong>api.groq.com</strong>. This app has no backend.
          </p>
        </div>

        <div class="connected-row" id="connected-row">
          <div class="connected-info">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="9" fill="rgba(0,230,118,0.2)"/>
              <path d="M5.5 9l2.5 2.5 5-5" stroke="#00e676" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Groq connected — Llama 3.3 70B ready, ${GROQ_MODELS.length}-model auto-fallback!
          </div>
          <button class="btn--change" id="btn-change-key">Change Key</button>
        </div>
      </div>
    </div>`;
}

export function initApiSetup({ onStatusChange }) {
  const btnSave   = $('#btn-save-key');
  const btnChange = $('#btn-change-key');
  const input     = $('#api-key-input');

  const saved = getApiKey();
  if (saved) { input.value = saved; setConnected(true); onStatusChange(true); }

  btnSave.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val.startsWith('gsk_') || val.length < 30) {
      showInputError('Please enter a valid Groq API key (starts with "gsk_").');
      return;
    }
    saveApiKey(val);
    setConnected(true);
    onStatusChange(true);
  });

  btnChange.addEventListener('click', () => {
    clearApiKey();
    input.value = '';
    setConnected(false);
    onStatusChange(false);
  });

  input.addEventListener('keydown', e => { if (e.key === 'Enter') btnSave.click(); });
  input.addEventListener('input',   () => { input.style.borderColor = ''; });
}

function setConnected(c) {
  toggleClass($('#setup-card'),    'setup-card--connected', c);
  toggleClass($('#connected-row'), 'connected-row--show',   c);
  $('#key-input-section').style.display = c ? 'none' : 'block';
}

function showInputError(msg) {
  const input = $('#api-key-input');
  input.style.borderColor = 'var(--red)';
  input.focus();
  let el = $('#key-error');
  if (!el) {
    el = document.createElement('p');
    el.id = 'key-error';
    el.style.cssText = 'color:var(--red);font-size:12px;margin-top:8px;';
    input.parentElement.insertAdjacentElement('afterend', el);
  }
  el.textContent = msg;
  setTimeout(() => { el.textContent = ''; input.style.borderColor = ''; }, 4000);
}
