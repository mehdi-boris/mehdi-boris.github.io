import { useLang } from '../../i18n';

// Handwritten notes that write themselves on the notebook page, one after another, then fade and start over.
const notes = [
  { text: 'F = m · a', top: '9%', left: '14%', rot: -4, color: 'ink' },
  { text: '∫₀^∞ e^(−x²) dx = √π / 2', top: '17%', left: '42%', rot: 2, color: 'amber' },
  { text: 'P(A|B) = P(B|A) · P(A) / P(B)', top: '31%', left: '12%', rot: -1.5, color: 'ink' },
  {
    text: { en: 'Why is the sky blue? → Rayleigh scattering', fr: 'Pourquoi le ciel est bleu ? → diffusion de Rayleigh' },
    top: '44%',
    left: '20%',
    rot: 1,
    color: 'pink',
  },
  { text: 'e^(iπ) + 1 = 0', top: '8%', left: '70%', rot: 5, color: 'pink', extra: true },
  { text: 'a² + b² = c²', top: '53%', left: '64%', rot: -3, color: 'amber', extra: true },
];

const LearningArt = () => {
  const { t } = useLang();
  return (
    <div className="art art-learning" aria-hidden="true">
      {notes.map((n, i) => (
        <span
          key={i}
          className={`note note-${n.color}${n.extra ? ' note-extra' : ''}`}
          style={{ top: n.top, left: n.left, '--rot': `${n.rot}deg`, '--d': `${i * 1.5}s` }}
        >
          {t(n.text)}
        </span>
      ))}
      {/* A doodled circle around Euler's identity and an arrow, drawn like with a pen */}
      <svg className="doodle" viewBox="0 0 100 60" preserveAspectRatio="none">
        <path className="doodle-path" pathLength="1" d="M8 30 C 8 8, 92 6, 93 28 C 94 50, 12 56, 7 34 C 5 26, 20 14, 40 12" />
      </svg>
    </div>
  );
};

export default LearningArt;
