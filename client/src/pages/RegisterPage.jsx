// Registration Page Component
import React from 'react';
import './RegisterPage.css';

const RegisterPage = () => {
  return (
    <div className="register-page">
      <div className="register-container">
        <h1>Регистрация</h1>
        <form>
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input type="password" id="password" name="password" required />
          </div>
          <div className="form-group">
            <label htmlFor="passwordConfirm">Подтверждение пароля</label>
            <input type="password" id="passwordConfirm" name="passwordConfirm" required />
          </div>
          <button type="submit" className="register-button">Зарегистрироваться</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
