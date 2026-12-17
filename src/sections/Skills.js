import { useState } from 'react';
import { useLang } from '../i18n';
import { skills } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Detector, { groupColors } from '../components/art/Detector';
import PeriodicTable from '../components/art/PeriodicTable';

// Each certification is drawn as a periodic-table element; the family sets its colour and the
// position of its emission line on the little spectrum at the bottom.
// Each family has its colour and the position of its emission line on the little spectrum.
const families = {
  cert: { color: '#3ee0f5', line: '28%' },
  course: { color: '#8b7bff', line: '12%' },
  award: { color: '#fbbf24', line: '62%' },
};

const Skills = () => {
  const { t } = useLang();
  const [active, setActive] = useState(null);
  const [element, setElement] = useState(null);
  const cells = skills.awards.map((a, i) => ({
    key: i,
    symbol: a.symbol,
    color: families[a.family].color,
    ...a.cell,
  }));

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
      <Reveal className="ptable">
        <div className="ptable-head">
          <PeriodicTable cells={cells} active={element} onActive={setElement} />
          <div className="ptable-key">
            <p className="ptable-caption">{t(skills.awardsCaption)}</p>
            <ul>
              {Object.entries(skills.families).map(([id, label]) => (
                <li key={id} style={{ '--c': families[id].color }}>
                  <span className="ptable-swatch" /> {t(label)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="elements">
          {skills.awards.map((a, i) => (
            <div
              key={i}
              className={`element${element === i ? ' is-active' : ''}`}
              style={{ '--c': families[a.family].color, '--line': families[a.family].line }}
              onMouseEnter={() => setElement(i)}
              onMouseLeave={() => setElement(null)}
            >
              <div className="element-tile" aria-hidden="true">
                {a.date && <span className="element-year">{a.date}</span>}
                <span className="element-symbol">{a.symbol}</span>
              </div>
              <div className="element-text">
                <span className="element-family">{t(skills.families[a.family])}</span>
                <h4>{t(a.title)}</h4>
                <p className="element-org">{t(a.org)}</p>
              </div>
              <span className="element-spectrum" aria-hidden="true" />
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
};

export default Skills;
