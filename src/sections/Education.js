import { useLang } from '../i18n';
import { education } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const Education = () => {
  const { t } = useLang();
  return (
    <Section id="education" kicker={education.kicker} title={education.title}>
      <ol className="timeline">
        {education.items.map((item, i) => (
          <Reveal as="li" key={i} className="timeline-item">
            <div className="card">
              <div className="item-head">
                <div>
                  <h3>{t(item.degree)}</h3>
                  <p className="item-org">{t(item.school)}</p>
                </div>
                <span className="item-date">{item.date}</span>
              </div>
              {item.note && <p className="item-note">{t(item.note)}</p>}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};

export default Education;
