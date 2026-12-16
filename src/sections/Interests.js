import { useLang } from '../i18n';
import { interests } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const Interests = () => {
  const { t } = useLang();
  return (
    <Section id="interests" kicker={interests.kicker} title={interests.title}>
      <div className="interests-grid">
        {interests.items.map((it, i) => (
          <Reveal key={i} className="card interest" delay={(i % 4) * 80}>
            <div className="interest-img">
              <img src={process.env.PUBLIC_URL + it.image} alt="" loading="lazy" />
            </div>
            <div className="interest-body">
              <h3>{t(it.title)}</h3>
              <p>{t(it.body)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Interests;
