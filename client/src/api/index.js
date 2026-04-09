const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function getAccessToken() {
  const tokens = localStorage.getItem('tokens');
  if (tokens) {
    try {
      const tokensObj = JSON.parse(tokens);
      
      // Проверка срока действия токена
      if (isTokenValid(tokensObj.access)) {
        return tokensObj.access;
      } else {
        // Токен просрочен, очищаем данные
        localStorage.removeItem('tokens');
        localStorage.removeItem('user');
        return null;
      }
    } catch {
      localStorage.removeItem('tokens');
      localStorage.removeItem('user');
      return null;
    }
  }
  return null;
}

// Функция для проверки валидности JWT токена
function isTokenValid(token) {
  if (!token) return false;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp > currentTime;
  } catch (error) {
    console.error('Error validating token:', error);
    return false;
  }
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
      const tokensObj = JSON.parse(tokens);
      if (isTokenValid(tokensObj.access)) {
        return tokensObj;
      } else {
        // Токен просрочен
        localStorage.removeItem('tokens');
        localStorage.removeItem('user');
        return null;
      }
    } catch {
      localStorage.removeItem('tokens');
      localStorage.removeItem('user');
      return null;
    }
  }
  return null;
}

export function clearTokens() {
  localStorage.removeItem('tokens');
}
