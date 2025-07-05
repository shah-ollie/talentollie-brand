'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle-wrapper">
      <button
        className={`theme-toggle ${theme === 'dark' ? 'active' : ''}`}
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        <span className="toggle-track">
          <span className="toggle-thumb">
            <span className="toggle-icon sun-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </span>
            <span className="toggle-icon moon-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </span>
          </span>
        </span>
      </button>
      <style jsx>{`
        .theme-toggle-wrapper {
          display: inline-flex;
          align-items: center;
          margin-left: 20px;
        }

        .theme-toggle {
          position: relative;
          width: 50px;
          height: 26px;
          background: transparent;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
          overflow: hidden;
        }

        .theme-toggle:hover {
          border-color: rgba(255, 255, 255, 0.5);
        }

        .toggle-track {
          display: block;
          width: 100%;
          height: 100%;
          position: relative;
        }

        .toggle-thumb {
          position: absolute;
          top: 50%;
          left: 2px;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .theme-toggle.active .toggle-thumb {
          left: calc(100% - 20px);
          background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%);
        }

        .toggle-icon {
          position: absolute;
          color: white;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sun-icon {
          opacity: 1;
        }

        .moon-icon {
          opacity: 0;
        }

        .theme-toggle.active .sun-icon {
          opacity: 0;
        }

        .theme-toggle.active .moon-icon {
          opacity: 1;
        }

        @media (max-width: 991px) {
          .theme-toggle-wrapper {
            margin-left: 15px;
          }

          .theme-toggle {
            width: 44px;
            height: 24px;
          }

          .toggle-thumb {
            width: 16px;
            height: 16px;
          }

          .theme-toggle.active .toggle-thumb {
            left: calc(100% - 18px);
          }
        }
      `}</style>
    </div>
  );
};

export default ThemeToggle;