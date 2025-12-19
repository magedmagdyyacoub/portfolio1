import { useLanguage } from '../hooks/useLanguage';
import { translations } from './translations';

export function useTranslations() {
  const { language } = useLanguage();
  return translations[language as keyof typeof translations];
}
