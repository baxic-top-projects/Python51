// Registration Page Component
import React, { useState } from 'react';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { apiJson, setTokens } from '../api';
import './RegisterPage.css';

const RegisterPage = () => {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '', passwordConfirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.passwordConfirm) {
      setError('Пароли не совпадают');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await apiJson('/api/register/', { method: 'POST', body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        password_confirm: formData.passwordConfirm
      }) });
      console.log('Response:', response);
      if (response.user && response.tokens) {
        // Сохраняем токены и пользователя
        setTokens(response.tokens);
        localStorage.setItem('user', JSON.stringify(response.user));
        setUser(response.user);
      }
      window.location.href = '/';
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  return (
    <div className="register-page">
      <div className="register-container">
        <h1>Регистрация</h1>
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
            <div className="form-group">
              <label htmlFor="passwordConfirm">Подтверждение пароля</label>
              <input type="password" id="passwordConfirm" name="passwordConfirm" value={formData.passwordConfirm} onChange={handleChange} required />
            </div>
            <button type="submit" className="register-button">Зарегистрироваться</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;
