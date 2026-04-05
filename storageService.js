/**
 * storageService.js — localStorage wrapper for API key.
 */
const KEY = 'ats_groq_api_key_v1';
export const saveApiKey  = (k) => localStorage.setItem(KEY, k);
export const getApiKey   = ()  => localStorage.getItem(KEY) || '';
export const clearApiKey = ()  => localStorage.removeItem(KEY);
export const hasApiKey   = ()  => Boolean(getApiKey());
