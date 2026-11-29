'use client';

import './Projects.css';
import { FaGithub } from 'react-icons/fa';
import { FiCheck, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    name: 'Work-Tracker',
    period: '2025',
    description: 'Modern time-tracking web app with live timer, manual entries, statistics visualization, and project organization. Built with a dual-layer persistence model combining localStorage for offline-first UX and Supabase for authenticated multi-device sync.',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'],
    highlights: ['Multi-Device Sync', 'Authentication', 'Offline-First Support'],
    git: 'https://github.com/Morn98/work-tracker',
    link: 'https://work-tracker-vc.vercel.app/'
  },
  {
    name: 'PoC Zero Trust in Container-Based Applications',
    period: '2023 - 2024',
    description: 'Master’s thesis Proof of Concept implementing Zero Trust security principles for containerized microservice architectures, including PKI-based identity, IAM policies, and client posture checks.',
    technologies: ['Java', 'Spring Boot', 'Docker'],
    highlights: ['PKI', 'IAM', 'Client Posture']
  },
  {
    name: 'Aktiv App',
    period: '2021',
    description: 'Community platform connecting local associations, public institutions, non-profits, and cultural providers with residents. Successfully tested and handed over to the customer for ongoing production operation.',
    technologies: ['Docker', 'Node.js', 'Flutter', 'Nginx'],
    highlights: ['Production App', 'Customer Handover'],
    git: 'https://github.com/Morn98/Aktiv-App'
  },
  {
    name: 'CarrierTracking',
    period: '2021',
    description: 'Digital load carrier tracking solution using 3D modeling (Unity 3D), QR code positioning, and real-time synchronization between physical warehouse layouts and digital twins — eliminating discrepancies between 2D planning and shop-floor reality.',
    technologies: ['C#', 'Unity'],
    highlights: ['Production App', '3D Digital Twin'],
    git: 'https://github.com/Morn98/CarrierTracking'
  },
  {
    name: 'Encryptio',
    period: '2023',
    description: 'Python utility to encrypt strings, decrypt files, and automatically detect the encryption algorithm used on encrypted files.',
    technologies: ['Python'],
    highlights: ['Encryption Algorithm Detection'],
    git: 'https://github.com/Morn98/encryptio'
  },
  {
    name: 'TypeRush',
    period: '2025',
    description: 'A fast-paced typing contest web app with randomized texts, multiple time modes, and a local leaderboard.',
    technologies: ['React', 'Vite'],
    highlights: ['Local only', 'Leaderboard', 'English / German support', 'Random Word API'],
    git: 'https://github.com/Morn98/TypeRush'
  },
  {
    name: 'YouTube-2-AppleMusic',
    period: '2025',
    description: 'A Chrome extension for macOS that opens YouTube music videos directly in Apple Music with one click.',
    technologies: ['JavaScript', 'Manifest v3'],
    highlights: ['Title cleanup', 'Apple Music', 'YouTube'],
    git: 'https://github.com/Morn98/YouTube-2-AppleMusic'
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title reveal">Side Projects</h2>
        <p className="section-subtitle reveal">
          A selection of applications and security-focused tools built to solve real-world problems
        </p>

        <div className="projects-timeline reveal">
          {projects.map((project, index) => (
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
                      aria-label="View source code on GitHub"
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
                      aria-label="View live application"
                    >
                      <FiExternalLink size={20} aria-hidden="true" />
                      <span>Visit App</span>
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
