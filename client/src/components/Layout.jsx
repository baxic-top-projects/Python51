import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-brand">
          Python51
        </Link>
        <nav className="layout-nav" aria-label="Основная навигация" />
      </header>
      <main className="layout-main page">
        <Outlet />
      </main>
    </div>
  );
}
