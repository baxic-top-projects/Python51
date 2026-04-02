import React, { useState, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';

export default function ChatDialog({ isOpen, onClose }) {
  const { messages, addMessage } = useChat();
  const [inputValue, setInputValue] = useState('');

  if (!isOpen) return null;

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      addMessage({ sender: 'Вы', text: inputValue });
      setInputValue('');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          width: '300px',
          maxHeight: '400px',
          overflow: 'auto',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Чат</h3>
        <div style={{ marginBottom: '10px', fontSize: '14px', maxHeight: '200px', overflowY: 'auto' }}>
          {messages.map((msg, index) => (
            <p key={index} style={{ margin: '5px 0' }}>
              <strong>{msg.sender}:</strong> {msg.text}
            </p>
          ))}
        </div>
        <input
          type="text"
          placeholder="Введите сообщение..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleSendMessage();
            }
          }}
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            marginBottom: '8px'
          }}
        />
        <button
          onClick={handleSendMessage}
          style={{
            marginRight: '8px',
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Отправить
        </button>
        <button
          onClick={onClose}
          style={{
            padding: '8px 16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Закрыть
        </button>
      </div>
    </div>
  );
}