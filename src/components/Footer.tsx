import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';

  return (
    <footer className="footer" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Dev Portfolio</h4>
            <p>{t.footer.description}</p>
          </div>

          <div className="footer-section">
            <h4>{t.footer.quickLinks}</h4>
            <ul>
              <li><a href="#home">{t.nav.home}</a></li>
              <li><a href="#about">{t.nav.about}</a></li>
              <li><a href="#projects">{t.nav.projects}</a></li>
              <li><a href="#contact">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>{t.footer.followLinks}</h4>
            <div className="footer-socials">
              <a href="#">GitHub</a>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
