// Authentication Page Component
import React from 'react';
import './AuthPage.css';

const AuthPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Аутентификация</h1>
        <form>
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input type="password" id="password" name="password" required />
          </div>
          <div className="auth-options">
            <label className="remember-me">
              <input type="checkbox" name="remember" />
              Запомнить меня
            </label>
            <a href="/forgot-password" className="forgot-password">
              Забыли пароль?
            </a>
          </div>
          <button type="submit" className="auth-button">Войти</button>
          <div className="auth-footer">
            <button type="button" className="register-link" onClick={() => window.location.href='/register'}>
              Нет аккаунта? Зарегистрир��ваться
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
