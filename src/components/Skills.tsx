import type { Skill } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import { translations } from '../i18n/translations';
import './Skills.css';

const skillsDataTemplate = (t: typeof translations['en']): Skill[] => [
  {
    category: t.skills.frontend,
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Next.js']
  },
  {
    category: t.skills.backend,
    skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB', 'Firebase', 'REST APIs', 'GraphQL']
  },
  {
    category: t.skills.devops,
    skills: ['Docker', 'Git', 'GitHub Actions', 'AWS', 'Vercel', 'Linux', 'Jest', 'Webpack']
  },
  {
    category: t.skills.other,
    skills: ['Problem Solving', 'System Design', 'Agile', 'Code Review', 'Mentoring', 'CI/CD']
  }
];

export default function Skills() {
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';
  const skillsData = skillsDataTemplate(t as typeof translations['en']);

  return (
    <section id="skills" className="skills" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <h2 className="section-title">{t.skills.title}</h2>
        
        <div className="skills-grid">
          {skillsData.map((skillGroup) => (
            <div key={skillGroup.category} className="skill-category">
              <h3>{skillGroup.category}</h3>
              <div className="skill-tags">
                {skillGroup.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
