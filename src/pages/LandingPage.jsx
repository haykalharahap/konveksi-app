import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';

const LandingPage = () => {
  const { products } = useProducts();
  const { t } = useLanguage();
  const [quantities, setQuantities] = useState({});

  const handleQuantity = (id, delta) => {
    setQuantities(prev => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const newQs = { ...prev };
        delete newQs[id];
        return newQs;
      }
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="landing-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text delay-100">
            <span className="hero-badge pointer-events-none">{t('hero.badge')}</span>
            <h1 className="hero-title">{t('hero.title')}</h1>
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
            <div className="hero-buttons">
              <Button size="lg" onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}>
                {t('hero.catalogBtn')}
              </Button>
              <Button variant="secondary" size="lg" onClick={() => window.location.href = '#'}>
                {t('hero.contactBtn')}
              </Button>
            </div>
          </div>
          <div className="hero-image-wrapper delay-200">
            <img 
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Clothing Manufacturing" 
              className="hero-image"
            />
            <div className="hero-image-overlay"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features glass delay-300">
        <div className="container features-grid">
          <div className="feature">
            <div className="feature-icon"><Star size={24} /></div>
            <h3>{t('feature.1.title')}</h3>
            <p>{t('feature.1.desc')}</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><ShieldCheck size={24} /></div>
            <h3>{t('feature.2.title')}</h3>
            <p>{t('feature.2.desc')}</p>
          </div>
          <div className="feature">
            <div className="feature-icon"><Clock size={24} /></div>
            <h3>{t('feature.3.title')}</h3>
            <p>{t('feature.3.desc')}</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products-section" className="products-section container">
        <div className="section-header">
          <h2>{t('catalog.title')}</h2>
          <p>{t('catalog.desc')}</p>
        </div>
        
        {products.length === 0 ? (
          <div className="empty-state">
            <p>{t('catalog.empty')}</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <Card 
                key={product.id}
                image={product.imageUrl}
                title={product.name}
                price={product.price}
                category={product.category}
              >
                {!quantities[product.id] ? (
                  <Button className="w-full" onClick={() => handleQuantity(product.id, 1)}>
                    {t('product.add')}
                  </Button>
                ) : (
                  <div className="quantity-controls">
                    <Button variant="danger" size="sm" onClick={() => handleQuantity(product.id, -1)}>-</Button>
                    <span className="qty-value">{quantities[product.id]}</span>
                    <Button variant="success" size="sm" onClick={() => handleQuantity(product.id, 1)}>+</Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      <style>{`
        .landing-page {
          padding-bottom: 4rem;
        }

        /* Hero */
        .hero {
          padding: 4rem 0 6rem;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .hero-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-primary);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.875rem;
          margin-bottom: 1.5rem;
        }
        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #0f172a 0%, #334155 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          max-width: 90%;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
        }
        .hero-image-wrapper {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          aspect-ratio: 4/3;
        }
        .hero-image-wrapper::before {
          content: '';
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, var(--accent-primary), transparent, var(--accent-secondary));
          z-index: 0;
        }
        .hero-image {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: calc(var(--radius-lg) - 2px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Features */
        .features {
          padding: 3rem 0;
          margin: 0 1.5rem;
          border-radius: var(--radius-lg);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .feature {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.5rem;
        }
        .feature-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }
        .feature h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .feature p {
          font-size: 0.95rem;
        }

        /* Products Section */
        .products-section {
          padding-top: 6rem;
        }
        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .section-header h2 {
          background: linear-gradient(to right, #0f172a, #475569);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }
        .w-full {
          width: 100%;
        }
        .empty-state {
          text-align: center;
          padding: 4rem;
          background: var(--bg-tertiary);
          border: 1px dashed var(--border-color);
          border-radius: var(--radius-lg);
          color: var(--text-muted);
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: rgba(0, 0, 0, 0.02);
          border-radius: var(--radius-md);
          padding: 0.25rem 0.5rem;
          border: 1px solid var(--border-color);
        }
        .qty-value {
          font-weight: 600;
          font-size: 1.125rem;
          width: 40px;
          text-align: center;
          color: var(--text-primary);
        }
        .quantity-controls .btn-sm {
          padding: 0.25rem 0.75rem;
          font-size: 1.25rem;
          line-height: 1;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtitle {
            margin: 0 auto 2.5rem;
          }
          .hero-buttons {
            justify-content: center;
          }
          .features-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
        @media (max-width: 768px) {
          .hero { min-height: 50vh; padding: 2rem 0; }
          .hero-title { font-size: 2.25rem; }
          .hero-subtitle { font-size: 1rem; }
          .hero-buttons { flex-direction: column; width: 100%; gap: 1rem; }
          .products-grid { gap: 1rem; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
