import { useLang } from '../../i18n';

// Three concentric progress rings that fill up, like a training tracker. Each ring echoes one word of the motto.
const rings = [
  { r: 52, color: '#3ee0f5', fill: 0.86, label: 'Discipline' },
  { r: 39, color: '#8b7bff', fill: 0.72, label: { en: 'Strength', fr: 'Force' } },
  { r: 26, color: '#f472b6', fill: 0.94, label: { en: 'Consistency', fr: 'Constance' } },
];

const RingsArt = () => {
  const { t } = useLang();
  return (
    <div className="art art-rings" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        {rings.map((ring, i) => {
          const c = 2 * Math.PI * ring.r;
          return (
            <g key={i} transform="rotate(-90 60 60)">
              <circle cx="60" cy="60" r={ring.r} className="ring-track" style={{ stroke: ring.color }} />
              <circle
                cx="60"
                cy="60"
                r={ring.r}
                className="ring-fill"
                style={{
                  stroke: ring.color,
                  strokeDasharray: c,
                  '--c': c,
                  '--end': c * (1 - ring.fill),
                  '--d': `${i * 0.35}s`,
                }}
              />
            </g>
          );
        })}
      </svg>
      <ul className="ring-legend">
        {rings.map((ring, i) => (
          <li key={i} style={{ '--color': ring.color }}>
            {t(ring.label)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RingsArt;
