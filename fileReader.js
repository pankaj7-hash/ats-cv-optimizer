/**
 * fileReader.js
 * Reads uploaded files and returns their text content.
 * Supports TXT, DOC, DOCX (as text), and warns for PDFs.
 */

/**
 * @param {File} file
 * @returns {Promise<{ text: string, warning: string|null }>}
 */
export function readFile(file) {
  return new Promise((resolve, reject) => {
    const ext = file.name.split('.').pop().toLowerCase();

    if (ext === 'pdf') {
      // PDF binary cannot be read as text in-browser without a lib.
      // We warn the user to also paste the text manually.
      resolve({
        text: `[PDF file: ${file.name}]\n\nNote: PDF text extraction is limited in the browser. Please also paste your CV text in the text area below for best results.`,
        warning: 'PDF detected — please also paste your CV text in the field below for the most accurate optimization.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload  = (e) => resolve({ text: e.target.result || '', warning: null });
    reader.onerror = () => reject(new Error(`Failed to read file: ${file.name}`));
    reader.readAsText(file);
  });
}

/**
 * @param {string} filename
 * @returns {boolean}
 */
export function isSupportedFile(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  return ['txt', 'doc', 'docx', 'pdf', 'md', 'rtf'].includes(ext);
}
