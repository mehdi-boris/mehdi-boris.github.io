import { GoTrophy } from 'react-icons/go';
import { GiRadioactive } from 'react-icons/gi';
import { PiCertificate } from 'react-icons/pi';
import { useLang } from '../i18n';
import { skills } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const icons = {
  cert: <PiCertificate size={26} />,
  trophy: <GoTrophy size={24} />,
  radiation: <GiRadioactive size={24} />,
};

const Skills = () => {
  const { t } = useLang();
  return (
    <Section id="skills" kicker={skills.kicker} title={skills.title}>
      <div className="skills-grid">
        {skills.groups.map((g, i) => (
          <Reveal key={i} className="card skill-group" delay={(i % 2) * 100}>
            <h3>{t(g.name)}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={t(s)}>{t(s)}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal as="h3" className="sub-title">
        {t(skills.awardsTitle)}
      </Reveal>
      <div className="awards-grid">
        {skills.awards.map((a, i) => (
          <Reveal key={i} className="card award" delay={i * 80}>
            <span className="award-icon">{icons[a.icon]}</span>
            <div>
              <h4>{t(a.title)}</h4>
              <p>
                {t(a.org)}
                {a.date ? ` · ${a.date}` : ''}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
