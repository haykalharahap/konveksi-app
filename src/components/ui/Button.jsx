import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick, 
  type = 'button',
  disabled = false,
  ...props 
}) => {
  const getVariantStyles = () => {
    switch(variant) {
      case 'primary': return 'btn-primary';
      case 'secondary': return 'btn-secondary';
      case 'outline': return 'btn-outline';
      case 'danger': return 'btn-danger';
      case 'success': return 'btn-success';
      default: return 'btn-primary';
    }
  };

  const getSizeStyles = () => {
    switch(size) {
      case 'sm': return 'btn-sm';
      case 'md': return 'btn-md';
      case 'lg': return 'btn-lg';
      default: return 'btn-md';
    }
  };

  return (
    <>
      <button 
        type={type}
        className={`btn ${getVariantStyles()} ${getSizeStyles()} ${className}`}
        onClick={onClick}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
      <style>{`
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: inherit;
          font-weight: 600;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          border: none;
          outline: none;
        }
        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        }
        .btn-md {
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
        }
        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.125rem;
          border-radius: var(--radius-lg);
        }
        
        .btn-primary {
          background-color: var(--accent-primary);
          color: white;
          box-shadow: 0 4px 14px 0 rgba(16, 185, 129, 0.39);
        }
        .btn-primary:hover:not(:disabled) {
          background-color: var(--accent-primary-hover);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }
        
        .btn-secondary {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }
        .btn-secondary:hover:not(:disabled) {
          background-color: var(--border-color);
          transform: translateY(-2px);
        }
        
        .btn-outline {
          background-color: transparent;
          color: var(--accent-primary);
          border: 2px solid var(--accent-primary);
        }
        .btn-outline:hover:not(:disabled) {
          background-color: rgba(16, 185, 129, 0.1);
        }

        .btn-danger {
          background-color: var(--danger);
          color: white;
        }
        .btn-danger:hover:not(:disabled) {
          background-color: var(--danger-hover);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px 0 rgba(239, 68, 68, 0.39);
        }
        
        .btn-success {
          background-color: var(--success);
          color: white;
        }
        .btn-success:hover:not(:disabled) {
          background-color: var(--success-hover);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px 0 rgba(16, 185, 129, 0.39);
        }
      `}</style>
    </>
  );
};

export default Button;
