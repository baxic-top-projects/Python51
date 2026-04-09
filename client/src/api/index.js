const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function getAccessToken() {
  const tokens = localStorage.getItem('tokens');
  if (tokens) {
    try {
      const tokensObj = JSON.parse(tokens);
      return tokensObj.access;
    } catch {
      localStorage.removeItem('tokens');
    }
  }
  return null;
}

/** Обёртка над fetch: базовый URL, JSON, Authorization. */
export async function api(url, options = {}) {
  const accessToken = getAccessToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const fullUrl = API_BASE + url;
  return fetch(fullUrl, { ...options, headers });
}

export async function apiJson(url, options = {}) {
  const res = await api(url, options);
  const text = await res.text();
  if (!res.ok) throw new Error(text || res.statusText);
  return text ? JSON.parse(text) : null;
}

export function setTokens(tokens) {
  localStorage.setItem('tokens', JSON.stringify(tokens));
}

export function getTokens() {
  const tokens = localStorage.getItem('tokens');
  if (tokens) {
    try {
      return JSON.parse(tokens);
    } catch {
      localStorage.removeItem('tokens');
    }
  }
  return null;
}

export function clearTokens() {
  localStorage.removeItem('tokens');
}
