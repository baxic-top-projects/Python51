import { Link } from 'react-router-dom';
import './GamesDropdown.css';

export default function GamesDropdown() {
  return (
    <div className="navbar-dropdown" onMouseEnter={(e) => {
      e.currentTarget.querySelector('.dropdown-menu').setAttribute('aria-hidden', 'false');
    }} onMouseLeave={(e) => {
      e.currentTarget.querySelector('.dropdown-menu').setAttribute('aria-hidden', 'true');
    }}>
      <button className="dropdown-button" aria-haspopup="true" aria-expanded="false">
        Игры
      </button>
      <ul className="dropdown-menu" role="menu" aria-label="Список игр" aria-hidden="true">
        <li role="none"><Link to="/battleship" className="dropdown-link" role="menuitem">Морской бой</Link></li>
        <li role="none"><Link to="/battleship-multi" className="dropdown-link" role="menuitem">Мультиплеер</Link></li>
        <li role="none"><Link to="/snake" className="dropdown-link" role="menuitem">Змейка</Link></li>
      </ul>
    </div>
  );
}