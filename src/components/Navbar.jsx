import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout, getRefresh } from '../api';
import './Navbar.css';

export default function Navbar() {
  const { isAuth, user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try { await logout(getRefresh()); } catch {}
    signOut();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">AVITO</span>
          <span className="logo-dot">•</span>
          <span className="logo-sub">STORE</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
            Товары
          </Link>
          <Link to="/categories" className={`nav-link ${isActive('/categories') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
            Категории
          </Link>
          {isAuth && (
            <>
              <Link to="/cart" className={`nav-link ${isActive('/cart') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                🛒 Корзина
              </Link>
              <Link to="/favorites" className={`nav-link ${isActive('/favorites') ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                ♡ Избранное
              </Link>
            </>
          )}
        </div>

        <div className="navbar-auth">
          {isAuth ? (
            <div className="navbar-user">
              <span className="nav-username">{user?.username}</span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">Выйти</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Войти</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Регистрация</Link>
            </>
          )}
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </nav>
  );
}
