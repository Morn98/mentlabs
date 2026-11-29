'use client';

import './Skills.css';
import { FiExternalLink } from 'react-icons/fi';
import { getTranslations } from '../i18n/translations';

const Skills = ({ locale = 'en' }) => {
  const t = getTranslations(locale).skills;

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title reveal">{t.title}</h2>

        <div className="skills-categories reveal">
          {t.categories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="certifications-section reveal">
          <h3 className="subsection-title">{t.certificationsTitle}</h3>
          <div className="certifications-container">
            <div className="featured-certs">
              {t.featuredCertifications.map((cert, index) => (
                <a
                  key={index}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="featured-cert-card"
                >
                  <div className="featured-cert-header">
                    <div className="cert-info">
                      <span className="featured-cert-badge">{cert.badge}</span>
                      <span className="featured-cert-name">{cert.name}</span>
                      <span className="cert-meta">
                        {cert.issuer} · {cert.year}
                      </span>
                    </div>
                    <FiExternalLink size={16} className="cert-link-icon" aria-hidden="true" />
                  </div>
                  <p className="featured-cert-description">{cert.description}</p>
                </a>
              ))}
            </div>

            <div className="compact-certs-group">
              <h4 className="compact-certs-label">{t.tryHackMeLabel}</h4>
              <div className="compact-certs-list">
                {t.tryHackMePaths.map((cert, index) => (
                  <a
                    key={index}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="compact-cert-chip"
                    title={cert.description}
                  >
                    <span className="compact-cert-name">{cert.name}</span>
                    <span className="compact-cert-year">{cert.year}</span>
                    <FiExternalLink size={12} className="cert-link-icon" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
