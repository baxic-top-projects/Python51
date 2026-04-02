import React, { useState } from 'react';
import './SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    if (query.trim()) {
      alert(`Вы искали: ${query}`); // Заглушка для функционала поиска
      // Здесь можно добавить логику поиска
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch} role="search">
      <input
        type="text"
        placeholder="Поиск..."
        value={query}
        onChange={handleInputChange}
        aria-label="Строка поиска"
        className="search-input"
      />
      <button type="submit" className="search-button" aria-label="Начать поиск">
        🔍
      </button>
    </form>
  );
}