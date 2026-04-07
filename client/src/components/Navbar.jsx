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
      <div className="navbar-dropdown" onMouseEnter={(e) => {
        e.currentTarget.querySelector('.dropdown-menu').setAttribute('aria-hidden', 'false');
      }} onMouseLeave={(e) => {
        e.currentTarget.querySelector('.dropdown-menu').setAttribute('aria-hidden', 'true');
      }}>
        <button className="dropdown-button" aria-haspopup="true" aria-expanded="false">
          Пользователи
        </button>
        <ul className="dropdown-menu" role="menu" aria-label="Список пользователей" aria-hidden="true">
          <li role="none"><Link to="/oleg" className="dropdown-link" role="menuitem">Олег</Link></li>
          <li role="none"><Link to="/natalia" className="dropdown-link" role="menuitem">Наталья</Link></li>
          <li role="none"><Link to="/sam" className="dropdown-link" role="menuitem">Семён</Link></li>
          <li role="none"><Link to="/alexei" className="dropdown-link" role="menuitem">Алексей</Link></li>
        </ul>
      </div>
      <div className="navbar-right">
        <div className="navbar-search">
          <SearchBar />
        </div>
      </div>
    </nav>
  );
}