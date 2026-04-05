/**
 * InputPanel.js
 * FIX B3: removed dead export getInputValues() — not imported anywhere
 * All other fixes from previous audit retained.
 */

import { $, toggleClass }            from '../utils/dom.js';
import { readFile, isSupportedFile } from '../utils/fileReader.js';

export function InputPanel() {
  return `
    <div class="inputs-grid">

      <div class="input-card" id="cv-card">
        <div class="input-label">
          Your Current CV
          <span class="input-badge">READY</span>
        </div>
        <div class="drop-zone" id="cv-drop-zone" role="button" tabindex="0" aria-label="Upload CV file">
          <input type="file" id="cv-file-input"
            accept=".txt,.doc,.docx,.pdf,.md,.rtf" style="display:none;pointer-events:none" />
          <div class="drop-zone__icon">📄</div>
          <div class="drop-zone__title" id="dz-title">Drop CV here or click to upload</div>
          <div class="drop-zone__sub" id="dz-sub">TXT, DOC, DOCX, PDF supported</div>
        </div>
        <div class="or-divider">— or paste text below —</div>
        <textarea id="cv-textarea" rows="11"
          placeholder="Paste your full CV here…&#10;&#10;Name, contact, summary, skills,&#10;experience, education, projects…"
        ></textarea>
        <div class="char-count" id="cv-char-count">0 chars</div>
      </div>

      <div class="input-card" id="jd-card">
        <div class="input-label">
          Job Description
          <span class="input-badge">READY</span>
        </div>
        <textarea id="jd-textarea" rows="19"
          placeholder="Paste the full job description here…&#10;&#10;Include:&#10;• Job title&#10;• Key responsibilities&#10;• Required skills &amp; tools&#10;• Nice-to-have qualifications&#10;&#10;More detail = higher ATS score!"
        ></textarea>
        <div class="char-count" id="jd-char-count">0 chars</div>
      </div>

    </div>`;
}

export function initInputPanel({ onCVChange, onJDChange }) {
  const dropZone  = $('#cv-drop-zone');
  const fileInput = $('#cv-file-input');
  const cvTA      = $('#cv-textarea');
  const jdTA      = $('#jd-textarea');

  dropZone.addEventListener('click', (e) => {
    if (e.target === fileInput) return;
    fileInput.click();
  });
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file, onCVChange, cvTA);
    fileInput.value = '';
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drop-zone--drag');
  });
  dropZone.addEventListener('dragleave', (e) => {
    if (!dropZone.contains(e.relatedTarget)) {
      dropZone.classList.remove('drop-zone--drag');
    }
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drop-zone--drag');
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file, onCVChange, cvTA);
  });

  cvTA.addEventListener('input', () => {
    const text = cvTA.value.trim();
    updateCharCount('cv-char-count', cvTA.value.length);
    toggleClass($('#cv-card'), 'input-card--active', text.length > 50);
    onCVChange(text);
  });

  jdTA.addEventListener('input', () => {
    const text = jdTA.value.trim();
    updateCharCount('jd-char-count', jdTA.value.length);
    toggleClass($('#jd-card'), 'input-card--active', text.length > 50);
    onJDChange(text);
  });
}

async function handleFile(file, onCVChange, cvTA) {
  if (!isSupportedFile(file.name)) {
    alert('Unsupported file type. Please upload TXT, DOC, DOCX, or PDF.');
    return;
  }
  try {
    const { text, warning } = await readFile(file);
    $('#cv-drop-zone').classList.add('drop-zone--done');
    $('#dz-title').textContent = '✓ ' + file.name;
    $('#dz-sub').textContent   = warning
      ? '⚠ PDF — paste text below for accuracy'
      : `${text.length.toLocaleString()} characters loaded`;
    cvTA.value = text;
    updateCharCount('cv-char-count', text.length);
    toggleClass($('#cv-card'), 'input-card--active', text.length > 50);
    onCVChange(text.trim());
  } catch (err) {
    alert('Could not read file: ' + err.message);
  }
}

function updateCharCount(id, n) {
  const el = document.getElementById(id);
  if (el) el.textContent = n.toLocaleString() + ' chars';
}

export function resetInputPanel() {
  const cvTA = $('#cv-textarea');
  const jdTA = $('#jd-textarea');
  if (cvTA) cvTA.value = '';
  if (jdTA) jdTA.value = '';
  document.getElementById('cv-char-count').textContent = '0 chars';
  document.getElementById('jd-char-count').textContent = '0 chars';
  const dz = $('#cv-drop-zone');
  if (dz) dz.classList.remove('drop-zone--done', 'drop-zone--drag');
  document.getElementById('dz-title').textContent = 'Drop CV here or click to upload';
  document.getElementById('dz-sub').textContent   = 'TXT, DOC, DOCX, PDF supported';
  $('#cv-card').classList.remove('input-card--active');
  $('#jd-card').classList.remove('input-card--active');
}
