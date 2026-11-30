'use client';

import './Projects.css';
import { FaGithub } from 'react-icons/fa';
import { FiCheck, FiExternalLink } from 'react-icons/fi';
import { getTranslations } from '../i18n/translations';

const Projects = ({ locale = 'en' }) => {
  const t = getTranslations(locale).projects;

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title reveal">{t.title}</h2>
        <p className="section-subtitle reveal">{t.subtitle}</p>

        <div className="projects-timeline reveal">
          {t.items.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3 className="project-name">{project.name}</h3>
                <span className="project-period">{project.period}</span>
              </div>
              <p className="project-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              {project.highlights && (
                <div className="project-highlights">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <div key={highlightIndex} className="highlight-item">
                      <FiCheck size={16} aria-hidden="true" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              )}

              {(project.git || project.link) && (
                <div className="project-links">
                  {project.git && (
                    <a
                      href={project.git}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={t.githubAria}
                    >
                      <FaGithub size={20} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                      aria-label={t.liveAria}
                    >
                      <FiExternalLink size={20} aria-hidden="true" />
                      <span>{t.visitApp}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
