import { useEffect, useMemo, useRef, useState } from 'react';
import { TbAtom, TbMathFunction, TbChartDots, TbShieldCheck, TbCode, TbCpu, TbBulb, TbArrowsShuffle } from 'react-icons/tb';
import { HiArrowUpRight, HiArrowDown } from 'react-icons/hi2';
import { useLang } from '../i18n';
import { lab, disciplines, concepts, projects } from './labContent';
import { computeLayout } from './layout';
import Reveal from '../components/Reveal';
import './lab.css';

const icons = {
  physics: TbAtom,
  math: TbMathFunction,
  stats: TbChartDots,
  actuarial: TbShieldCheck,
  code: TbCode,
  electronics: TbCpu,
  sharing: TbBulb,
};

const discById = Object.fromEntries(disciplines.map((d) => [d.id, d]));
const conceptById = Object.fromEntries(concepts.map((c) => [c.id, c]));

const isConcept = (id) => Boolean(conceptById[id]);

// Scroll to a project card and make it glow for a moment.
const showProject = (id) => {
  const anchor = document.getElementById(`lab-project-${id}`);
  if (!anchor) return;
  const el = anchor.closest('.project') || anchor;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('is-flash');
  void el.offsetWidth; // restart the animation
  el.classList.add('is-flash');
};

// Ids lit up when a node is focused: the node itself and its direct neighbours.
const neighbours = (id) => {
  if (!id) return null;
  if (isConcept(id)) return new Set([id, ...conceptById[id].links]);
  return new Set([id, ...concepts.filter((c) => c.links.includes(id)).map((c) => c.id)]);
};

