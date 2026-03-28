import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="footer animate-fade-in delay-300">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>Konveksi<span className="logo-accent">Pro</span></h3>
          <p>{t('footer.desc')}</p>
        </div>
        <div className="footer-links">
          <h4>{t('footer.links')}</h4>
          <a href="/">{t('footer.products')}</a>
          <a href="#">{t('footer.about')}</a>
          <a href="#">{t('footer.contactUs')}</a>
        </div>
        <div className="footer-contact">
          <h4>{t('footer.contactHeader')}</h4>
          <p>Email: hello@konveksipro.com</p>
          <p>Phone: +62 812 3456 7890</p>
          <p>Jakarta, Indonesia</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} KonveksiPro. {t('footer.rights')}</p>
      </div>
      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: var(--glass-border);
          padding-top: 4rem;
          margin-top: auto;
        }
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        .footer-brand h3 {
          margin-bottom: 1rem;
        }
        .logo-accent {
          color: var(--accent-primary);
        }
        .footer-brand p {
          max-width: 400px;
        }
        .footer-links, .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-links h4, .footer-contact h4 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: var(--text-secondary);
          width: fit-content;
        }
        .footer-links a:hover {
          color: var(--accent-primary);
        }
        .footer-bottom {
          text-align: center;
          padding: 1.5rem 0;
          border-top: var(--glass-border);
          color: var(--text-muted);
          font-size: 0.875rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
