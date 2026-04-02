import React, { createContext, useState, useContext } from 'react';

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([
    { sender: 'Сократ', text: 'Я знаю только то, что ничего не знаю. Как могу помочь тебе в поиске истины?' }
  ]);

  const socratesResponses = [
    'Познай самого себя - вот ключ ко всей мудрости.',
    'Истина рождается в споре, давай поспорим о смысле жизни?',
    'Мера всех вещей - человек, но кто из нас знает меру?',
    'То, что я знаю, так это то, что я ничего не знаю. А что знаешь ты?'
  ];

  const addMessage = (message) => {
    setMessages((prevMessages) => {
      // Проверяем, не выходил ли уже Сократ (по наличию сообщения о выходе)
      const hasExitMessage = prevMessages.some(
          msg => msg.sender === 'Система' && msg.text === 'Сократ вышел из чата'
      );

      // Всегда добавляем сообщение пользователя
      const updatedMessages = [...prevMessages, message];

      // Если сообщение от пользователя и выход ещё не произошёл
      if (message.sender === 'Вы' && !hasExitMessage) {
        // Считаем количество сообщений пользователя (включая текущее)
        const userMessageCount = updatedMessages.filter(m => m.sender === 'Вы').length;

        // Если это 5-е или более сообщение → выход
        if (userMessageCount >= 5) {
          updatedMessages.push({
            sender: 'Система',
            text: 'Сократ вышел из чата'
          });
          return updatedMessages;
        }

        // Иначе (1–4 сообщение) – добавляем случайную НЕПОВТОРЯЮЩУЮСЯ мудрость
        // Собираем тексты уже использованных ответов (исключая начальное приветствие)
        const usedResponses = updatedMessages
            .filter(m => m.sender === 'Сократ' && m !== updatedMessages[0])
            .map(m => m.text);

        const availableResponses = socratesResponses.filter(r => !usedResponses.includes(r));

        if (availableResponses.length > 0) {
          const randomIndex = Math.floor(Math.random() * availableResponses.length);
          updatedMessages.push({
            sender: 'Сократ',
            text: availableResponses[randomIndex]
          });
        } else {
          // Fallback (на всякий случай, хотя по условию не потребуется)
          updatedMessages.push({
            sender: 'Сократ',
            text: 'Я исчерпал свои мудрости... Давай закончим беседу.'
          });
        }
      }

      return updatedMessages;
    });
  };

  return (
      <ChatContext.Provider value={{ messages, addMessage }}>
        {children}
      </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}