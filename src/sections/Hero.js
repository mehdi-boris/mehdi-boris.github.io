import { TypeAnimation } from 'react-type-animation';
import { HiOutlineDownload, HiOutlineLocationMarker, HiArrowRight } from 'react-icons/hi';
import { useLang } from '../i18n';
import { hero, RESUME_URL } from '../content';
import Reveal from '../components/Reveal';

const Hero = () => {
  const { lang, t } = useLang();
  const sequence = t(hero.roles).flatMap((role) => [role, 2200]);

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <Reveal className="hero-text">
          <p className="hero-hello">{t(hero.hello)}</p>
          <h1 className="hero-name">{hero.name}</h1>
          <p className="hero-role">
            <TypeAnimation key={lang} sequence={sequence} speed={55} deletionSpeed={70} repeat={Infinity} />
          </p>
          <p className="hero-tagline">{t(hero.tagline)}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={RESUME_URL} download>
              <HiOutlineDownload size={18} /> {t(hero.cv)}
            </a>
            <a className="btn btn-ghost" href="#contact">
              {t(hero.contact)} <HiArrowRight size={18} />
            </a>
          </div>
          <p className="hero-location">
            <HiOutlineLocationMarker size={16} /> {t(hero.location)}
          </p>
        </Reveal>

        <Reveal className="hero-visual" delay={150}>
          <div className="portrait">
            <img src={process.env.PUBLIC_URL + '/images/photo_pro_taille_3.png'} alt="Boris Bouhali" />
          </div>
          <ul className="stats">
            {hero.stats.map((s) => (
              <li key={s.value + t(s.label)}>
                <strong>{s.value}</strong>
                <span>{t(s.label)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll">
        <span />
      </a>
    </section>
  );
};

export default Hero;
