import React from 'react';
import './SemenPage.css';

function SemenPage() {
  return (
    <div className="semen-page">
      <header className="semen-header">
        <h1>Страница Семена</h1>
        <p>Добро пожаловать на персональную страницу Семена!</p>
      </header>
      
      <main className="semen-content">
        <section className="semen-about">
          <h2>Обо мне</h2>
          <p>Здесь будет информация о Семене. Семен — талантливый специалист с большим опытом в своей области. Он любит изучать новые технологии и делиться своими знаниями с коллегами.</p>
        </section>
        
        <section className="semen-skills">
          <h2>Навыки</h2>
          <ul>
            <li>Программирование</li>
            <li>Дизайн</li>
            <li>Анализ данных</li>
            <li>Руководство командой</li>
          </ul>
        </section>
        
        <section className="semen-contact">
          <h2>Контакты</h2>
          <p>Свяжитесь со мной: <a href="mailto:semen@example.com">semen@example.com</a></p>
        </section>
      </main>
      
      <footer className="semen-footer">
        <p>&copy; 2026 Страница Семена. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default SemenPage;