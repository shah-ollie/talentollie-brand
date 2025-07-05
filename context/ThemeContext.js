'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    setIsLoading(false);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    // Ensure navigation remains visible during theme switch
    const mainNav = document.querySelector('.main-nav');
    if (mainNav) {
      mainNav.style.opacity = '1';
      mainNav.style.visibility = 'visible';
    }
    
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Force a small delay to ensure DOM updates properly
    setTimeout(() => {
      window.dispatchEvent(new Event('themeChanged'));
    }, 10);
  };

  const value = {
    theme,
    toggleTheme,
    isLoading,
    isDark: theme === 'dark'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};