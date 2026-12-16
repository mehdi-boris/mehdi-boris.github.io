import { useEffect, useState } from 'react';
import { LangProvider, useLang } from './i18n';
import { footer, hero } from './content';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import LabTeaser from './sections/LabTeaser';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Interests from './sections/Interests';
import Contact from './sections/Contact';
import CurioLab from './lab/CurioLab';

// Two views: the CV (default) and the Curio Lab at #/lab.
const getView = () => (window.location.hash.startsWith('#/lab') ? 'lab' : 'cv');

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {hero.name}. {t(footer.rights)}
      </div>
    </footer>
  );
};

function App() {
  const [view, setView] = useState(getView);

  useEffect(() => {
    const onHash = () => {
      const next = getView();
      setView((cur) => {
        if (cur !== next) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <LangProvider>
      <div className="bg-glow" aria-hidden="true" />
      <Header view={view} />
      <main>
        {view === 'lab' ? (
          <CurioLab />
        ) : (
          <>
            <Hero />
            <About />
            <LabTeaser />
            <Experience />
            <Projects />
            <Education />
            <Skills />
            <Interests />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </LangProvider>
  );
}

export default App;
