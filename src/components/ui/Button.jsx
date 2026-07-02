import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  disabled = false,
  loading = false,
  type = 'button',
  ...props
}) => {
  const buttonClass = `${styles.btn} ${styles[variant]} ${styles[size]} ${
    loading ? styles.loading : ''
  }`;

  const renderContent = () => (
    <>
      {loading && <span className={styles.spinner} />}
      <span className={styles.content}>{children}</span>
    </>
  );

  // If href is provided, check if it's external or internal
  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
    if (isExternal) {
      return (
        <a
          href={href}
          className={buttonClass}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pointer"
          {...props}
        >
          {renderContent()}
        </a>
      );
    } else {
      return (
        <Link
          to={href}
          className={buttonClass}
          data-cursor="pointer"
          {...props}
        >
          {renderContent()}
        </Link>
      );
    }
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
      data-cursor="pointer"
      {...props}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
