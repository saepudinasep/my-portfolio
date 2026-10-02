'use client';

import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`w-10 h-10 rounded-full flex items-center justify-center border border-border bg-surface/60 text-text hover:border-primary hover:text-primary transition cursor-pointer ${className}`}
    >
      {/* sebelum mounted, ikon disembunyikan agar tidak mismatch saat hydration */}
      {mounted && (isDark ? <LuSun size={18} /> : <LuMoon size={18} />)}
    </button>
  );
}
