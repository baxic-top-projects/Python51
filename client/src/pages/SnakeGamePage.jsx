import React, { useEffect, useRef, useState } from 'react';
import './SnakeGamePage.css';
import Leaderboard from '../components/Leaderboard';

function SnakeGamePage() {
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  
  // Game constants
  const GRID_SIZE = 20;
  const GRID_WIDTH = 20;
  const GRID_HEIGHT = 15;
  
  // Game state
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 7 });
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  
  // Generate random food position
  const generateFood = () => {
    const x = Math.floor(Math.random() * GRID_WIDTH);
    const y = Math.floor(Math.random() * GRID_HEIGHT);
    
    // Make sure food doesn't appear on snake
    const isOnSnake = snake.some(segment => segment.x === x && segment.y === y);
    if (isOnSnake) {
      return generateFood();
    }
    
    return { x, y };
  };
  
  // Check collision with walls or self
  const checkCollision = (head) => {
    // Wall collision
    if (
      head.x < 0 || 
      head.x >= GRID_WIDTH || 
      head.y < 0 || 
      head.y >= GRID_HEIGHT
    ) {
      return true;
    }
    
    // Self collision (skip the tail if it's going to move)
    for (let i = 0; i < snake.length - 1; i++) {
      if (snake[i].x === head.x && snake[i].y === head.y) {
        return true;
      }
    }
    
    return false;
  };
  
  // Game loop
  const gameLoop = () => {
    if (gameOver || !gameStarted || direction.x === 0 && direction.y === 0) return;
    
    setSnake(currentSnake => {
      // Create new head position
      const head = { ...currentSnake[0] };
      head.x += direction.x;
      head.y += direction.y;
      
      // Check collision
      if (checkCollision(head)) {
        setGameOver(true);
        return currentSnake;
      }
      
      // Create new snake
      const newSnake = [head, ...currentSnake];
      
      // Check if snake ate food
      if (head.x === food.x && head.y === food.y) {
        // Increase score
        setScore(prevScore => prevScore + 10);
        // Generate new food
        setFood(generateFood());
      } else {
        // Remove tail
        newSnake.pop();
      }
      
      return newSnake;
    });
  };
  
  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          if (!gameStarted) setGameStarted(true);
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          if (!gameStarted) setGameStarted(true);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          if (!gameStarted) setGameStarted(true);
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          if (!gameStarted) setGameStarted(true);
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameStarted]);
  
  // Game interval
  useEffect(() => {
    intervalRef.current = setInterval(gameLoop, 150);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [gameOver, gameStarted, direction]);
  
  // Draw on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const blockSize = GRID_SIZE;
    
    // Clear canvas
    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#4CAF50' : '#8BC34A';
      ctx.fillRect(segment.x * blockSize, segment.y * blockSize, blockSize, blockSize);
      
      // Add border
      ctx.strokeStyle = '#222';
      ctx.strokeRect(segment.x * blockSize, segment.y * blockSize, blockSize, blockSize);
    });
    
    // Draw food
    ctx.fillStyle = '#FF5722';
    ctx.beginPath();
    ctx.arc(
      food.x * blockSize + blockSize / 2,
      food.y * blockSize + blockSize /2,
      blockSize / 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    
    // Draw grid (optional)
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= GRID_WIDTH; x++) {
      ctx.beginPath();
      ctx.moveTo(x * blockSize, 0);
      ctx.lineTo(x * blockSize, GRID_HEIGHT * blockSize);
      ctx.stroke();
    }
    for (let y = 0; y <= GRID_HEIGHT; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * blockSize);
      ctx.lineTo(GRID_WIDTH * blockSize, y * blockSize);
      ctx.stroke();
    }
    
  }, [snake, food]);
  
  // Reset game
  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 7 });
    setDirection({ x: 0, y: 0 });
    setGameOver(false);
    setScore(0);
    setGameStarted(false);
  };
  
  return (
    <div className="snake-game">
      <div className="game-header">
        <h1>Змейка</h1>
        <div className="score">Очки: {score}</div>
      </div>
      
      <div className="game-container">
        <canvas 
          ref={canvasRef} 
          width={GRID_WIDTH * GRID_SIZE} 
          height={GRID_HEIGHT * GRID_SIZE}
          className="game-canvas"
        />
        
        {!gameStarted && !gameOver && (
          <div className="start-screen">
            <h2>Змейка</h2>
            <p>Используйте стрелки для управления</p>
            <button onClick={() => setGameStarted(true)}>Начать игру</button>
          </div>
        )}
        
        {gameOver && (
          <div className="game-over-screen">
            <h2>Игра окончена!</h2>
            <p>Ваш счет: {score}</p>
            <button onClick={resetGame}>Начать заново</button>
          </div>
        )}
      </div>
      
      <div className="game-controls">
        <p>Управление: стрелки на клавиатуре</p>
        <button onClick={resetGame} className="reset-button">
          Перезапустить игру
        </button>
      </div>
      
      <div className="game-info">
        <h3>О игре</h3>
        <p>Классическая игра Змейка. Собирайте еду (красные круги), чтобы расти, и избегайте столкновения со стенами и своим хвостом.</p>
      </div>
    </div>
  );
}

export default SnakeGamePage;