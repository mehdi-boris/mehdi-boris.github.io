import { TbFlask } from 'react-icons/tb';
import { useLang } from '../i18n';
import { lab } from '../lab/labContent';
import Reveal from '../components/Reveal';

const LabTeaser = () => {
  const { t } = useLang();
  return (
    <div className="container">
      <Reveal className="card lab-teaser">
        <div>
          <h3>{t(lab.teaserTitle)}</h3>
          <p>{t(lab.teaserBody)}</p>
          <p className="lab-teaser-projects">{t(lab.teaserProjects)}</p>
        </div>
        <a className="btn btn-primary" href="#/lab">
          <TbFlask size={18} /> {t(lab.teaserCta)}
        </a>
      </Reveal>
    </div>
  );
};

export default LabTeaser;
