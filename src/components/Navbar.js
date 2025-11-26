import React from 'react';
import './Navbar.css';

const Navbar = ({ transparent }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${transparent ? 'transparent' : ''}`}>
      <div className="nav-left">
        <button className="nav-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </button>
      </div>

      <div className="nav-center">
        <div onClick={scrollToTop} className="logo" style={{ cursor: 'pointer' }}>
          <svg width="50" height="50" viewBox="0 0 100 100" fill="none">
            <path d="M50 5 L65 20 L80 20 L80 35 L95 50 L80 65 L80 80 L65 80 L50 95 L35 80 L20 80 L20 65 L5 50 L20 35 L20 20 L35 20 Z" fill="#006039"/>
            <circle cx="50" cy="50" r="20" fill="#006039"/>
            <path d="M35 45 L45 45 L50 30 L55 45 L65 45 L57 53 L60 65 L50 58 L40 65 L43 53 Z" fill="#c9a227"/>
          </svg>
        </div>
      </div>

      <div className="nav-right">
        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <span>Search</span>
        </button>

        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>Store locator</span>
        </button>

        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <span>Favourites</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
