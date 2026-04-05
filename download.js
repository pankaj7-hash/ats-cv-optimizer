/**
 * download.js
 * Browser download helpers.
 */

/**
 * Trigger a browser file download.
 * @param {string} filename
 * @param {string} content
 * @param {string} mimeType
 */
export function downloadFile(filename, content, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const downloadTXT = (content, name = 'optimized_cv') =>
  downloadFile(`${name}.txt`, content, 'text/plain');

export const downloadMD = (content, name = 'optimized_cv') =>
  downloadFile(`${name}.md`, content, 'text/markdown');
