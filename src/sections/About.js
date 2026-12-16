import { useLang } from '../i18n';
import { about } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const About = () => {
  const { t } = useLang();
  return (
    <Section id="about" kicker={about.kicker} title={about.title}>
      <div className="about-grid">
        <Reveal className="about-text">
          {t(about.paragraphs).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal as="dl" className="facts card" delay={120}>
          {about.facts.map((f) => (
            <div key={t(f.label)} className="fact">
              <dt>{t(f.label)}</dt>
              <dd>{t(f.value)}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
};

export default About;
