import React, { useState, useEffect } from 'react';
import Loader from './Loader';

function Leaderboard({ game }) {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  // Game-specific titles
  const getTitle = () => {
    switch (game) {
      case 'battleship': return 'Таблица лидеров: Морской бой';
      case 'snake': return 'Таблица лидеров: Змейка';
      default: return 'Таблица лидеров';
    }
  };

  // Mock data for demonstration
  const mockScores = {
    battleship: [
      { position: 1, player: 'Алексей', score: 1500 },
      { position: 2, player: 'Наталья', score: 1200 },
      { position: 3, player: 'Олег', score: 950 },
      { position: 4, player: 'Сэм', score: 800 },
      { position: 5, player: 'Сократ', score: 750 }
    ],
    snake: [
      { position: 1, player: 'Наталья', score: 2500 },
      { position: 2, player: 'Алексей', score: 2100 },
      { position: 3, player: 'Сэм', score: 1800 },
      { position: 4, player: 'Олег', score: 1650 },
      { position: 5, player: 'Трамп', score: 1400 }
    ]
  };

  useEffect(() => {
    // In a real app, we would fetch from an API
    // For now, using mock data
    // Simulate loading delay
    const timer = setTimeout(() => {
      setScores(mockScores[game] || []);
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [game]);

  return (
    <div className="leaderboard">
      <h2>{getTitle()}</h2>
      {loading ? (
        <Loader />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Место</th>
              <th>Игрок</th>
              <th>Очки</th>
            </tr>
          </thead>
          <tbody>
            {scores.length > 0 ? (
              scores.map((entry) => (
                <tr key={entry.position}>
                  <td>{entry.position}</td>
                  <td>{entry.player}</td>
                  <td>{entry.score}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">Нет данных</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Leaderboard;