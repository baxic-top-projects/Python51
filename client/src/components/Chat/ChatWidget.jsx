import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import './ChatWidget.css';

export default function ChatWidget() {
    const { messages, addMessage } = useChat();
    const [isOpen, setIsOpen] = useState(true);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false); // для будущего индикатора
    const messagesEndRef = useRef(null);

    // Проверяем, активен ли чат (Сократ ещё не вышел)
    const isChatActive = !messages.some(
        msg => msg.sender === 'Система' && msg.text === 'Сократ вышел из чата'
    );

    // Автоскролл вниз при новых сообщениях
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;
        if (!isChatActive) return; // Сократ вышел – нельзя писать

        addMessage({ sender: 'Вы', text: inputValue });
        setInputValue('');
    };

    // Функция для получения иконки отправителя
    const getSenderIcon = (sender) => {
        switch (sender) {
            case 'Вы': return '👤';
            case 'Сократ': return '🏛️';
            case 'Система': return '⚙️';
            default: return '💬';
        }
    };

    return (
        <>
            {/* Окно чата */}
            <div className={`chat-widget ${isOpen ? 'chat-widget--open' : 'chat-widget--closed'}`}>
                <div className="chat-widget__container">
                    <div className="chat-widget__header">
                        <div className="chat-widget__title">
                            <span className="chat-widget__icon">🏛️</span>
                            <h3>Диалог с Сократом</h3>
                        </div>
                        <button
                            className="chat-widget__close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Закрыть чат"
                        >
                            ×
                        </button>
                    </div>

                    <div className="chat-widget__messages">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`message message--${msg.sender === 'Вы' ? 'outgoing' : 'incoming'}`}
                            >
                                <div className="message__avatar">
                                    {getSenderIcon(msg.sender)}
                                </div>
                                <div className="message__bubble">
                                    <div className="message__sender">{msg.sender}</div>
                                    <div className="message__text">{msg.text}</div>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message message--incoming message--typing">
                                <div className="message__avatar">🏛️</div>
                                <div className="message__bubble">
                                    <div className="typing-indicator">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="chat-widget__input-area">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder={isChatActive ? "Напишите Сократу..." : "Чат завершён"}
                            disabled={!isChatActive}
                            className="chat-widget__input"
                        />
                        <button
                            onClick={handleSendMessage}
                            disabled={!isChatActive || !inputValue.trim()}
                            className="chat-widget__send"
                            aria-label="Отправить"
                        >
                            ➤
                        </button>
                    </div>
                </div>
            </div>

            {/* Кнопка открытия чата (плавающая) */}
            {!isOpen && (
                <button
                    className="chat-fab"
                    onClick={() => setIsOpen(true)}
                    aria-label="Открыть чат"
                >
                    💬
                </button>
            )}
        </>
    );
}