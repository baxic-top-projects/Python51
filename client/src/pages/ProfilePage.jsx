import React from 'react';
import './ProfilePage.css';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { darkMode, toggleTheme } = useTheme();
  const { logout } = useAuth();

  const handleLogout = () => {
    if (window.confirm('Вы уверены, что хотите выйти из аккаунта?')) {
      logout();
    }
  };

  const handleThemeChange = (event) => {
    event.preventDefault();
    toggleTheme();
  };

  // Данные профиля пользователя
  const profileData = {
    name: 'Иван Петров',
    avatar: '/images/avatar1.jpg',
    email: 'ivan.petrov@example.com',
    phone: '+7 (999) 123-45-67',
    joinDate: '15 марта 2023',
    lastLogin: 'Сегодня, 14:30',
    settings: {
      notifications: true,
      darkMode: true,
      twoFactor: false
    }
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-avatar-container">
          <img 
            src={profileData.avatar} 
            alt="Фотография профиля" 
            className="profile-avatar" 
          />
          <button className="change-avatar-btn">Сменить фото</button>
        </div>
        <h1>{profileData.name}</h1>
        <p className="profile-subtitle">Личный кабинет пользователя</p>
      </header>

      <div className="profile-content">
        <section className="profile-info-section">
          <h2>Личная информация</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Имя</label>
              <input type="text" value={profileData.name} readOnly />
            </div>
            <div className="info-item">
              <label>Email</label>
              <input type="email" value={profileData.email} readOnly />
            </div>
            <div className="info-item">
              <label>Телефон</label>
              <input type="tel" value={profileData.phone} readOnly />
            </div>
          </div>
          <button className="edit-info-btn">Редактировать</button>
        </section>

        <section className="profile-settings-section">
          <h2>Настройки</h2>
          <div className="settings-list">
            <div className="setting-item">
              <span>Уведомления</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  defaultChecked={profileData.settings.notifications} 
                  disabled 
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <span>Темная тема</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={darkMode} 
                  onChange={handleThemeChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <span>Двухфакторная аутентификация</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  defaultChecked={profileData.settings.twoFactor} 
                  disabled 
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </section>

        <section className="profile-security-section">
          <h2>Безопасность</h2>
          <div className="security-options">
            <div className="security-item">
              <h3>Смена пароля</h3>
              <button className="security-btn">Изменить</button>
            </div>
            <div className="security-item">
              <h3>Сессии</h3>
              <button className="security-btn">Управление</button>
            </div>
            <div className="security-item">
              <h3>Устройства</h3>
              <button className="security-btn">Просмотреть</button>
            </div>
          </div>
        </section>

        <section className="profile-stats-section">
          <h2>Статистика</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>Дата регистрации</h3>
              <p>{profileData.joinDate}</p>
            </div>
            <div className="stat-item">
              <h3>Последний вход</h3>
              <p>{profileData.lastLogin}</p>
            </div>
            <div className="stat-item">
              <h3>Активность</h3>
              <p>Высокая</p>
            </div>
          </div>
        </section>
      </div>

      <footer className="profile-footer">
        <button className="logout-btn" onClick={handleLogout}>Выйти из аккаунта</button>
        <p>© 2026 Личный кабинет. Все права защищены.</p>
      </footer>
    </div>
  );
}