'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTranslations } from '../i18n/translations';
import './Navigation.css';

const Navigation = ({ locale = 'en' }) => {
  const t = getTranslations(locale).nav;
  const navItems = t.items;

  const [activeSection, setActiveSection] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const { scrollY, innerHeight } = window;
        // The last section may be too short to ever reach the top, so the page bottom selects it
        const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
        const current = atBottom
          ? navItems.at(-1)
          : navItems.findLast(({ id }) => document.getElementById(id)?.offsetTop <= scrollY + innerHeight / 3);

        setActiveSection(current?.id ?? null);
        setIsScrolled(scrollY > 0);
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-brand">Moritz Nentwig</a>

        <div className="nav-right">
          <div className="lang-switcher" role="group" aria-label={t.langSwitchAria}>
            <Link
              href="/"
              hrefLang="en"
              lang="en"
              aria-label="English"
              className={`lang-option ${locale === 'en' ? 'active' : ''}`}
              aria-current={locale === 'en' ? 'page' : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              EN
            </Link>
            <span className="lang-divider" aria-hidden="true">/</span>
            <Link
              href="/de"
              hrefLang="de"
              lang="de"
              aria-label="Deutsch"
              className={`lang-option ${locale === 'de' ? 'active' : ''}`}
              aria-current={locale === 'de' ? 'page' : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              DE
            </Link>
          </div>

          <button
            className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={t.toggleMenuAria}
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
