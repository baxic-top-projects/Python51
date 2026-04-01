import React from 'react';

export default function ImageLoader() {
  return (
    <img
      src="/images/wolf.jpg"
      alt="Фотография волка"
      style={{
        width: '300px',
        height: '300px',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}
      onError={(e) => {
        console.log('Ошибка загрузки изображения волка');
        e.target.src = 'https://via.placeholder.com/300?text=No+Image';
      }}
    />
  );
}