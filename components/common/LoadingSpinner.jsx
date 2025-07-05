'use client';

import React from 'react';
import PropTypes from 'prop-types';

/**
 * LoadingSpinner - A reusable loading indicator component
 * Can be used for lazy loading, data fetching, etc.
 */
const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'gradient',
  fullScreen = false,
  text = 'Loading...',
  showText = false 
}) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large',
  };
  
  const colorClasses = {
    gradient: 'spinner-gradient',
    primary: 'spinner-primary',
    dark: 'spinner-dark',
    light: 'spinner-light',
  };
  
  const spinner = (
    <div className={`loading-spinner ${sizeClasses[size]} ${colorClasses[color]}`}>
      <div className="spinner-circle">
        <div className="spinner-inner"></div>
      </div>
      {showText && <p className="spinner-text mt-3">{text}</p>}
    </div>
  );
  
  if (fullScreen) {
    return (
      <div className="loading-spinner-fullscreen">
        {spinner}
      </div>
    );
  }
  
  return (
    <div className="loading-spinner-container">
      {spinner}
    </div>
  );
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  color: PropTypes.oneOf(['gradient', 'primary', 'dark', 'light']),
  fullScreen: PropTypes.bool,
  text: PropTypes.string,
  showText: PropTypes.bool,
};

export default LoadingSpinner;

// Add corresponding styles to your CSS
const spinnerStyles = `
.loading-spinner-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
}

.loading-spinner-fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.9);
  z-index: 9999;
}

.dark-mode .loading-spinner-fullscreen {
  background-color: rgba(0, 0, 0, 0.9);
}

.loading-spinner {
  text-align: center;
}

.spinner-circle {
  display: inline-block;
  position: relative;
}

.spinner-inner {
  border-radius: 50%;
  border-style: solid;
  animation: spin 1s linear infinite;
}

/* Sizes */
.spinner-small .spinner-inner {
  width: 24px;
  height: 24px;
  border-width: 2px;
}

.spinner-medium .spinner-inner {
  width: 40px;
  height: 40px;
  border-width: 3px;
}

.spinner-large .spinner-inner {
  width: 60px;
  height: 60px;
  border-width: 4px;
}

/* Colors */
.spinner-gradient .spinner-inner {
  border-color: #667eea;
  border-top-color: transparent;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
}

.spinner-primary .spinner-inner {
  border-color: #667eea;
  border-top-color: transparent;
}

.spinner-dark .spinner-inner {
  border-color: #333;
  border-top-color: transparent;
}

.spinner-light .spinner-inner {
  border-color: #fff;
  border-top-color: transparent;
}

.spinner-text {
  margin: 0;
  color: #666;
}

.dark-mode .spinner-text {
  color: #ccc;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;