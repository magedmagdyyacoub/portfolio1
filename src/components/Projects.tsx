import { useState } from 'react';
import type { Project } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../i18n/useTranslations';
import { translations } from '../i18n/translations';
import './Projects.css';

const projectsDataTemplate = (t: typeof translations['en']): Project[] => [
  {
    id: 1,
    title: t.projects.ecommerce,
    description: t.projects.ecommerceDesc,
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    imageUrl: 'https://via.placeholder.com/400x250?text=E-Commerce+Platform',
    demoUrl: '#',
    githubUrl: '#',
    featured: true
  },
  {
    id: 2,
    title: t.projects.taskApp,
    description: t.projects.taskDesc,
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
    imageUrl: 'https://via.placeholder.com/400x250?text=Task+Management',
    demoUrl: '#',
    githubUrl: '#',
    featured: true
  },
  {
    id: 3,
    title: t.projects.analytics,
    description: t.projects.analyticsDesc,
    technologies: ['React', 'Chart.js', 'Node.js', 'MongoDB'],
    imageUrl: 'https://via.placeholder.com/400x250?text=Social+Analytics',
    demoUrl: '#',
    githubUrl: '#',
    featured: false
  },
  {
    id: 4,
    title: t.projects.chatApp,
    description: t.projects.chatDesc,
    technologies: ['React', 'OpenAI API', 'Express', 'Socket.io'],
    imageUrl: 'https://via.placeholder.com/400x250?text=AI+Chat+App',
    demoUrl: '#',
    githubUrl: '#',
    featured: true
  },
  {
    id: 5,
    title: t.projects.weather,
    description: t.projects.weatherDesc,
    technologies: ['React', 'Weather API', 'Mapbox', 'D3.js'],
    imageUrl: 'https://via.placeholder.com/400x250?text=Weather+Dashboard',
    demoUrl: '#',
    githubUrl: '#',
    featured: false
  },
  {
    id: 6,
    title: t.projects.learning,
    description: t.projects.learningDesc,
    technologies: ['Next.js', 'Express', 'PostgreSQL', 'Stripe'],
    imageUrl: 'https://via.placeholder.com/400x250?text=Learning+Platform',
    demoUrl: '#',
    githubUrl: '#',
    featured: false
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const { language } = useLanguage();
  const t = useTranslations();
  const isRTL = language === 'ar';
  const projectsData = projectsDataTemplate(t as typeof translations['en']);

  const filteredProjects = filter === 'featured'
    ? projectsData.filter(p => p.featured)
    : projectsData;

  return (
    <section id="projects" className="projects" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <h2 className="section-title">{t.projects.title}</h2>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {t.projects.all}
          </button>
          <button
            className={`filter-btn ${filter === 'featured' ? 'active' : ''}`}
            onClick={() => setFilter('featured')}
          >
            {t.projects.featured}
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.imageUrl} alt={project.title} />
                <div className="project-overlay">
                  <a href={project.demoUrl} className="project-link">{t.projects.viewDemo}</a>
                  <a href={project.githubUrl} className="project-link">{t.projects.github}</a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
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
