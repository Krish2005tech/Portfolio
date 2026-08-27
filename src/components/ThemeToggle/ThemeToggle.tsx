import React from 'react';
import { useTheme } from '../../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className='w-10 h-10 rounded-full flex items-center justify-center border border-ink/10 dark:border-light/10 bg-paper/80 dark:bg-bg/80 backdrop-blur-sm text-ink dark:text-light transition-all duration-300 hover:border-accent hover:text-accent font-mono shadow-sm'
      aria-label='Toggle theme'
    >
      {isDark ? '☼' : '◐'}
    </button>
  );
};
