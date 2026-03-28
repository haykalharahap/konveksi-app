import React from 'react';

const Card = ({ image, title, price, category, children, className = '' }) => {
  return (
    <div className={`glass-card product-card ${className}`}>
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" loading="lazy" />
        <span className="card-badge">{category}</span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">Rp {price.toLocaleString('id-ID')}</p>
        <div className="card-actions">
          {children}
        </div>
      </div>
      
      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          padding: 1rem;
          gap: 1rem;
          overflow: hidden;
        }
        .card-image-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .card-image {
          transform: scale(1.05);
        }
        .card-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .card-content {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .card-title {
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }
        .card-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accent-primary);
          margin-bottom: 1rem;
        }
        .card-actions {
          margin-top: auto;
          display: flex;
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default Card;
