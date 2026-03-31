import React from 'react';
import './SamPage.css';

function SamPage() {
  return (
    <div className="sam-page">
      <header className="sam-header">
        <img src="https://imgix.bustle.com/uploads/image/2025/6/30/d3e923e6/project-hail-mary.jpg?w=400&h=300&fit=crop&crop=focalpoint&dpr=2&fp-x=0.5518&fp-y=0.39470" alt="Фото Семёна" className="sam-photo" />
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
        
        <section className="sam-movies">
          <h2>Мои любимые фильмы</h2>
          <div className="movies-grid">
            <div className="movie-card">
              <img src="http://images-s.kinorium.com/movie/poster/573253/w1500_55126582.jpg" alt="Джанго Освобождённый" />
              <div className="movie-info">
                <h3>Джанго Освобождённый</h3>
                <p>(2012)</p>
              </div>
            </div>
            <div className="movie-card">
              <img src="https://i.pinimg.com/736x/4e/e2/fe/4ee2fe59c8e3b94073257e37eec9b6d7.jpg" alt="Армагеддец" />
              <div className="movie-info">
                <h3>Армагеддец</h3>
                <p>(2013)</p>
              </div>
            </div>
            <div className="movie-card">
              <img src="https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/6c2897b0-cd2e-4b1a-8e6b-b71542b268b3/1920x" alt="Бегущий по лезвию 2049" />
              <div className="movie-info">
                <h3>Бегущий по лезвию 2049</h3>
                <p>(2017)</p>
              </div>
            </div>
            <div className="movie-card">
              <img src="http://images-s.kinorium.com/movie/poster/1640827/w1500_53530493.jpg" alt="Неогранённые бриллианты" />
              <div className="movie-info">
                <h3>Неогранённые бриллианты</h3>
                <p>(2019)</p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="sam-games">
          <h2>Мои любимые видеоигры</h2>
          <div className="games-grid">
            <div className="game-card">
              <img src="https://i.ebayimg.com/images/g/PGwAAOSwy45kc6pw/s-l1200.jpg" alt="Uncharted 4: A Thief's End" />
              <div className="game-info">
                <h3>Uncharted 4: A Thief's End</h3>
                <p>(2016)</p>
              </div>
            </div>
            <div className="game-card">
              <img src="https://m.media-amazon.com/images/M/MV5BZmFhN2M4ZTgtYTljMi00ZDczLTgwZGQtOWI0NjE0ZmY0NzhlXkEyXkFqcGc@._V1_.jpg" alt="Left 4 Dead 2" />
              <div className="game-info">
                <h3>Left 4 Dead 2</h3>
                <p>(2009)</p>
              </div>
            </div>
            <div className="game-card">
              <img src="https://upload.wikimedia.org/wikipedia/ru/2/21/Disco_Elysium_Poster.png" alt="Disco Elysium" />
              <div className="game-info">
                <h3>Disco Elysium</h3>
                <p>(2019)</p>
              </div>
            </div>
            <div className="game-card">
              <img src="https://upload.wikimedia.org/wikipedia/ru/8/85/BloodMoney.jpg" alt="Hitman: Blood Money" />
              <div className="game-info">
                <h3>Hitman: Blood Money</h3>
                <p>(2006)</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="sam-footer">
        <p>&copy; 2026 Страница Семёна. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default SamPage;