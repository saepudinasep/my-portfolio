'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Language, translations } from '@/lib/translations';

interface LanguageContextValue {
  language: Language;
  mounted: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (typeof translations)[Language];
}

const STORAGE_KEY = 'language';
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('id');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const initial = stored === 'en' || stored === 'id' ? stored : 'id';
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguageState(initial);
    document.documentElement.lang = initial;
    setMounted(true);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Bahasa tetap berubah untuk sesi saat ini jika penyimpanan browser tidak tersedia.
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'id' ? 'en' : 'id');
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({
      language,
      mounted,
      setLanguage,
      toggleLanguage,
      t: translations[language],
    }),
    [language, mounted, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage harus dipakai di dalam <LanguageProvider>');
  }
  return context;
}
