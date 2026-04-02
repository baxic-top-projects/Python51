import React from 'react';
import './NataliaPage.css';
import './NataliaPage.css';

function NataliaPage() {
  // Данные, аналогичные странице Алексея
  const profileData = {
    name: 'Наталия Еськина',
    title: 'Frontend-разработчик',
    avatar: '/images/avatar3.jpg',
    skills: ['React', 'JavaScript', 'HTML/CSS', 'UI-дизайн'],
    projects: [
      {
        image: '/images/project1.jpg',
        title: 'Сайт для кофейни',
        description: 'Современный адаптивный сайт с интеграцией онлайн-оплаты',
        link: '#'
      },
      {
        image: '/images/project2.jpg',
        title: 'Мобильное приложение',
        description: 'Приложение для фитнеса с трекером активности',
        link: '#'
      },
      {
        image: '/images/project3.jpg',
        title: 'Корпоративный портал',
        description: 'Интранет-решение для крупной компании',
        link: '#'
      }
    ],
    reviews: [
      {
        avatar: '/images/avatar1.jpg',
        name: 'Никита Подольский',
        text: 'Отличная работа! Всё сделали в срок и с высоким качеством.'
      },
      {
        avatar: '/images/avatar2.jpg',
        name: 'Семен Истюков',
        text: 'Профессиональный подход и внимательное отношение к деталям.'
      },
      {
        avatar: '/images/avatar3.jpg',
        name: 'Наталья Еськина',
        text: 'Очень довольны результатом сотрудничества. Рекомендуем!'
      }
    ],
    contacts: {
      address: 'г. Москва, ул. Тверская, 10',
      phone: '+7 (926) 123-45-67',
      email: 'natalia.eskina@example.com'
    }
  };
  return (
    <div className="natalia-page">
      <header className="profile-header">
        <img src={profileData.avatar} alt="Фотография профиля" className="profile-photo" />
        <h1>{profileData.name}</h1>
        <p>{profileData.title}</p>
      </header>

      <div className="content">
        <section className="about-section natalia-page-card">
          <h2>О себе</h2>
          <ul className="skills-list">
            {profileData.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="portfolio-section natalia-page-card">
          <h2>Портфолио</h2>
          <div className="projects-grid">
            {profileData.projects.map((project, index) => (
              <div key={index} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.title === 'Мобильное приложение' ? 
                    <a href="/snake" className="project-link">Играть</a> :
                    <a href={project.link} className="project-link">Посмотреть проект</a>
                  }
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reviews-section natalia-page-card">
          <h2>Отзывы клиентов</h2>
          <div className="reviews-grid">
            {profileData.reviews.map((review, index) => (
              <div key={index} className="review-card">
                <img src={review.avatar} alt={review.name} className="avatar" />
                <div className="review-content">
                  <h4>{review.name}</h4>
                  <p>{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="contacts-section natalia-page-card">
          <h2>Контакты</h2>
          <div className="contacts-info">
            <p>Адрес: {profileData.contacts.address}</p>
            <p>Телефон: <a href={`tel:${profileData.contacts.phone.replace(/\D/g, '')}`}>{profileData.contacts.phone}</a></p>
            <p>Email: <a href={`mailto:${profileData.contacts.email}`}>{profileData.contacts.email}</a></p>
          </div>
          <div className="social-links">
            <a href="#" aria-label="GitHub">
              <img src="/icons/github.svg" alt="GitHub" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <img src="/icons/linkedin.svg" alt="LinkedIn" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src="/icons/twitter.svg" alt="Twitter" />
            </a>
          </div>
          <div className="contact-form">
            <h3>Форма обратной связи</h3>
            <form>
              <input type="text" placeholder="Ваше имя *" required />
              <input type="email" placeholder="Ваш email *" required />
              <textarea placeholder="Ваше сообщение *" required></textarea>
              <button type="submit">Отправить</button>
            </form>
          </div>
        </section>
      </div>
      
      <footer className="natalia-footer">
        <p>© 2026 Страница Наталии. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default NataliaPage;