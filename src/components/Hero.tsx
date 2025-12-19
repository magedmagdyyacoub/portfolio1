import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import './Hero.css';

export default function Hero() {
  const [isDownloading, setIsDownloading] = useState(false);
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';

  const downloadResume = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 1000);
  };

  return (
    <section id="home" className="hero" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              {t.hero.title} <span className="highlight">{t.hero.titleHighlight}</span>
            </h1>
            <p className="hero-subtitle">
              {t.hero.subtitle}
            </p>
            <p className="hero-description">
              {t.hero.description}
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t.hero.viewWork}
              </button>
              <button 
                className="btn btn-secondary"
                onClick={downloadResume}
              >
                {isDownloading ? t.hero.downloading : t.hero.downloadResume}
              </button>
            </div>
          </div>
          <div className="hero-graphic">
            <div className="avatar-circle">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <rect width="200" height="200" fill="currentColor" rx="20"/>
                <text x="100" y="110" textAnchor="middle" fontSize="60" fill="white" fontWeight="bold">
                  {'</>'}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
