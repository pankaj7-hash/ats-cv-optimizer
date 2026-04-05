/**
 * groqService.js
 *
 * FIX P1/P2/P3: New surgical prompt — only updates bullets, summary, skills
 *   LOCKED (never changed): name, phone, email, linkedin, github,
 *                           job titles, org names, dates, education section
 *   CHANGED: professional summary, skills section, bullet points under each role
 */

const GROQ_BASE = 'https://api.groq.com/openai/v1/chat/completions';

export const GROQ_MODELS = [
  { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B (best quality)' },
  { id: 'llama-3.1-70b-versatile', label: 'Llama 3.1 70B (fallback)'    },
  { id: 'llama-3.1-8b-instant',    label: 'Llama 3.1 8B (fast fallback)' },
];

const SYSTEM_PROMPT =
  `You are an expert ATS resume optimizer. You ALWAYS respond with a single valid JSON object ` +
  `and absolutely nothing else — no markdown, no code fences, no explanation, no text before ` +
  `or after the JSON. Your entire response must be parseable by JSON.parse().`;

// FIX P1, P2, P3 — surgical prompt with explicit locked fields
function buildUserPrompt(cv, jd) {
  return `You are a surgical ATS resume optimizer. Your job is to improve this CV's ATS score by \
targeting ONLY the content that can be changed to match the job description.

CANDIDATE CV:
${cv}

TARGET JOB DESCRIPTION:
${jd}

=== STRICT RULES — READ CAREFULLY ===

NEVER CHANGE these fields (copy them exactly as-is from the original CV):
- Candidate's full name
- Phone number
- Email address
- LinkedIn URL
- GitHub URL
- Any other URLs or profile links
- Job titles (e.g. "Program Manager", "Senior Engineer") — keep exactly as written
- Organization / company names — keep exactly as written
- Employment dates / durations — keep exactly as written
- The entire EDUCATION section — copy it word-for-word, unchanged

ONLY CHANGE these parts to inject JD keywords and improve ATS score:
- Professional Summary / Objective — rewrite to mirror JD language and target role
- Skills / Technical Skills section — add missing JD keywords, reorganize for relevance
- Bullet points under each job experience — rewrite using JD terminology, strong action \
  verbs, and quantified results. Keep the same factual content but rephrase with JD keywords.
- Featured Projects and Projects sections — reframe bullet points to use JD language

=== OUTPUT FORMAT ===
Return ONLY this JSON object (no markdown, no backticks, nothing else):
{
  "ats_score": 97,
  "keywords_matched": ["keyword1", "keyword2"],
  "keywords_added": ["new_kw1", "new_kw2"],
  "improvements_count": 12,
  "optimized_cv": "THE FULL UPDATED CV TEXT HERE — with locked fields copied verbatim and only the allowed sections changed",
  "summary_of_changes": "3-4 sentence description of what was changed and why",
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}`;
}

function parseResponse(raw) {
  if (!raw?.trim()) throw new Error('Empty response from API. Please try again.');
  let c = raw.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  const s = c.indexOf('{'), e = c.lastIndexOf('}');
  if (s < 0 || e < 0) throw new Error('No valid JSON found in response. Please try again.');
  try {
    return JSON.parse(c.slice(s, e + 1));
  } catch {
    throw new Error('Could not parse the API response as JSON. Please try again.');
  }
}

function classifyError(status, message) {
  if (status === 401) return { fatal: true,  msg: 'Invalid Groq API key. Check your key at console.groq.com/keys.' };
  if (status === 403) return { fatal: true,  msg: 'API key not authorized. Regenerate at console.groq.com/keys.' };
  if (status === 400) return { fatal: false, msg: 'Model request error, trying next model…' };
  if (status === 429) return { fatal: false, msg: 'Rate limit hit, trying next model…' };
  if (status >= 500)  return { fatal: false, msg: `Groq server error (${status}), trying next model…` };
  return { fatal: true, msg: message || `Unexpected error (HTTP ${status})` };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function callModel(modelId, apiKey, cv, jd, onModelChange) {
  if (onModelChange) onModelChange(modelId);

  const res = await fetch(GROQ_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: modelId,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user',   content: buildUserPrompt(cv, jd) },
      ],
      temperature: 0.3,   // low = consistent, rule-following output
      max_tokens: 4096,
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const message = errData?.error?.message || `HTTP ${res.status}`;
    const { fatal, msg } = classifyError(res.status, message);
    const e = new Error(msg);
    e.fatal = fatal;
    throw e;
  }

  const data = await res.json();
  const raw  = data?.choices?.[0]?.message?.content || '';
  return parseResponse(raw);
}

export async function optimizeCV(apiKey, cv, jd, onModelChange) {
  let lastError = null;

  for (const model of GROQ_MODELS) {
    try {
      return await callModel(model.id, apiKey, cv, jd, onModelChange);
    } catch (err) {
      lastError = err;
      if (err.fatal) throw err;
      await sleep(1000);
    }
  }

  throw new Error(
    'All 3 Groq models hit their rate limit. ' +
    'Wait a minute then try again, or check usage at console.groq.com/settings/limits. ' +
    'Last error: ' + (lastError?.message || 'unknown')
  );
}
