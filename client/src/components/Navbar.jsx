import { Link } from 'react-router-dom';
import './Navbar.css';
import SearchBar from './SearchBar';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Основная навигация">
      <ul className="navbar-list">
        <li className="navbar-item">
          <Link to="/" className="navbar-link">
            Главная
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/alexei" className="navbar-link">
            Алексей
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/natalia" className="navbar-link">
            Наталья
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/oleg" className="navbar-link">
            Олег
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/battleship" className="navbar-link">
            Морской бой
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/battleship-multi" className="navbar-link">
            Мультиплеер
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/snake" className="navbar-link">
            Змейка
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/sam" className="navbar-link">
            Семён
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/jokes" className="navbar-link">
            Анекдоты
          </Link>
        </li>
        <li className="navbar-item navbar-auth">
          <Link to="/auth" className="navbar-link navbar-link-auth">
            Авторизация
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/profile" className="navbar-link navbar-link-profile">
            Личный кабинет
          </Link>
        </li>
      </ul>
      <div className="navbar-right">
        <div className="navbar-search">
          <SearchBar />
        </div>
        <button className="logout-button" onClick={() => alert('Выход из аккаунта')}>Выйти</button>
      </div>
    </nav>
  );
}