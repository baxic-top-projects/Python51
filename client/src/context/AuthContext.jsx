import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem('user');
    const tokens = localStorage.getItem('tokens');
    if (raw && tokens) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('tokens');
      }
    }
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      // В случае JWT, выход на сервере не требуется.
      // Просто очищаем токены и данные пользователя на клиенте.
      localStorage.removeItem('user');
      localStorage.removeItem('tokens');
      setUser(null);
      // Перенаправление на главную страницу после выхода
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  const value = useMemo(
    () => ({ user, loading, setUser, logout }),
    [user, loading, logout]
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
