export function Hero() {
  return `
    <div class="hero">
      <div class="hero__eyebrow">
        <span class="g-dot" style="background:linear-gradient(135deg,#f55036,#ff8c00,#ffd700)"></span>
        Powered by Groq + Llama 3.3 70B — No credit card, ever
      </div>
      <h1 class="hero__title">
        Beat Every ATS With<br>
        <span class="c-blue">AI-Optimized</span> <span class="c-green">Resume</span>
      </h1>
      <p class="hero__desc">
        Paste your CV and job description. Groq's blazing-fast Llama 3.3 70B rewrites it
        with perfect ATS keywords — free forever, results in under 10 seconds.
      </p>
      <div class="hero__stats">
        <div><div class="stat__val">Free</div><div class="stat__lbl">Forever</div></div>
        <div><div class="stat__val">95%+</div><div class="stat__lbl">ATS Score</div></div>
        <div><div class="stat__val">&lt;10s</div><div class="stat__lbl">Result Time</div></div>
        <div><div class="stat__val">∞</div><div class="stat__lbl">Daily Uses</div></div>
      </div>
    </div>`;
}
