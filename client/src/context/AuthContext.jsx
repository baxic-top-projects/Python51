import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getTokens } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tokens = getTokens();
    
    // Проверяем токен доступа на валидность перед установкой пользователя
    if (tokens) {
      try {
        const raw = localStorage.getItem('user');
        if (raw) {
          setUser(JSON.parse(raw));
        } else {
          // Если пользователь не найден, очищаем токены
          localStorage.removeItem('tokens');
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('tokens');
      }
    }
    
    setLoading(false);
  }, [getTokens]);

  const logout = useCallback(async () => {
    try {
      // В случае JWT, выход на сервере не требуется.
      // Просто очищаем токены и данные пользователя на клиенте.
      localStorage.removeItem('user');
      localStorage.removeItem('tokens');
      setUser(null);
      // Перенаправление на главную страницу после выхода
      window.history.pushState(null, '', '/');
      window.location.reload();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  const value = useMemo(
    () => ({ user, loading, setUser, logout, getTokens }),
    [user, loading, logout, getTokens]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
