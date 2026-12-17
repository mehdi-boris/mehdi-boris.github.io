import { useEffect, useRef, useState } from 'react';
import { HiArrowUpRight, HiArrowRight } from 'react-icons/hi2';
import { useLang } from '../i18n';
import { interests } from '../content';
import Reveal from '../components/Reveal';
import Particles from '../components/Particles';
import LearningArt from '../components/art/LearningArt';
import PullUpArt from '../components/art/PullUpArt';
import GlobeArt from '../components/art/GlobeArt';
import TimelineArt from '../components/art/TimelineArt';

// Numbering follows the reading order of the grid on desktop.
const numbers = { learning: '01', science: '02', calisthenics: '03', travel: '04', history: '05' };
const particleColors = ['#3ee0f5', '#8b7bff', '#f472b6'];

const ScienceArt = () => (
  <>
    <Particles colors={particleColors} />
    <div className="bento-equations" aria-hidden="true">
      <span>iħ ∂ψ/∂t = Ĥψ</span>
      <span>E = mc²</span>
      <span>∇·E = ρ/ε₀</span>
    </div>
  </>
);

const arts = {
  learning: LearningArt,
  science: ScienceArt,
  calisthenics: PullUpArt,
  travel: GlobeArt,
  history: TimelineArt,
};

// Pauses the CSS animations of a card while it is off screen.
const ArtFrame = ({ children }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`art-frame${visible ? '' : ' is-paused'}`}>
      {children}
    </div>
  );
};

const Card = ({ item, delay }) => {
  const { t } = useLang();
  const Art = arts[item.id];
  return (
    <Reveal as="article" className={`bento-card bento-${item.id}`} delay={delay}>
      {Art && (
        <ArtFrame>
          <Art />
        </ArtFrame>
      )}

      <div className="bento-content">
        <p className="bento-num">
          {numbers[item.id]} — {t(item.name)}
        </p>
        <h3 className="bento-motto">{t(item.motto)}</h3>
        <p className="bento-quote">« {t(item.quote)} »</p>
        {item.links && (
          <div className="bento-links">
            {item.links.map((l) =>
              l.external ? (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                  {t(l.label)} <HiArrowUpRight size={14} />
                </a>
              ) : (
                <a key={l.url} href={l.url}>
                  {t(l.label)} <HiArrowRight size={14} />
                </a>
              )
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
};

const Interests = () => {
  const { t } = useLang();
  const { philosophy } = interests;
  const items = [...interests.items].sort((a, b) => numbers[a.id] - numbers[b.id]);
  return (
    <section id="interests" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">{t(interests.kicker)}</p>
          <h2 className="section-title interests-title">{t(interests.title)}</h2>
        </Reveal>

        <div className="bento">
          {items.map((item, i) => (
            <Card key={item.id} item={item} delay={(i % 3) * 90} />
          ))}
        </div>

        <Reveal className="philosophy">
          <p className="kicker">{t(philosophy.kicker)}</p>
          <p className="philosophy-title">{t(philosophy.title)}</p>
          <p className="philosophy-body">{t(philosophy.body)}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default Interests;
