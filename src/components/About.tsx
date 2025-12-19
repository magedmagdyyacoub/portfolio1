import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import './About.css';

export default function About() {
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';

  return (
    <section id="about" className="about" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <h2 className="section-title">{t.about.title}</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>{t.about.bio1}</p>
            <p>{t.about.bio2}</p>
            <p>{t.about.bio3}</p>
          </div>

          <div className="about-stats">
            <div className="stat">
              <h3>5+</h3>
              <p>{t.about.experience}</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>{t.about.projectsCompleted}</p>
            </div>
            <div className="stat">
              <h3>30+</h3>
              <p>{t.about.happyClients}</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>{t.about.codeQuality}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
