import { Link } from 'react-router-dom';
import './Navbar.css';
import SearchBar from './SearchBar';
import UserDropdown from './UserDropdown';
import GamesDropdown from './GamesDropdown';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, loading } = useAuth();

  return (
    <nav className="navbar" aria-label="Основная навигация">
      <ul className="navbar-list">
        <li className="navbar-item">
          <Link to="/" className="navbar-link">
            Главная
          </Link>
        </li>

        <li className="navbar-item">
          <Link to="/jokes" className="navbar-link">
            Анекдоты
          </Link>
        </li>
        {!loading && !user && (
          <li className="navbar-item navbar-auth">
            <Link to="/auth" className="navbar-link navbar-link-auth">
              Авторизация
            </Link>
          </li>
        )}
        {!loading && user && (
          <li className="navbar-item">
            <Link to="/profile" className="navbar-link navbar-link-profile">
              Личный кабинет
            </Link>
          </li>
        )}
      </ul>
      {!loading && user && (
        <>
          <UserDropdown />
          <GamesDropdown />
        </>
      )}
      <div className="navbar-right">
        <div className="navbar-search">
          <SearchBar />
        </div>
      </div>
    </nav>
  );
}