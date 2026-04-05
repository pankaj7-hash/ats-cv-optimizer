/**
 * dom.js
 * Lightweight DOM utility functions.
 */

/** @param {string} selector @returns {HTMLElement} */
export const $  = (selector)  => document.querySelector(selector);
/** @param {string} selector @returns {NodeList} */
export const $$ = (selector)  => document.querySelectorAll(selector);

/** Escape HTML for safe innerHTML insertion */
export const esc = (str) =>
  (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Toggle a class conditionally */
export const toggleClass = (el, cls, condition) =>
  condition ? el.classList.add(cls) : el.classList.remove(cls);

/** Simple sleep / delay */
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
