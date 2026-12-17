import { useEffect, useMemo, useRef, useState } from 'react';
import { TbRefresh } from 'react-icons/tb';
import { useLang } from '../../i18n';

// A particle detector seen end-on: two beams collide at the centre, and every skill flies out as a
// charged track curving in the magnetic field. Tracks have similar lengths on purpose: they do not
// claim a level. Hovering (or tapping) a track or a chip lights both up.

export const groupColors = ['#3ee0f5', '#8b7bff', '#fbbf24', '#f472b6'];

// Small deterministic noise, so the picture is the same on every visit.
const noise = (i) => {
  const s = Math.sin(i * 91.17 + 3.1) * 43758.5453;
  return s - Math.floor(s);
};

const buildTracks = (groups) => {
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const step = (Math.PI * 2) / total;
  const tracks = [];
  let k = 0;
  groups.forEach((g, gi) => {
    g.items.forEach((item, ii) => {
      const theta = -Math.PI / 2 + k * step + (noise(k) - 0.5) * step * 0.5;
      const sign = ii % 2 === 0 ? 1 : -1;
      const radius = 170 + noise(k + 40) * 320; // radius of curvature: a gentle bend, never a loop
      const curv = sign / radius;
      const length = 128 + noise(k + 80) * 26;
      const pts = [];
      for (let n = 0; n <= 24; n++) {
        const s = (length * n) / 24;
        const x = (Math.sin(theta + curv * s) - Math.sin(theta)) / curv;
        const y = -(Math.cos(theta + curv * s) - Math.cos(theta)) / curv;
        pts.push([x, y]);
      }
      const d = pts.map(([x, y], n) => `${n ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
      const [ex, ey] = pts[pts.length - 1];
      tracks.push({ key: `${gi}-${ii}`, group: gi, item, d, ex, ey, order: k });
      k++;
    });
  });
  return tracks;
};

// Calorimeter: a ring of cells around the tracker.
const cells = Array.from({ length: 48 }, (_, i) => {
  const a0 = (i / 48) * Math.PI * 2;
  const a1 = ((i + 0.82) / 48) * Math.PI * 2;
  const r0 = 168;
  const r1 = 186;
  const p = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  return { a: (a0 + a1) / 2, d: `M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z` };
});

const Detector = ({ groups, active, onActive, replayLabel, readoutLabel, hintLabel }) => {
  const { t } = useLang();
  const tracks = useMemo(() => buildTracks(groups), [groups]);
  const ref = useRef(null);
  const [live, setLive] = useState(false);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Calorimeter cells hit by the active track (or by every track at rest) light up.
  const hitCells = useMemo(() => {
    const set = new Set();
    tracks.forEach((tr) => {
      if (active && active !== tr.key) return;
      const a = Math.atan2(tr.ey, tr.ex);
      const idx = Math.floor((((a + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2)) * 48) % 48;
      set.add(idx);
    });
    return set;
  }, [tracks, active]);

  const current = tracks.find((tr) => tr.key === active);

  return (
    <div className={`detector${live ? ' is-live' : ''}${active ? ' has-active' : ''}`} ref={ref}>
      <svg viewBox="-230 -210 460 420" aria-hidden="true">
        <defs>
          <radialGradient id="det-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(139,123,255,0.22)" />
            <stop offset="100%" stopColor="rgba(139,123,255,0)" />
          </radialGradient>
        </defs>
        <circle r="190" fill="url(#det-core)" />

        {/* Tracker layers and calorimeter */}
        {[40, 80, 120, 160].map((r) => (
          <circle key={r} r={r} className="det-layer" />
        ))}
        {cells.map((c, i) => (
          <path
            key={i}
            d={c.d}
            className={`det-cell${hitCells.has(i) ? ' is-hit' : ''}`}
            style={hitCells.has(i) && current ? { '--c': groupColors[current.group] } : undefined}
          />
        ))}
        <line x1="-215" y1="0" x2="215" y2="0" className="det-axis" />

        <g key={shot}>
          {/* The two beams meet in the middle, then the collision flashes */}
          <circle r="4" className="det-beam det-beam-l" />
          <circle r="4" className="det-beam det-beam-r" />
          <circle r="34" className="det-flash" />

          {tracks.map((tr) => {
            const on = active === tr.key;
            return (
              <g
                key={tr.key}
                className={`det-track${on ? ' is-active' : ''}`}
                style={{ '--c': groupColors[tr.group], '--d': `${0.9 + tr.order * 0.035}s` }}
                onPointerEnter={(e) => e.pointerType === 'mouse' && onActive(tr.key)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && onActive(null)}
                onClick={() => onActive(on ? null : tr.key)}
              >
                <path d={tr.d} className="det-hit" />
                <path d={tr.d} pathLength="1" className="det-line" />
                <circle cx={tr.ex} cy={tr.ey} r="3" className="det-end" />
              </g>
            );
          })}
        </g>

        <circle r="5" className="det-vertex" />
      </svg>

      {/* Read-out of the selected track, like a detector display */}
      <p className="det-readout" aria-live="polite">
        <span>{t(readoutLabel)}</span>
        {current ? (
          <strong style={{ color: groupColors[current.group] }}>
            {t(current.item)} <em>· {t(groups[current.group].name)}</em>
          </strong>
        ) : (
          <strong className="is-idle">{t(hintLabel)}</strong>
        )}
      </p>

      <button type="button" className="det-replay" onClick={() => setShot((s) => s + 1)}>
        <TbRefresh size={15} /> {t(replayLabel)}
      </button>
    </div>
  );
};

export default Detector;
