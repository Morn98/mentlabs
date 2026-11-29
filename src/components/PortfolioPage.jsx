import Navigation from './Navigation';
import Home from './Home';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
import ScrollReveal from './ScrollReveal';
import StructuredData from './SEO/StructuredData';

export default function PortfolioPage({ locale = 'en' }) {
  return (
    <div className="app">
      <div className="noise-overlay" aria-hidden="true" />
      <StructuredData locale={locale} />
      <Navigation locale={locale} />
      <main>
        <Home locale={locale} />
        <Skills locale={locale} />
        <Experience locale={locale} />
        <Projects locale={locale} />
        <Contact locale={locale} />
      </main>
      <ScrollReveal />
    </div>
  );
}
