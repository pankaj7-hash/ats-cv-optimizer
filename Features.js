/**
 * Features.js — Updated for Groq.
 */
const FEATURES = [
  { icon: '⚡', title: 'Fastest AI on the Planet',    desc: 'Groq LPU chips run Llama 3.3 70B at 750+ tokens/second — 10x faster than typical cloud APIs.' },
  { icon: '🔑', title: 'No Credit Card Ever',         desc: 'Groq free tier: 14,400 req/day on 8B, 1,000/day on 70B. No billing, no trial expiry, forever.' },
  { icon: '🔄', title: '3-Model Auto-Fallback',       desc: 'Llama 3.3 70B → Llama 3.1 70B → Llama 3.1 8B. If one hits quota, next model kicks in silently.' },
  { icon: '🔒', title: '100% Private',                desc: 'No backend server. Your CV goes directly from your browser to api.groq.com. Nothing is logged.' },
  { icon: '📊', title: 'Full ATS Analysis',           desc: 'ATS score, matched keywords, injected keywords, improvement count, changes summary, and tips.' },
  { icon: '💾', title: 'Save & Run Forever',          desc: 'Download the HTML file. Open in any browser, anytime — no install, no server needed.' },
];

export function Features() {
  return `
    <div class="features">
      <div class="features__title">Why Groq is the best free choice</div>
      <div class="features-grid">
        ${FEATURES.map(f => `
          <div class="feat-card">
            <div class="feat-card__icon">${f.icon}</div>
            <div class="feat-card__title">${f.title}</div>
            <div class="feat-card__desc">${f.desc}</div>
          </div>`).join('')}
      </div>
    </div>`;
}
