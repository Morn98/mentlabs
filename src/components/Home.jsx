'use client';

import { getTranslations } from '../i18n/translations';
import './Home.css';

const Home = ({ locale = 'en' }) => {
  const t = getTranslations(locale).home;

  return (
    <section id="home" className="section home-section">
      <div className="home-grid-bg" aria-hidden="true" />
      <div className="home-glow" aria-hidden="true" />
      <div className="container">
        <div className="home-content">
          <div className="home-text">
            <div className="terminal-prefix stagger-1">
              <span className="terminal-symbol">&gt;</span>
              <span className="terminal-path">~/moritz</span>
            </div>
            <h1 className="home-title stagger-2">
              <span className="home-title-typed">Moritz Nentwig</span>
            </h1>
            <p className="home-subtitle stagger-3">{t.subtitle}</p>
            <p className="home-description stagger-4">{t.description}</p>
            <div className="home-cta stagger-5">
              <a href="#projects" className="cta-button primary">
                {t.ctaProjects}
              </a>
              <a href="#contact" className="cta-button secondary">
                {t.ctaContact}
              </a>
            </div>
          </div>
          <div className="profile-image-wrapper stagger-1">
            <img
              src="/ment.jpeg"
              alt={t.photoAlt}
              className="profile-image"
              width="280"
              height="280"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
