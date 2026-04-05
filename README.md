ATS CV Optimizer ⚡
> Free, unlimited ATS resume optimizer powered by **Groq + Llama 3.3 70B**. Surgically rewrites your CV's bullets, summary, and skills with job description keywords — while keeping your name, contact info, job titles, company names, dates, and education exactly as they are.
![Powered by Groq](https://img.shields.io/badge/Powered%20by-Groq%20%2B%20Llama%203.3%2070B-ff6b35?style=for-the-badge)
![Free Forever](https://img.shields.io/badge/Free-Forever-00e676?style=for-the-badge)
![No Credit Card](https://img.shields.io/badge/No%20Credit%20Card-Required-4fc3f7?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-ffa040?style=for-the-badge)
---
What it does
Paste your existing CV and a job description. The AI analyzes the JD, extracts every keyword, skill, and phrase, then surgically updates only the parts that improve your ATS score — without changing anything factual or structural about your CV.
✦ What gets changed
Professional Summary — rewritten to mirror the JD's language and target role
Skills / Technical Skills section — missing JD keywords added, section reorganized for relevance
Bullet points under each job role — rewritten with JD terminology, strong action verbs, and quantified results
Project descriptions — reframed using JD language
🔒 What stays exactly the same
Your full name, phone, email, LinkedIn URL, GitHub URL
All job titles — copied verbatim
All company / organization names — copied verbatim
All employment dates and durations — copied verbatim
The entire Education section — word-for-word unchanged
---
Demo
```
Input:  Your existing CV  +  Any job description
Output: ATS-optimized CV with 95%+ score in under 10 seconds
```
Result panel includes:
ATS score with animated dial
Keywords already in your CV (green chips)
New keywords injected from JD (orange chips)
Total improvements count
Summary of changes made
3 actionable pro tips
Download as `.txt` or `.md`
---
Tech stack
Layer	Technology
Frontend	Vanilla JS (ES Modules), Vite 5
AI Model	Llama 3.3 70B via Groq API
Styling	Pure CSS with CSS custom properties
Build tool	Vite
Deployment	Any static host (Netlify, Vercel, GitHub Pages)
---
Getting started
Prerequisites
Node.js v18 or higher
A free Groq API key — no credit card required
Installation
```bash
# 1. Clone the repository
git clone https://github.com/your-username/ats-cv-optimizer.git

# 2. Navigate into the project
cd ats-cv-optimizer

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```
The app opens at http://localhost:3000
Get your free Groq API key
Go to console.groq.com/keys
Sign up with Google or email — no credit card needed
Click "Create API Key"
Copy the key (starts with `gsk_...`)
Paste it into the app and click Save Key →
Your key is saved in browser `localStorage` — you only need to do this once.
---
Project structure
```
ats-cv-optimizer/
├── index.html                    # App entry point
├── vite.config.js                # Vite dev server config (port 3000)
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.js                   # App bootstrap — renders & wires all components
    │
    ├── components/
    │   ├── Header.js             # Sticky top nav bar
    │   ├── Hero.js               # Headline, eyebrow, and stats strip
    │   ├── ApiSetup.js           # Groq API key connection card (3-step guide)
    │   ├── InputPanel.js         # CV upload/paste + JD textarea
    │   ├── ResultPanel.js        # Score dial, metrics, tabs, download buttons
    │   └── Features.js           # "Why Groq" features grid section
    │
    ├── services/
    │   ├── groqService.js        # Groq API calls, prompt, model fallback chain
    │   └── storageService.js     # localStorage wrapper for API key
    │
    ├── utils/
    │   ├── dom.js                # Tiny DOM helpers ($, $$, esc, toggleClass, sleep)
    │   ├── download.js           # Browser file download helpers (.txt, .md)
    │   └── fileReader.js         # File upload & text extraction (TXT, DOCX, PDF)
    │
    └── styles/
        ├── variables.css         # Design tokens — all colors, fonts, radii
        ├── base.css              # Reset, body, orbs, grid background
        └── components.css        # All component styles
```
---
How it works
```
User pastes CV + Job Description
        │
        ▼
groqService.buildUserPrompt()
  Strict surgical prompt with two sections:
  - NEVER CHANGE list  →  name, contact, titles, dates, education
  - ONLY CHANGE list   →  summary, skills, bullets, project descriptions
        │
        ▼
Groq API — Llama 3.3 70B
  Temperature: 0.3  (deterministic, rule-following)
  Max tokens:  4096 (safe for all 3 free models)
  System role: forces pure JSON response
        │
        ▼
parseResponse()
  Strips accidental markdown fences
  Extracts and parses JSON safely
        │
        ▼
renderResult()
  Animates ATS score dial
  Populates 4 tabs: CV · Keywords · Changes · Tips
  Ready to copy or download
```
Model fallback chain
If one model hits its free-tier rate limit, the app automatically tries the next:
```
1. llama-3.3-70b-versatile   ←  best quality   (1,000 req/day)
         │ quota hit
         ▼
2. llama-3.1-70b-versatile   ←  fallback        (1,000 req/day)
         │ quota hit
         ▼
3. llama-3.1-8b-instant      ←  high-volume     (14,400 req/day)
```
---
Groq free tier limits
Model	Requests/day	Tokens/min	Notes
llama-3.3-70b-versatile	1,000	6,000	Best quality, used first
llama-3.1-70b-versatile	1,000	6,000	Reliable fallback
llama-3.1-8b-instant	14,400	30,000	High-volume last resort
All limits reset daily. No credit card required. No expiry on the free tier.
---
Available scripts
```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production → /dist folder
npm run preview  # Preview the production build locally
```
---
Deployment
Build and deploy the `/dist` folder to any static host:
```bash
npm run build
```
Host	How to deploy
Netlify	Drag and drop `/dist` at netlify.com/drop
Vercel	Run `npx vercel --prod` in the project root
GitHub Pages	Push `/dist` contents to the `gh-pages` branch
Any web server	Upload everything inside `/dist`
> No backend required. The app makes direct browser-to-API calls to `api.groq.com` — deploy it anywhere that serves static files.
---
Customization
What to change	File	What to edit
AI models / fallback order	`src/services/groqService.js`	`GROQ_MODELS` array
Optimization prompt	`src/services/groqService.js`	`buildUserPrompt()` function
Locked fields list	`src/services/groqService.js`	`NEVER CHANGE` section in prompt
Color theme	`src/styles/variables.css`	CSS custom properties in `:root`
Progress messages	`src/main.js`	`PROGRESS_MESSAGES` array
Features section	`src/components/Features.js`	`FEATURES` array
Dev server port	`vite.config.js`	`server.port` value
---
Privacy & security
Your API key is stored only in your browser's `localStorage`
All API calls go directly from your browser to `api.groq.com`
This app has no backend server — nothing is logged, stored, or proxied anywhere
Your CV content is sent only to Groq for processing and is not retained by this app
See Groq's privacy policy for details on how they handle API request data.
---
Troubleshooting
Problem	Solution
`npm: command not found`	Install Node.js from nodejs.org
`Cannot find module`	Run `npm install` again
Port 3000 already in use	Change `port: 3000` to `port: 3001` in `vite.config.js`
Blank page in browser	Hard refresh: `Ctrl+Shift+R` (Win) / `Cmd+Shift+R` (Mac)
API key not saving	Ensure it starts with `gsk_` and is at least 30 characters long
"All 3 models hit rate limit"	Wait 1–2 minutes and retry, or check console.groq.com/settings/limits
PDF not loading correctly	PDFs are read as text in-browser — paste the CV text manually for best results
Education section was changed	The prompt instructs the model to preserve it — retry if this happens (rare model nondeterminism)
npm audit shows vulnerabilities	The 2 moderate vulnerabilities are in Vite's dev server only — they don't affect your app or its users
---
Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.
```bash
# 1. Fork the repo and clone your fork
git clone https://github.com/your-username/ats-cv-optimizer.git

# 2. Create a feature branch
git checkout -b feature/your-feature-name

# 3. Make your changes, then commit
git commit -m "feat: describe your change"

# 4. Push and open a pull request
git push origin feature/your-feature-name
```
---
License
MIT — see LICENSE for full text.
---
Acknowledgements
Groq — fastest free LLM inference API
Meta AI — Llama 3.3 70B open-source model
Vite — lightning-fast frontend build tool
---
<p align="center">
  Built with ⚡ &nbsp;|&nbsp;
  <a href="https://console.groq.com/keys">Get free Groq API key</a> &nbsp;|&nbsp;
  <a href="https://github.com/your-username/ats-cv-optimizer/issues">Report a bug</a>
</p>
---
👨‍💻 Author

Dr. Pankaj Mahure Gen AI Engineer | AI Developer | Data Scientist

⭐ Support

If you like this project:

Star ⭐ the repository Fork 🍴 the repository Contribute 👨‍💻