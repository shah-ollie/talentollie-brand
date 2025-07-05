'use client';
import { useTheme } from '@/context/ThemeContext';

export default function GradientPageWrapper({ children }) {
  const { isDark } = useTheme();
  
  return children(isDark);
}