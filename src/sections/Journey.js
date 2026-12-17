import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';
import { useLang } from '../i18n';
import { journey, experience, education } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

// Experience, then education, each told as a space trajectory read from top to bottom (most recent first).
// A small rocket follows the reader's scroll along each trajectory.

const sizes = [24, 19, 17, 15]; // planet radius, most recent first
const sway = [0, -12, 10, -8]; // horizontal offset of each planet, so the path winds

// One job or degree: title and dates always visible, details on click.
const Leg = ({ kind, item }) => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const isExp = kind === 'exp';
  const title = t(isExp ? item.role : item.degree);
  const org = isExp ? `${t(item.org)} · ${t(item.place)}` : t(item.school);
  const date = isExp ? t(item.date) : item.date;
  const id = `leg-${kind}-${title.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <div className={`leg leg-${kind}${open ? ' is-open' : ''}`}>
      <button type="button" className="leg-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="leg-main">
          <span className="leg-title">{title}</span>
          <span className="leg-org">{org}</span>
        </span>
        <span className="leg-date">{date}</span>
        <HiChevronDown className="leg-chevron" size={18} aria-hidden="true" />
      </button>
      <div id={id} className="leg-details" aria-hidden={!open}>
        <div className="leg-details-inner">
          {isExp && (
            <ul className="bullets">
              {t(item.bullets).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {!isExp && item.note && <p className="item-note">{t(item.note)}</p>}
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
  );
};

// A small rocket pointing along +x: flame, fins, body, porthole.
const Rocket = ({ shipRef }) => (
  <g ref={shipRef} className="ship">
    <g className="ship-flame">
      <path className="flame-outer" d="M-9 -2.6 Q-21 0 -9 2.6 Z" />
      <path className="flame-inner" d="M-9 -1.4 Q-15 0 -9 1.4 Z" />
    </g>
    <path className="ship-fin" d="M-1 -4.2 L-7 -9.5 L-9.5 -9 L-7.5 -3.6 Z M-1 4.2 L-7 9.5 L-9.5 9 L-7.5 3.6 Z" />
    <rect className="ship-nozzle" x="-10" y="-2.8" width="3" height="5.6" rx="0.8" />
    <path className="ship-body" d="M13 0 C10 -4.6 4 -5.2 -7.5 -4.4 L-7.5 4.4 C4 5.2 10 4.6 13 0 Z" />
    <path className="ship-fin" d="M1 -0.9 L-7 -0.9 L-7 0.9 L1 0.9 Z" />
    <circle className="ship-window" cx="4" cy="0" r="2.1" />
  </g>
);

// One trajectory: a planet per job (or degree), the card beside it, and the rocket.
const Flight = ({ kind, items, title, future }) => {
  const { t } = useLang();
  const flightRef = useRef(null);
  const planetRefs = useRef([]);
  const trailRef = useRef(null);
  const probeRef = useRef(null);
  const shipRef = useRef(null);
  const tailRefs = useRef([]);
  const [geo, setGeo] = useState({ w: 0, h: 0, d: '', future: '', top: null });

  // Build the trajectory through the planets' centres, measured from the page layout.
  const measure = useCallback(() => {
    const box = flightRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pts = planetRefs.current.slice(0, items.length).map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - rect.left, y: r.top + r.height / 2 - rect.top, r: r.width / 2 };
    });
    if (pts.length < 2) return;
    // From the oldest (bottom) up to the most recent (top)
    const up = [...pts].reverse();
    let d = `M${up[0].x} ${up[0].y}`;
    for (let i = 1; i < up.length; i++) {
      const a = up[i - 1];
      const b = up[i];
      const dy = (b.y - a.y) * 0.5;
      d += ` C${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${b.x} ${b.y}`;
    }
    const top = pts[0];
    const fut = future
      ? `M${top.x} ${top.y} C${top.x} ${top.y - 30} ${top.x + 20} ${top.y - 45} ${top.x + 16} ${Math.max(0, top.y - 80)}`
      : '';
    setGeo({ w: rect.width, h: rect.height, d, future: fut, top });
  }, [items.length, future]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(flightRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // The rocket follows the reader's scroll down the trajectory, lighting the path behind it and
  // leaving a comet tail that grows with its speed. On the experience flight, a probe orbits the current job.
  const shipState = useRef({ L: null, v: 0, dir: -1, ang: Math.PI / 2 });
  useEffect(() => {
    const path = trailRef.current;
    const ship = shipRef.current;
    const probe = probeRef.current;
    const tails = tailRefs.current;
    if (!path || !ship || !geo.d) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const len = path.getTotalLength();
    const s = shipState.current;
    const top = geo.top;
    const orbitR = top.r + 11;
    let raf = 0;
    let running = false;
    let last = 0;
    let angle = 0;

    // The path climbs from the oldest planet (L = 0, bottom) to the most recent (L = len, top):
    // find the length at which it reaches a given height.
    const lengthAtY = (y) => {
      let lo = 0;
      let hi = len;
      for (let k = 0; k < 22; k++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y > y) lo = mid;
        else hi = mid;
      }
      return (lo + hi) / 2;
    };
    const targetL = () => {
      const rect = flightRef.current.getBoundingClientRect();
      const y = window.innerHeight * 0.45 - rect.top; // a little above the middle of the screen
      const yMin = path.getPointAtLength(len).y;
      const yMax = path.getPointAtLength(0).y;
      return lengthAtY(Math.max(yMin, Math.min(yMax, y)));
    };
    const dash = (el, a, b) => {
      const from = Math.max(0, Math.min(len, a));
      const to = Math.max(0, Math.min(len, b));
      el.style.strokeDasharray = `0 ${from.toFixed(1)} ${Math.max(0, to - from).toFixed(1)} 99999`;
    };

    const render = (dt) => {
      const p = path.getPointAtLength(s.L);
      // Heading: along the path, in the direction of travel
      const q = path.getPointAtLength(Math.max(0, Math.min(len, s.L + s.dir * 2)));
      if (Math.hypot(q.x - p.x, q.y - p.y) > 0.01) {
        const want = Math.atan2(q.y - p.y, q.x - p.x);
        const diff = Math.atan2(Math.sin(want - s.ang), Math.cos(want - s.ang));
        s.ang += reduced ? diff : diff * Math.min(1, dt * 0.012);
      }
      ship.setAttribute(
        'transform',
        `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${((s.ang * 180) / Math.PI).toFixed(1)}) scale(1.25)`
      );
      // Lit path: from the most recent planet down to the rocket
      dash(path, s.L, len);
      const tail = reduced ? 0 : Math.min(90, Math.abs(s.v) * 9);
      [0.25, 0.55, 1].forEach((f, k) => {
        const l = tail * f;
        if (s.dir < 0) dash(tails[k], s.L, s.L + l);
        else dash(tails[k], s.L - l, s.L);
      });
      if (probe) {
        angle += reduced ? 0 : dt * 0.0016;
        probe.setAttribute(
          'transform',
          `translate(${(top.x + orbitR * Math.cos(angle - Math.PI / 4)).toFixed(2)} ${(top.y + orbitR * Math.sin(angle - Math.PI / 4)).toFixed(2)})`
        );
      }
    };

    const step = (now) => {
      const dt = last ? Math.min(40, now - last) : 16;
      last = now;
      const goal = targetL();
      if (s.L === null) s.L = goal;
      const delta = reduced ? goal - s.L : (goal - s.L) * Math.min(1, dt * 0.006);
      s.v = s.v * 0.85 + (delta / Math.max(dt, 1)) * 16 * 0.15;
      if (Math.abs(delta) > 0.05) s.dir = delta < 0 ? -1 : 1;
      s.L += delta;
      render(dt);
      if (running) raf = requestAnimationFrame(step);
    };

    s.L = null;
    step(performance.now());
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(step);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(flightRef.current);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [geo]);

  return (
    <div className={`flight flight-${kind}`}>
      <h3 className={`flight-title flight-title-${kind}`}>{t(title)}</h3>
      {future && <p className="future-label">{t(future)}</p>}
      <div className="flight-body" ref={flightRef}>
        <svg className="flight-path" width={geo.w} height={geo.h} aria-hidden="true">
          {geo.future && <path d={geo.future} className="route route-future" />}
          <path d={geo.d} className="route" />
          <path d={geo.d} className={`trail trail-${kind}`} ref={trailRef} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={geo.d} className={`comet comet-${k}`} ref={(el) => (tailRefs.current[k] = el)} />
          ))}
          {future && (
            <g ref={probeRef} className="probe">
              <circle r="9" className="probe-glow" />
              <circle r="3.4" className="probe-core" />
            </g>
          )}
          <Rocket shipRef={shipRef} />
        </svg>

        <ol className="stops">
          {items.map((item, i) => (
            <li key={i} className="stop">
              <div className="stop-orbit" style={{ '--x': `${sway[i % sway.length]}px` }}>
                <span
                  ref={(el) => (planetRefs.current[i] = el)}
                  className={`phase-planet planet-${kind}${i === 0 && future ? ' is-current' : ''}`}
                  style={{ '--r': `${sizes[Math.min(i, sizes.length - 1)]}px` }}
                />
              </div>
              <Leg kind={kind} item={item} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const Journey = () => (
  <Section id="journey" kicker={journey.kicker} title={journey.title}>
    <Reveal className="mission">
      <Flight kind="exp" items={experience.items} title={journey.exp} future={journey.future} />
      <Flight kind="edu" items={education.items} title={journey.edu} />
    </Reveal>
  </Section>
);

export default Journey;
