import React from 'react';
import './NotFoundPage.css';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Страница не найдена</h2>
        <p className="not-found-text">
          Извините, но страница, которую вы ищете, не существует или была перемещена.
        </p>
        <Link to="/" className="not-found-button">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}