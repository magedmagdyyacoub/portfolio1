import { createContext } from 'react';

export type Language = 'en' | 'es' | 'fr' | 'de' | 'ar';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// @ts-ignore Fast refresh - context creation
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
