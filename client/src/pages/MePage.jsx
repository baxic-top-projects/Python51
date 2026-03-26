import React from 'react';
import './MePage.css';


function MePage() {
  // Стейт для хранения данных пользователя
  const userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://via.placeholder.com/150',
    joinedDate: '2024-01-15',
    achievements: ['First Achievement', 'Second Achievement', 'Third Achievement']
  };
  return (
    <div className="me-page">
      <h1>My Personal Page</h1>
      <p>Welcome to your personal space! This is a fully styled page with modern CSS design.</p>
      
      <div className="content">
        <div className="me-page-card">
          <h3>About Me</h3>
          <p>Hi, I'm {userData.name}! Member since {userData.joinedDate}. This is my personal space where I can showcase my profile and achievements.</p>
        </div>
        
        <div className="me-page-card">
          <h3>Profile</h3>
          <div className="profile-info">
            <img src={userData.avatar} alt="Profile" className="profile-avatar" />
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>Member since:</strong> {userData.joinedDate}</p>
          </div>
        </div>
        
        <div className="me-page-card">
          <h3>Achievements</h3>
          <ul className="achievements-list">
            {userData.achievements.map((achievement, index) => (
              <li key={index} className="achievement-item">{achievement}</li>
            ))}
          </ul>
        </div>
        
        <div className="me-page-card">
          <h3>Settings</h3>
          <p>Manage your account settings and preferences from this section.</p>
          <button className="settings-button">Edit Profile</button>
          <button className="settings-button">Change Password</button>
        </div>
      </div>
    </div>
  );
}

export default MePage;