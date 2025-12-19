import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import ThemeToggle from './ThemeToggle';
import LanguageSelector from './LanguageSelector';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="header" dir={isRTL ? 'rtl' : 'ltr'}>
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <h1 className="logo">Dev Portfolio</h1>
          </div>

          <button
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><button onClick={() => scrollToSection('home')}>{t.nav.home}</button></li>
            <li><button onClick={() => scrollToSection('about')}>{t.nav.about}</button></li>
            <li><button onClick={() => scrollToSection('skills')}>{t.nav.skills}</button></li>
            <li><button onClick={() => scrollToSection('experience')}>{t.nav.experience}</button></li>
            <li><button onClick={() => scrollToSection('projects')}>{t.nav.projects}</button></li>
            <li><button onClick={() => scrollToSection('contact')}>{t.nav.contact}</button></li>
          </ul>

          <div className="header-controls">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
