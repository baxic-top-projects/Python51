import { Link, Outlet } from 'react-router-dom';
import './Layout.css';
import Navbar from './Navbar';
import ChatWidget from './Chat/ChatWidget';

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">

        <Navbar />
      </header>
      <main className="layout-main page">
        <Outlet />
      </main>
      <ChatWidget />
    </div>
  );
}
