import type { Experience as ExperienceType } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import { translations } from '../i18n/translations';
import './Experience.css';

const experiencesTemplate = (t: typeof translations['en']): ExperienceType[] => [
  {
    id: 1,
    company: t.experience.companyTech,
    position: t.experience.seniorPosition,
    period: t.experience.period1,
    description: t.experience.description1,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS']
  },
  {
    id: 2,
    company: t.experience.companyDigital,
    position: t.experience.developerPosition,
    period: t.experience.period2,
    description: t.experience.description2,
    technologies: ['React', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS']
  },
  {
    id: 3,
    company: t.experience.companyStartup,
    position: t.experience.juniorPosition,
    period: t.experience.period3,
    description: t.experience.description3,
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Firebase']
  }
];

export default function Experience() {
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';
  const experiences = experiencesTemplate(t as typeof translations['en']);

  return (
    <section id="experience" className="experience" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <h2 className="section-title">{t.experience.title}</h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.position}</h3>
                  <span className="company">{exp.company}</span>
                  <span className="period">{exp.period}</span>
                </div>
                <p className="description">{exp.description}</p>
                <div className="tech-stack">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
