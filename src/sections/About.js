import { useLang } from '../i18n';
import { about } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const About = () => {
  const { t } = useLang();
  return (
    <Section id="about" kicker={about.kicker} title={about.title}>
      <Reveal className="about-text">
        {t(about.paragraphs).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>
    </Section>
  );
};

export default About;
