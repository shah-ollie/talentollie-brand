'use client';
import { useTheme } from '@/context/ThemeContext';
import { useEffect } from 'react';

export default function ThemeWrapper({ children }) {
  const { theme, isDark } = useTheme();

  useEffect(() => {
    // Apply theme class to body
    if (isDark) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDark]);

  return (
    <div className={isDark ? 'theme-dark' : 'theme-light'}>
      {children}
    </div>
  );
}