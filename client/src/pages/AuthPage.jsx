// Authentication Page Component
import React, { useState } from 'react';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { apiJson, setTokens } from '../api';
import './AuthPage.css';

const AuthPage = () => {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await apiJson('/api/login/', { method: 'POST', body: JSON.stringify(formData) });
      // Сохраняем токены и пользователя
      setTokens(response.tokens);
      localStorage.setItem('user', JSON.stringify(response.user));
      setUser(response.user);
      window.location.href = '/';
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Вход</h1>
        {error && <div className="error">{error}</div>}
        {loading ? (
          <Loader />
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Пароль</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="auth-button">Войти</button>
            <div className="auth-footer">
              <button type="button" className="register-link" onClick={() => window.location.href='/register'}>
                Нет аккаунта? Зарегистрироваться
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
