import { HiArrowUpRight } from 'react-icons/hi2';
import { useLang } from '../i18n';
import { projects } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const Projects = () => {
  const { t } = useLang();
  return (
    <Section id="projects" kicker={projects.kicker} title={projects.title}>
      <div className="projects-grid">
        {projects.items.map((p, i) => (
          <Reveal key={i} className={`card project accent-${p.accent}`} delay={(i % 2) * 100}>
            <p className="project-type">{t(p.type)}</p>
            <h3>{t(p.name)}</h3>
            <p className="project-desc">{t(p.description)}</p>
            <ul className="tags">
              {p.tags.map((tag) => (
                <li key={t(tag)}>{t(tag)}</li>
              ))}
            </ul>
            {p.links && (
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} <HiArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
