'use client';

import { LuLanguages } from 'react-icons/lu';
import { useLanguage } from './LanguageProvider';

export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { language, mounted, toggleLanguage, t } = useLanguage();
  const label =
    language === 'id' ? t.language.switchToEnglish : t.language.switchToIndonesian;

  return (
    <button
      type='button'
      onClick={toggleLanguage}
      aria-label={label}
      title={label}
      className={`h-10 rounded-full flex items-center justify-center gap-1.5 px-3 border border-border bg-surface/60 text-text hover:border-primary hover:text-primary transition cursor-pointer ${className}`}
    >
      <LuLanguages size={18} />
      {mounted && <span className='text-xs font-semibold'>{language.toUpperCase()}</span>}
    </button>
  );
}
