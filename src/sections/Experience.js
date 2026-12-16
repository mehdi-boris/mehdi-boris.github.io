import { useLang } from '../i18n';
import { experience } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const Experience = () => {
  const { t } = useLang();
  return (
    <Section id="experience" kicker={experience.kicker} title={experience.title}>
      <ol className="timeline">
        {experience.items.map((item, i) => (
          <Reveal as="li" key={i} className={`timeline-item${item.current ? ' is-current' : ''}`}>
            <div className="card">
              <div className="item-head">
                <div>
                  <h3>{t(item.role)}</h3>
                  <p className="item-org">
                    {t(item.org)} · {t(item.place)}
                  </p>
                </div>
                <span className="item-date">{t(item.date)}</span>
              </div>
              <ul className="bullets">
                {t(item.bullets).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {item.tags && (
                <ul className="tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
