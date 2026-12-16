import { LangProvider, useLang } from './i18n';
import { footer, hero } from './content';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Interests from './sections/Interests';
import Contact from './sections/Contact';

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
  return (
    <LangProvider>
      <div className="bg-glow" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}

export default App;
