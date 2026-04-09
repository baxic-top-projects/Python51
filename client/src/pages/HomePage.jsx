import './HomePage.css';
import Leaderboard from '../components/Leaderboard';

export default function HomePage() {
  return (
    <div className="home">
      <h1 className="home-title">Главная</h1>
      <p className="home-lead">
        Клиент разложен по папкам: <code>routes</code>, <code>components</code>, <code>pages</code>,{' '}
        <code>context</code>, плюс <code>api/</code> для запросов к бэкенду.
      </p>

      <div className="leaderboards-container">
        <div className="leaderboard-item">
          <Leaderboard game="battleship" />
        </div>
        <div className="leaderboard-item">
          <Leaderboard game="snake" />
        </div>
      </div>
    </div>
  );
}
