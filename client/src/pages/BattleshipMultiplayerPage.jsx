import React, { useState, useEffect, useRef } from 'react';
import './BattleshipMultiplayerPage.css';

function BattleshipMultiplayerPage() {
  const boardSize = 10;
  const [gamePhase, setGamePhase] = useState('menu'); // menu, creating, joining, placement, playing, gameOver
  const [playerBoard, setPlayerBoard] = useState(Array(boardSize).fill().map(() => Array(boardSize).fill(0)));
  const [opponentBoard, setOpponentBoard] = useState(Array(boardSize).fill().map(() => Array(boardSize).fill(0)));
  const [ships, setShips] = useState([
    { size: 4, count: 1, placed: 0 },
    { size: 3, count: 2, placed: 0 },
    { size: 2, count: 3, placed: 0 },
    { size: 1, count: 4, placed: 0 }
  ]);
  const [currentShip, setCurrentShip] = useState(null);
  const [isPlayerTurn, setIsPlayerTurn] = useState(false);
  const [gameMessage, setGameMessage] = useState('');
  const [gameId, setGameId] = useState('');
  const [opponentName, setOpponentName] = useState('');
  const [playerName, setPlayerName] = useState('Игрок');
  const [gameCode, setGameCode] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [playersConnected, setPlayersConnected] = useState(0);
  const chatEndRef = useRef(null);

  // WebSocket reference
  const ws = useRef(null);

  // Create new game
  const createGame = () => {
    const newGameId = Math.random().toString(36).substr(2, 9).toUpperCase();
    setGameCode(newGameId);
    setGameId(newGameId);
    setGamePhase('creating');
    
    // Initialize WebSocket
    connectWebSocket(newGameId);
    
    setGameMessage('Игра создана! Ожидание подключения второго игрока...');
  };

  // Join existing game
  const joinGame = () => {
    if (!gameId.trim()) {
      setGameMessage('Введите код игры!');
      return;
    }
    
    setGamePhase('joining');
    connectWebSocket(gameId.trim().toUpperCase());
    setGameMessage(`Подключение к игре ${gameId.trim().toUpperCase()}...`);
  };

  // Connect to WebSocket
  const connectWebSocket = (id) => {
    // In a real implementation, this would connect to a WebSocket server
    // For demo purposes, we'll simulate the connection
    
    setGameMessage(`Подключение к игре ${id}...`);
    
    // Simulate connection delay
    setTimeout(() => {
      setPlayersConnected(1);
      setGameMessage('Подключено! Добро пожаловать в игру. Ожидание второго игрока...');
      setGamePhase('placement');
      
      // Simulate opponent joining
      if (gamePhase === 'creating') {
        setTimeout(() => {
          setOpponentName('Игрок 2');
          setPlayersConnected(2);
          setGameMessage('Второй игрок присоединился! Расставьте свои корабли.');
          addChatMessage('Система', 'Второй игрок присоединился к игре!');
        }, 2000);
      }
    }, 1000);
  };

  // Create empty board
  const createEmptyBoard = () => Array(boardSize).fill().map(() => Array(boardSize).fill(0));

  // Check if ship can be placed
  const canPlaceShip = (board, row, col, size, isHorizontal) => {
    if (isHorizontal) {
      if (col + size > boardSize) return false;
      for (let i = 0; i < size; i++) {
        if (board[row][col + i] !== 0) return false;
        // Check adjacent cells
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
        // Check adjacent cells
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

  // Place ship
  const placeShip = (row, col) => {
    const ship = ships.find(s => s.placed < s.count);
    if (!ship || !canPlaceShip(playerBoard, row, col, ship.size, true) && !canPlaceShip(playerBoard, row, col, ship.size, false)) {
      setGameMessage('Невозможно разместить корабль здесь');
      return;
    }

    const newBoard = [...playerBoard.map(r => [...r])];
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
    
    // Update ship placement count
    const newShips = ships.map(s => {
      if (s.size === ship.size) {
        return { ...s, placed: s.placed + 1 };
      }
      return s;
    });
    
    setShips(newShips);
    
    // Check if all ships are placed
    const allPlaced = newShips.every(s => s.placed === s.count);
    if (allPlaced) {
      setGamePhase('waiting');
      setGameMessage('Все корабли размещены! Ожидание второго игрока...');
      
      // In real implementation, send placement data to opponent
      // ws.current.send(JSON.stringify({ type: 'shipsPlaced', board: newBoard }));
    }
  };

  // Make a move
  const makeMove = (row, col) => {
    if (!isPlayerTurn || gamePhase !== 'playing' || opponentBoard[row][col] === 2 || opponentBoard[row][col] === 3) {
      return;
    }

    // In real implementation, send move to opponent via WebSocket
    // ws.current.send(JSON.stringify({ type: 'move', row, col }));
    
    // For demo, simulate opponent response
    const newOpponentBoard = [...opponentBoard.map(r => [...r])];
    const hit = Math.random() < 0.3; // 30% chance to hit (demo)
    
    if (hit) {
      newOpponentBoard[row][col] = 2; // hit
      setGameMessage('Попадание! Сделайте ещё ход');
    } else {
      newOpponentBoard[row][col] = 3; // miss
      setGameMessage('Промах! Ход противника');
      setIsPlayerTurn(false);
      
      // Simulate opponent's turn
      setTimeout(() => {
        makeOpponentMove();
      }, 1500);
    }
    
    setOpponentBoard(newOpponentBoard);
    
    // Check win
    if (checkWin(newOpponentBoard)) {
      setGamePhase('gameOver');
      setGameMessage('Поздравляем! Вы победили!');
      addChatMessage('Система', 'Игра окончена! Вы победили!');
    }
  };

  // Opponent's move (simulated)
  const makeOpponentMove = () => {
    let row, col;
    let attempts = 0;
    
    do {
      row = Math.floor(Math.random() * boardSize);
      col = Math.floor(Math.random() * boardSize);
      attempts++;
      
      if (attempts > 50) break;
      
    } while (playerBoard[row][col] === 2 || playerBoard[row][col] === 3);
    
    const newPlayerBoard = [...playerBoard.map(r => [...r])];
    const hit = Math.random() < 0.3; // 30% chance to hit (demo)
    
    if (hit) {
      newPlayerBoard[row][col] = 2; // hit
      setGameMessage('Противник попал! Ваш ход');
    } else {
      newPlayerBoard[row][col] = 3; // miss
      setGameMessage('Противник промахнулся! Ваш ход');
    }
    
    setPlayerBoard(newPlayerBoard);
    setIsPlayerTurn(true);
    
    // Check loss
    if (checkWin(newPlayerBoard)) {
      setGamePhase('gameOver');
      setGameMessage('Игра окончена! Вы проиграли');
      addChatMessage('Система', 'Игра окончена! Вы проиграли');
    }
  };

  // Check win condition
  const checkWin = (board) => {
    return board.every(row => row.every(cell => cell !== 1));
  };

  // Send chat message
  const sendChatMessage = () => {
    if (chatInput.trim()) {
      addChatMessage(playerName, chatInput.trim());
      setChatInput('');
      
      // In real implementation, send to opponent
      // ws.current.send(JSON.stringify({ type: 'chat', message: chatInput.trim() }));
    }
  };

  // Add chat message
  const addChatMessage = (sender, message) => {
    setChatMessages(prev => [...prev, { sender, message, timestamp: new Date() }]);
  };

  // Reset game
  const resetGame = () => {
    setPlayerBoard(createEmptyBoard());
    setOpponentBoard(createEmptyBoard());
    setShips([
      { size: 4, count: 1, placed: 0 },
      { size: 3, count: 2, placed: 0 },
      { size: 2, count: 3, placed: 0 },
      { size: 1, count: 4, placed: 0 }
    ]);
    setGamePhase('menu');
    setIsPlayerTurn(false);
    setGameMessage('');
    setGameId('');
    setGameCode('');
    setOpponentName('');
    setChatMessages([]);
    setPlayersConnected(0);
    
    // In real implementation, close WebSocket
    // if (ws.current) {
    //   ws.current.close();
    // }
  };

  // Render board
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

  // Render available ships
  const renderAvailableShips = () => {
    return (
      <div className="ships-info">
        <h3>Ваши корабли:</h3>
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

  // Auto-scroll chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  return (
    <div className="battleship-multiplayer-page">
      <h1>Морской бой - Мультиплеер</h1>
      
      {gamePhase === 'menu' && (
        <div className="menu">
          <div className="game-info">
            <p>Создайте новую игру или присоединитесь к существующей</p>
          </div>
          
          <div className="game-setup">
            <div className="input-group">
              <label>Ваше имя:</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Введите имя"
              />
            </div>
            
            <button onClick={createGame} className="primary-button">
              Создать игру
            </button>
            
            <div className="separator">или</div>
            
            <div className="input-group">
              <label>Код игры:</label>
              <input
                type="text"
                value={gameId}
                onChange={(e) => setGameId(e.target.value)}
                placeholder="Введите код игры"
                onKeyPress={(e) => e.key === 'Enter' && joinGame()}
              />
            </div>
            
            <button onClick={joinGame} className="secondary-button">
              Присоединиться
            </button>
          </div>
        </div>
      )}
      
      {(gamePhase === 'creating' || gamePhase === 'joining') && (
        <div className="connection-screen">
          <div className="loading">
            <div className="spinner"></div>
            <p>{gameMessage}</p>
          </div>
        </div>
      )}
      
      {gamePhase === 'placement' && (
        <div className="placement-phase">
          <div className="game-info">
            <p className="message">{gameMessage}</p>
            {renderAvailableShips()}
          </div>
          
          <div className="game-boards">
            <div className="player-section">
              <h2>Ваше поле</h2>
              {renderBoard(playerBoard, true, placeShip)}
            </div>
          </div>
        </div>
      )}
      
      {gamePhase === 'playing' && (
        <div className="playing-phase">
          <div className="game-status">
            <div className="status-info">
              <span className="player-name">{playerName}</span>
              <span className={`turn-indicator ${isPlayerTurn ? 'active' : ''}`}>Ваш ход</span>
              <span className="player-name opponent">{opponentName || 'Противник'}</span>
            </div>
            <p className="message">{gameMessage}</p>
          </div>
          
          <div className="game-boards">
            <div className="player-section">
              <h2>Ваше поле</h2>
              {renderBoard(playerBoard, true)}
            </div>
            
            <div className="opponent-section">
              <h2>Поле противника</h2>
              {renderBoard(opponentBoard, false, isPlayerTurn ? makeMove : null)}
            </div>
          </div>
          
          <div className="chat-section">
            <div className="chat-box">
              {chatMessages.map((msg, index) => (
                <div key={index} className="chat-message">
                  <span className="sender">{msg.sender}:</span>
                  <span className="message-text">{msg.message}</span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            
            <div className="chat-input">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                placeholder="Введите сообщение..."
              />
              <button onClick={sendChatMessage} className="send-button">Отправить</button>
            </div>
          </div>
        </div>
      )}
      
      {gamePhase === 'gameOver' && (
        <div className="game-over">
          <div className="result">
            <h2>{gameMessage}</h2>
            <button onClick={resetGame} className="reset-button">
              Новая игра
            </button>
          </div>
        </div>
      )}
      
      {(gamePhase === 'menu' || gamePhase === 'gameOver') && (
        <div className="game-code">
          {gameCode && <p><strong>Код вашей игры:</strong> {gameCode}</p>}
        </div>
      )}
      
      {!['menu', 'gameOver'].includes(gamePhase) && (
        <div className="game-controls">
          <button onClick={resetGame} className="reset-button small">
            Выйти из игры
          </button>
        </div>
      )}
    </div>
  );
}

export default BattleshipMultiplayerPage;