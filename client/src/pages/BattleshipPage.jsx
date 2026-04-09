import React, { useState, useEffect } from 'react';
import './BattleshipPage.css';
import Leaderboard from '../components/Leaderboard';

function BattleshipPage() {
  const boardSize = 10;
  const [playerBoard, setPlayerBoard] = useState(Array(boardSize).fill().map(() => Array(boardSize).fill(0)));
  const [opponentBoard, setOpponentBoard] = useState(Array(boardSize).fill().map(() => Array(boardSize).fill(0)));
  const [gamePhase, setGamePhase] = useState('placement'); // placement, playing, gameOver
  const [ships, setShips] = useState([
    { size: 4, count: 1, placed: 0 },
    { size: 3, count: 2, placed: 0 },
    { size: 2, count: 3, placed: 0 },
    { size: 1, count: 4, placed: 0 }
  ]);
  const [currentShip, setCurrentShip] = useState(null);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameMessage, setGameMessage] = useState('Расставьте свои корабли на поле');

  // Создание пустого поля
  const createEmptyBoard = () => Array(boardSize).fill().map(() => Array(boardSize).fill(0));

  // Проверка возможности размещения корабля
  const canPlaceShip = (board, row, col, size, isHorizontal) => {
    if (isHorizontal) {
      if (col + size > boardSize) return false;
      for (let i = 0; i < size; i++) {
        if (board[row][col + i] !== 0) return false;
        // Проверка соседних клеток
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = row + dr;
            const nc = col + i + dc;
            if (nr >= 0 && nr < boardSize && nc >= 0 && nc < boardSize) {
              if (board[nr][nc] !== 0) return false;
            }
          }
        }
      }
    } else {
      if (row + size > boardSize) return false;
      for (let i = 0; i < size; i++) {
        if (board[row + i][col] !== 0) return false;
        // Проверка соседних клеток
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = row + i + dr;
            const nc = col + dc;
            if (nr >= 0 && nr < boardSize && nc >= 0 && nc < boardSize) {
              if (board[nr][nc] !== 0) return false;
            }
          }
        }
      }
    }
    return true;
  };

  // Размещение корабля
  const placeShip = (row, col) => {
    const ship = ships.find(s => s.placed < s.count);
    if (!ship || !canPlaceShip(playerBoard, row, col, ship.size, true) && !canPlaceShip(playerBoard, row, col, ship.size, false)) {
      setGameMessage('Невозможно разместить корабль здесь');
      return;
    }

    const newBoard = [...playerBoard.map(row => [...row])];
    const isHorizontal = canPlaceShip(playerBoard, row, col, ship.size, true);
    
    if (isHorizontal) {
      for (let i = 0; i < ship.size; i++) {
        newBoard[row][col + i] = 1;
      }
    } else {
      for (let i = 0; i < ship.size; i++) {
        newBoard[row + i][col] = 1;
      }
    }

    setPlayerBoard(newBoard);
    
    // Обновление счетчика размещённых кораблей
    const newShips = ships.map(s => {
      if (s.size === ship.size) {
        return { ...s, placed: s.placed + 1 };
      }
      return s;
    });
    
    setShips(newShips);
    
    // Проверка, все ли корабли размещены
    const allPlaced = newShips.every(s => s.placed === s.count);
    if (allPlaced) {
      setGamePhase('playing');
      setGameMessage('Все корабли размещены! Ваш ход!');
      generateOpponentBoard();
    }
  };

  // Генерация поля противника
  const generateOpponentBoard = () => {
    const newBoard = createEmptyBoard();
    const shipSizes = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
    
    shipSizes.forEach(size => {
      let placed = false;
      while (!placed) {
        const isHorizontal = Math.random() < 0.5;
        const row = Math.floor(Math.random() * boardSize);
        const col = Math.floor(Math.random() * boardSize);
        
        if (canPlaceShip(newBoard, row, col, size, isHorizontal)) {
          if (isHorizontal) {
            for (let i = 0; i < size; i++) {
              newBoard[row][col + i] = 1;
            }
          } else {
            for (let i = 0; i < size; i++) {
              newBoard[row + i][col] = 1;
            }
          }
          placed = true;
        }
      }
    });
    
    setOpponentBoard(newBoard);
  };

  // Ход игрока
  const makeMove = (row, col) => {
    if (!isPlayerTurn || gamePhase !== 'playing' || opponentBoard[row][col] === 2 || opponentBoard[row][col] === 3) {
      return;
    }

    const newOpponentBoard = [...opponentBoard.map(row => [...row])];
    
    if (newOpponentBoard[row][col] === 1) {
      // Попадание
      newOpponentBoard[row][col] = 2;
      setGameMessage('Попадание! Сделайте ещё ход');
    } else {
      // Промах
      newOpponentBoard[row][col] = 3;
      setGameMessage('Промах! Ход противника');
      setIsPlayerTurn(false);
      // Ход противника
      setTimeout(() => {
        makeOpponentMove();
      }, 1000);
    }
    
    setOpponentBoard(newOpponentBoard);
    
    // Проверка победы
    if (checkWin(newOpponentBoard)) {
      setGamePhase('gameOver');
      setGameMessage('Поздравляем! Вы победили!');
    }
  };

  // Ход противника
  const makeOpponentMove = () => {
    let row, col;
    let attempts = 0;
    
    // Простая логика для хода противника
    do {
      row = Math.floor(Math.random() * boardSize);
      col = Math.floor(Math.random() * boardSize);
      attempts++;
      
      // Если много попыток, разрешаем повторные ходы
      if (attempts > 50) break;
      
    } while (playerBoard[row][col] === 2 || playerBoard[row][col] === 3);
    
    const newPlayerBoard = [...playerBoard.map(row => [...row])];
    
    if (newPlayerBoard[row][col] === 1) {
      // Попадание
      newPlayerBoard[row][col] = 2;
      setGameMessage('Противник попал! Ваш ход');
    } else {
      // Промах
      newPlayerBoard[row][col] = 3;
      setGameMessage('Противник промахнулся! Ваш ход');
    }
    
    setPlayerBoard(newPlayerBoard);
    setIsPlayerTurn(true);
    
    // Проверка поражения
    if (checkWin(newPlayerBoard)) {
      setGamePhase('gameOver');
      setGameMessage('Игра окончена! Вы проиграли');
    }
  };

  // Проверка победы
  const checkWin = (board) => {
    // Проверяем, остались ли неповреждённые корабли (значение 1)
    return board.every(row => row.every(cell => cell !== 1));
  };

  // Сброс игры
  const resetGame = () => {
    setPlayerBoard(createEmptyBoard());
    setOpponentBoard(createEmptyBoard());
    setShips([
      { size: 4, count: 1, placed: 0 },
      { size: 3, count: 2, placed: 0 },
      { size: 2, count: 3, placed: 0 },
      { size: 1, count: 4, placed: 0 }
    ]);
    setGamePhase('placement');
    setIsPlayerTurn(true);
    setGameMessage('Расставьте свои корабли на поле');
  };

  // Отрисовка поля
  const renderBoard = (board, isPlayer = true, onCellClick = null) => {
    return (
      <div className="board">
        {board.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {row.map((cell, colIndex) => {
              let cellClass = 'cell';
              let cellContent = '';
              
              if (isPlayer) {
                if (cell === 1) cellClass += ' ship';
                if (cell === 2) {
                  cellClass += ' hit';
                  cellContent = '✖';
                }
                if (cell === 3) {
                  cellClass += ' miss';
                  cellContent = '○';
                }
              } else {
                if (cell === 1 && gamePhase === 'gameOver') {
                  cellClass += ' ship';
                }
                if (cell === 2) {
                  cellClass += ' hit';
                  cellContent = '✖';
                }
                if (cell === 3) {
                  cellClass += ' miss';
                  cellContent = '○';
                }
              }
              
              return (
                <div
                  key={colIndex}
                  className={cellClass}
                  onClick={onCellClick ? () => onCellClick(rowIndex, colIndex) : null}
                >
                  {cellContent}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    );
  };

  // Отрисовка доступных кораблей
  const renderAvailableShips = () => {
    return (
      <div className="ships-info">
        <h3>Доступные корабли:</h3>
        <div className="ships-list">
          {ships.map((ship, index) => {
            const remaining = ship.count - ship.placed;
            if (remaining <= 0) return null;
            
            return (
              <div key={index} className="ship-item">
                <div className="ship-visual">
                  {Array(ship.size).fill().map((_, i) => (
                    <div key={i} className="ship-part"></div>
                  ))}
                </div>
                <span>×{remaining}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="battleship-page">
      <h1>Морской бой</h1>
      
      <div className="game-info">
        <p className="message">{gameMessage}</p>
        {gamePhase === 'placement' && renderAvailableShips()}
      </div>
      
      <div className="game-boards">
        <div className="player-section">
          <h2>Ваше поле</h2>
          {renderBoard(playerBoard, true, gamePhase === 'placement' ? placeShip : null)}
        </div>
        
        <div className="opponent-section">
          <h2>Поле противника</h2>
          {renderBoard(opponentBoard, false, gamePhase === 'playing' && isPlayerTurn ? makeMove : null)}
        </div>
      </div>
      
      <div className="game-controls">
        <button onClick={resetGame} className="reset-button">
          Начать заново
        </button>
      </div>
    </div>
  );
}

export default BattleshipPage;