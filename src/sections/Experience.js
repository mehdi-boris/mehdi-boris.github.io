import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import { useLang } from '../i18n';
import { experience } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const ExperienceItem = ({ item, index }) => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const detailsId = `exp-details-${index}`;

  return (
    <Reveal as="li" className={`timeline-item${item.current ? ' is-current' : ''}`}>
      <div className={`card exp-card${open ? ' is-open' : ''}`}>
        <div className="item-head">
          <div>
            <h3>{t(item.role)}</h3>
            <p className="item-org">
              {t(item.org)} · {t(item.place)}
            </p>
          </div>
          <span className="item-date">{t(item.date)}</span>
        </div>

        <button
          type="button"
          className="exp-toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? t(experience.hideDetails) : t(experience.showDetails)}
          <HiChevronDown size={18} />
        </button>

        <div id={detailsId} className="exp-details" aria-hidden={!open}>
          <div className="exp-details-inner">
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
        </div>
      </div>
    </Reveal>
  );
};

const Experience = () => (
  <Section id="experience" kicker={experience.kicker} title={experience.title}>
    <ol className="timeline">
      {experience.items.map((item, i) => (
        <ExperienceItem key={i} item={item} index={i} />
      ))}
    </ol>
  </Section>
);

export default Experience;
