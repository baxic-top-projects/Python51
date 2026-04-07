const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

function getToken() {
  return localStorage.getItem('token');
}

/** Обёртка над fetch: базовый URL, JSON, Authorization. */
export async function api(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const fullUrl = API_BASE + url;
  return fetch(fullUrl, { ...options, headers });
}

export async function apiJson(url, options = {}) {
  const res = await api(url, options);
  const text = await res.text();
  if (!res.ok) throw new Error(text || res.statusText);
  return text ? JSON.parse(text) : null;
}
