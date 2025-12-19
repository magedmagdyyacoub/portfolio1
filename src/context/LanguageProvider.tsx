import { useState, type ReactNode, useEffect } from 'react';
import { LanguageContext, type Language } from './language';

export type { Language };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language | null;
    if (saved) return saved;
    const browserLang = navigator.language.split('-')[0];
    const supportedLangs: Language[] = ['en', 'es', 'fr', 'de', 'ar'];
    return (supportedLangs.includes(browserLang as Language) ? browserLang : 'en') as Language;
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
