import { useLang } from '../i18n';
import Reveal from './Reveal';

const Section = ({ id, kicker, title, children, className = '' }) => {
  const { t } = useLang();
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">{t(kicker)}</p>
          <h2 className="section-title">{t(title)}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
};

export default Section;
