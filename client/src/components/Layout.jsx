import { Link, Outlet } from 'react-router-dom';
import './Layout.css';
import Navbar from './Navbar';
import { ChatButton, ChatDialog } from './Chat';
import { useState } from 'react';

export default function Layout() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-brand">
          Python51
        </Link>
        <Navbar />
      </header>
      <main className="layout-main page">
        <Outlet />
      </main>
      <ChatButton onClick={() => setIsChatOpen(true)} />
      <ChatDialog isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
