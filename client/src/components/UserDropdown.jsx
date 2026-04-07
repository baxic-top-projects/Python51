import { Link } from 'react-router-dom';
import './UserDropdown.css';

export default function UserDropdown() {
  return (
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
  );
}