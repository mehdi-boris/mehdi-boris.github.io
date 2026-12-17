import { useState } from 'react';
import { GoTrophy } from 'react-icons/go';
import { GiRadioactive } from 'react-icons/gi';
import { PiCertificate } from 'react-icons/pi';
import { useLang } from '../i18n';
import { skills } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Detector, { groupColors } from '../components/art/Detector';

const icons = {
  cert: <PiCertificate size={26} />,
  trophy: <GoTrophy size={24} />,
  radiation: <GiRadioactive size={24} />,
};

const Skills = () => {
  const { t } = useLang();
  const [active, setActive] = useState(null);

  return (
    <Section id="skills" kicker={skills.kicker} title={skills.title}>
      <Reveal className="card skills-lab">
        <Detector
          groups={skills.groups}
          active={active}
          onActive={setActive}
          replayLabel={skills.replay}
          readoutLabel={skills.readout}
          hintLabel={skills.hint}
        />

        {/* The same skills as plain text: readable at a glance, and by any CV parser */}
        <div className="skills-legend">
          {skills.groups.map((g, gi) => (
            <div key={gi} className="skills-legend-group" style={{ '--c': groupColors[gi] }}>
              <h3>
                <span className="dot" /> {t(g.name)}
              </h3>
              <ul className="chips">
                {g.items.map((s, ii) => {
                  const key = `${gi}-${ii}`;
                  return (
                    <li key={t(s)}>
                      <button
                        type="button"
                        className={active === key ? 'is-active' : ''}
                        onMouseEnter={() => setActive(key)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(key)}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive((a) => (a === key ? null : key))}
                      >
                        {t(s)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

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
