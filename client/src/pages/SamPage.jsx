import React from 'react';
import './SamPage.css';

function SamPage() {
  return (
    <div className="sam-page">
      <header className="sam-header">
        <h1>Страница Семёна</h1>
        <p>Добро пожаловать на персональную страницу Семёна!</p>
      </header>
      
      <main className="sam-content">
        <section className="sam-about">
          <h2>Обо мне</h2>
          <p>Здесь будет информация о Семёне. Семён — талантливый специалист с большим опытом в своей области. Он любит изучать новые технологии и делиться своими знаниями с коллегами.</p>
        </section>
        
        <section className="sam-skills">
          <h2>Навыки</h2>
          <ul>
            <li>Программирование</li>
            <li>Дизайн</li>
            <li>Анализ данных</li>
            <li>Руководство командой</li>
          </ul>
        </section>
        
        <section className="sam-contact">
          <h2>Контакты</h2>
          <p>Свяжитесь со мной: <a href="mailto:SamEast@example.com">SamEast@example.com</a></p>
        </section>
      </main>
      
      <footer className="sam-footer">
        <p>&copy; 2026 Страница Семёна. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default SamPage;