const CurioLab = () => {
  const { lang, t } = useLang();
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const compact = width < 600;

  // On small screens the panel sits under the graph: bring it into view when something is picked.
  const panelRef = useRef(null);
  useEffect(() => {
    if (selected && compact && panelRef.current) {
      const r = panelRef.current.getBoundingClientRect();
      if (r.top > window.innerHeight - 120) {
        window.scrollBy({ top: r.top - window.innerHeight + 260, behavior: 'smooth' });
      }
    }
  }, [selected, compact]);
  const sizes = compact
    ? {
        discR: 20,
        conceptH: 26,
        fontSize: 11.5,
        padX: 48,
        padY: 46,
        rows: [
          ['physics', 'math', 'stats'],
          ['actuarial', 'code', 'electronics', 'sharing'],
        ],
      }
    : { discR: 28, conceptH: 30, fontSize: 13, padX: 90, padY: 62 };
  const ringHeight = Math.round(Math.min(680, Math.max(540, width * 0.78)));

  const layout = useMemo(() => {
    if (!width) return null;
    const withLabels = concepts.map((c) => ({ ...c, labelLength: t(c.name).length }));
    // Rough size of each discipline's name + tagline, so concepts keep clear of them.
    const discs = disciplines.map((d) => ({
      ...d,
      labelW: compact ? t(d.name).length * 7.2 : Math.max(t(d.name).length * 9, t(d.tagline).length * 6.4),
      labelH: compact ? 22 : 42,
    }));
    return computeLayout(discs, withLabels, width, ringHeight, sizes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, ringHeight, lang, compact]);
  const height = (layout && layout.height) || ringHeight;

  const focus = hovered || selected;
  const lit = neighbours(focus);

  const select = (id) => setSelected((cur) => (cur === id ? null : id));
  const surprise = () => {
    const pool = concepts.filter((c) => c.id !== selected);
    setSelected(pool[Math.floor(Math.random() * pool.length)].id);
  };
  const keySelect = (id) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(id);
    }
  };
  const hoverProps = (id) => ({
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHovered(id),
    onPointerLeave: (e) => e.pointerType === 'mouse' && setHovered(null),
    onFocus: () => setHovered(id),
    onBlur: () => setHovered(null),
  });

  const dim = (id) => (lit && !lit.has(id) ? ' is-dim' : '');

  return (
    <section className="lab">
      <div className="container">
        <Reveal className="lab-head">
          <p className="kicker">{t(lab.kicker)}</p>
          <h1 className="lab-title">{t(lab.title)}</h1>
          <p className="lab-intro">{t(lab.intro)}</p>
        </Reveal>

        <div className="lab-grid">
          <div className="lab-canvas card" ref={wrapRef}>
            {layout && (
              <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label={t(lab.title)}
                onClick={(e) => e.target === e.currentTarget && setSelected(null)}
              >
                <defs>
                  <radialGradient id="lab-core" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(139,123,255,0.16)" />
                    <stop offset="100%" stopColor="rgba(139,123,255,0)" />
                  </radialGradient>
                </defs>
                <circle cx={width / 2} cy={height / 2} r={Math.min(width, height) * 0.42} fill="url(#lab-core)" pointerEvents="none" />

                {/* Edges */}
                <g className="lab-edges">
                  {concepts.map((c) =>
                    c.links.map((l) => {
                      const a = layout[c.id];
                      const b = layout[l];
                      const active = focus && (focus === c.id || focus === l);
                      return (
                        <line
                          key={c.id + l}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={discById[l].color}
                          className={`lab-edge${active ? ' is-active' : ''}${focus && !active ? ' is-dim' : ''}`}
                        />
                      );
                    })
                  )}
                </g>

                {/* Disciplines */}
                {disciplines.map((d, i) => {
                  const p = layout[d.id];
                  const Icon = icons[d.icon];
                  const r = sizes.discR;
                  return (
                    <g
                      key={d.id}
                      transform={`translate(${p.x} ${p.y})`}
                      className={`lab-disc${selected === d.id ? ' is-selected' : ''}${dim(d.id)}`}
                      style={{ '--c': d.color }}
                      tabIndex={0}
                      role="button"
                      aria-label={t(d.name)}
                      aria-pressed={selected === d.id}
                      onClick={() => select(d.id)}
                      onKeyDown={keySelect(d.id)}
                      {...hoverProps(d.id)}
                    >
                      <circle className="lab-pulse" r={r} style={{ animationDelay: `${i * 0.45}s` }} />
                      <circle className="lab-disc-circle" r={r} />
                      <Icon size={r * 0.95} x={-r * 0.475} y={-r * 0.475} color={d.color} />
                      <text className="lab-disc-label" y={r + (compact ? 15 : 19)} textAnchor="middle">
                        {t(d.name)}
                      </text>
                      {!compact && (
                        <text className="lab-disc-tag" y={r + 35} textAnchor="middle">
                          {t(d.tagline)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Concepts */}
                {concepts.map((c) => {
                  const p = layout[c.id];
                  return (
                    <g
                      key={c.id}
                      transform={`translate(${p.x} ${p.y})`}
                      className={`lab-concept${selected === c.id ? ' is-selected' : ''}${dim(c.id)}`}
                      tabIndex={0}
                      role="button"
                      aria-label={t(c.name)}
                      aria-pressed={selected === c.id}
                      onClick={() => select(c.id)}
                      onKeyDown={keySelect(c.id)}
                      {...hoverProps(c.id)}
                    >
                      <rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} rx={p.h / 2} />
                      <text textAnchor="middle" dy="0.35em" style={{ fontSize: sizes.fontSize }}>
                        {t(c.name)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
            <p className="lab-hint">{t(lab.hint)}</p>
          </div>

          <aside className="lab-panel card" aria-live="polite" ref={panelRef}>
            <Panel selected={selected} onSelect={setSelected} onSurprise={surprise} />
          </aside>
        </div>

        <LabProjects
          onSelect={(id) => {
            setSelected(id);
            wrapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }}
        />

        <Reveal as="blockquote" className="lab-quote">
          “{t(lab.quote)}”
        </Reveal>
      </div>
    </section>
  );
};

const Panel = ({ selected, onSelect, onSurprise }) => {
  const { t } = useLang();

  const actions = (
    <div className="lab-actions">
      <button type="button" className="btn btn-primary btn-sm" onClick={onSurprise}>
        <TbArrowsShuffle size={16} /> {t(lab.surprise)}
      </button>
      {selected && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSelect(null)}>
          {t(lab.reset)}
        </button>
      )}
    </div>
  );

  if (!selected) {
    return (
      <div className="lab-panel-inner" key="intro">
        <p className="lab-panel-kicker">{t(lab.disciplinesLabel)}</p>
        <ul className="lab-legend">
          {disciplines.map((d) => (
            <li key={d.id}>
              <button type="button" onClick={() => onSelect(d.id)} style={{ '--c': d.color }}>
                <span className="dot" />
                <strong>{t(d.name)}</strong>
                <em>{t(d.tagline)}</em>
              </button>
            </li>
          ))}
        </ul>
        {actions}
      </div>
    );
  }

  if (!isConcept(selected)) {
    const d = discById[selected];
    const related = concepts.filter((c) => c.links.includes(d.id));
    const builds = projects.filter((p) => p.disciplines.includes(d.id));
    return (
      <div className="lab-panel-inner" key={d.id} style={{ '--c': d.color }}>
        <p className="lab-panel-kicker colored">{t(d.tagline)}</p>
        <h2 className="lab-panel-title">{t(d.name)}</h2>
        <p className="lab-panel-text">{t(d.description)}</p>
        <p className="lab-panel-sub">{t(lab.conceptsLabel)}</p>
        <ul className="lab-chips">
          {related.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onSelect(c.id)}>
                {t(c.name)}
              </button>
            </li>
          ))}
        </ul>
        {builds.length > 0 && (
          <>
            <p className="lab-panel-sub">{t(lab.projectsLabel)}</p>
            <ul className="lab-chips">
              {builds.map((p) => (
                <li key={p.id}>
                  <button type="button" className="project-chip" onClick={() => showProject(p.id)}>
                    {t(p.name)} <HiArrowDown size={13} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {actions}
      </div>
    );
  }

  const c = conceptById[selected];
  return (
    <div className="lab-panel-inner" key={c.id}>
      <p className="lab-panel-kicker">
        {t(lab.bridges)} {c.links.length} {t(lab.bridgesSuffix)}
      </p>
      <h2 className="lab-panel-title">{t(c.name)}</h2>
      <ul className="lab-chips">
        {c.links.map((l) => (
          <li key={l}>
            <button type="button" className="disc-chip" style={{ '--c': discById[l].color }} onClick={() => onSelect(l)}>
              <span className="dot" /> {t(discById[l].name)}
            </button>
          </li>
        ))}
      </ul>
      <p className="lab-panel-text">{t(c.summary)}</p>
      <p className="lab-panel-sub">{t(lab.whereTitle)}</p>
      <ul className="lab-uses">
        {t(c.uses).map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
      {c.link && (
        <a className="lab-link" href={c.link.url} target="_blank" rel="noopener noreferrer">
          {c.link.label} <HiArrowUpRight size={14} />
        </a>
      )}
      {actions}
    </div>
  );
};

// The projects: cards under the map, each linked to the disciplines it draws on.
const LabProjects = ({ onSelect }) => {
  const { t } = useLang();
  return (
    <div className="lab-projects">
      <Reveal className="lab-projects-head">
        <p className="kicker">{t(lab.projectsKicker)}</p>
        <h2 className="lab-projects-title">{t(lab.projectsTitle)}</h2>
      </Reveal>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.id} className={`card project accent-${p.accent}`} delay={(i % 3) * 90}>
            <div id={`lab-project-${p.id}`} className="project-anchor" />
            <p className="project-type">{t(p.type)}</p>
            <h3>{t(p.name)}</h3>
            <p className="project-desc">{t(p.description)}</p>
            <ul className="tags">
              {p.tags.map((tag) => (
                <li key={t(tag)}>{t(tag)}</li>
              ))}
            </ul>
            <p className="lab-panel-sub">{t(lab.projectDisciplines)}</p>
            <ul className="lab-chips">
              {p.disciplines.map((id) => (
                <li key={id}>
                  <button type="button" className="disc-chip" style={{ '--c': discById[id].color }} onClick={() => onSelect(id)}>
                    <span className="dot" /> {t(discById[id].name)}
                  </button>
                </li>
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
            {p.qr && (
              <figure className="project-qr">
                <img src={`${process.env.PUBLIC_URL}/${p.qr.src}`} alt="" width="104" height="104" loading="lazy" />
                <figcaption>{t(p.qr.label)}</figcaption>
              </figure>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default CurioLab;
