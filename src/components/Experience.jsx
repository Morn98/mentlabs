'use client';

import './Experience.css';
import { MdWork, MdSchool } from 'react-icons/md';
import { getTranslations } from '../i18n/translations';

const Experience = ({ locale = 'en' }) => {
  const t = getTranslations(locale).experience;

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title reveal">{t.title}</h2>

        <div className="timeline reveal">
          {t.items.map((exp, index) => (
            <div key={index} className={`timeline-item ${exp.type}`}>
              <div className="timeline-marker">
                <div className="timeline-icon">
                  {exp.type === 'professional' ? (
                    <MdWork size={14} aria-hidden="true" />
                  ) : (
                    <MdSchool size={14} aria-hidden="true" />
                  )}
                </div>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">{exp.title}</h3>
                  <span className="timeline-period">
                    {exp.endDate ? (
                      <>
                        <time dateTime={exp.startDate}>{exp.period.split(' - ')[0]}</time> -{' '}
                        <time dateTime={exp.endDate}>{exp.period.split(' - ')[1]}</time>
                      </>
                    ) : (
                      <>
                        <time dateTime={exp.startDate}>{exp.period.split(' - ')[0]}</time> -{' '}
                        {exp.period.split(' - ')[1] || t.presentLabel}
                      </>
                    )}
                  </span>
                </div>
                <h4 className="timeline-company">
                  {exp.company}
                  {exp.location && <span className="timeline-location"> · {exp.location}</span>}
                </h4>
                <ul className="timeline-responsibilities">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
