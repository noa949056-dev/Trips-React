// src/Layout.jsx
import { NavLink, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <header className="navbar-wrapper">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-icon">🌿</span>
            <span className="brand-name">שבילים</span>
          </div>

          <div className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              בית
            </NavLink>
            <NavLink
              to="/sites"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              אתרים
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}