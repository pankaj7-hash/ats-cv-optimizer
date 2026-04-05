/**
 * Header.js — FIX B1: was "powered by Gemini", now correctly says "powered by Groq"
 */
export function Header() {
  return `
    <header class="header">
      <div class="wrap">
        <div class="header__inner">
          <div class="logo">
            <div class="logo__icon">⚡</div>
            <div class="logo__text">
              ATS Optimizer
              <span class="logo__sub">powered by Groq</span>
            </div>
          </div>
          <div class="free-pill">100% FREE</div>
        </div>
      </div>
    </header>`;
}
