import React from 'react';
import { ShoppingBag, LayoutDashboard, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const Navbar = () => {
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="glass sticky-nav">
      <div className="container nav-content">
        <Link to="/" className="nav-logo animate-fade-in delay-100">
          <div className="logo-icon">
            <ShoppingBag size={24} color="var(--accent-primary)" />
          </div>
          <span className="logo-text">Konveksi<span className="logo-accent">Pro</span></span>
        </Link>
        <div className="nav-links animate-fade-in delay-200">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            {t('nav.home')}
          </Link>
          <Link to="/admin" className={`nav-link button-link ${location.pathname === '/admin' ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            {t('nav.admin')}
          </Link>
          <button className="nav-link button-link lang-toggle" onClick={toggleLanguage}>
            <Globe size={16} />
            {language === 'en' ? 'ID' : 'EN'}
          </button>
        </div>
      </div>
      <style>{`
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: var(--glass-border);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .logo-icon {
          background: rgba(16, 185, 129, 0.1);
          padding: 0.5rem;
          border-radius: var(--radius-md);
        }
        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .logo-accent {
          color: var(--accent-primary);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-link {
          color: var(--text-secondary);
          font-weight: 500;
          transition: color var(--transition-fast);
        }
        .nav-link:hover, .nav-link.active {
          color: var(--accent-primary);
        }
        .button-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(16, 185, 129, 0.1);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          border: 1px solid rgba(16, 185, 129, 0.2);
        }
        .button-link:hover {
          background: rgba(16, 185, 129, 0.2);
        }
        .lang-toggle {
          background: transparent;
          border: 1px solid var(--border-color);
          cursor: pointer;
          color: var(--text-primary);
        }
        @media (max-width: 768px) {
          .nav-links { gap: 1rem; }
          .logo-text { display: none; }
          .nav-link { font-size: 0.875rem; }
          .button-link { padding: 0.4rem 0.75rem; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
