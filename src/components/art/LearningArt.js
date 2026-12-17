import { useState } from 'react';
import { useLang } from '../../i18n';

// Curious questions, in the spirit of Curio Snack, written by hand on the notebook page.
// Each slot writes a question, holds it, fades it out, then moves on to another one.
const questions = [
  { en: 'Why is the sky blue?', fr: 'Pourquoi le ciel est bleu ?' },
  { en: 'Why are clouds white?', fr: 'Pourquoi les nuages sont blancs ?' },
  { en: 'Can hot water freeze faster than cold water?', fr: "L'eau chaude peut-elle geler plus vite que l'eau froide ?" },
  { en: "Why doesn't your hand go through the table?", fr: 'Pourquoi ta main ne traverse pas la table ?' },
  { en: 'Why do bees build hexagons?', fr: 'Pourquoi les abeilles construisent des hexagones ?' },
  { en: 'Why is the night sky dark?', fr: 'Pourquoi la nuit est noire ?' },
  { en: 'Is a rainbow really a circle?', fr: "L'arc-en-ciel est-il un cercle ?" },
  { en: 'Does your head age faster than your feet?', fr: 'Ta tête vieillit-elle plus vite que tes pieds ?' },
  { en: 'Where did all the antimatter go?', fr: "Où est passée l'antimatière ?" },
  { en: 'What exactly is fire?', fr: "Qu'est-ce que le feu, exactement ?" },
  { en: 'Why is the sea salty?', fr: 'Pourquoi la mer est salée ?' },
  { en: 'Can an object levitate?', fr: 'Un objet peut-il léviter ?' },
  { en: 'Why do leaves turn red in autumn?', fr: 'Pourquoi les feuilles rougissent en automne ?' },
  { en: 'Does lightning strike down… or up?', fr: "L'éclair descend-il… ou remonte-t-il ?" },
];

const slots = [
  { top: '7%', left: '9%', rot: -3, color: 'ink' },
  { top: '17%', left: '42%', rot: 2, color: 'amber' },
  { top: '28%', left: '11%', rot: -1.5, color: 'pink' },
  { top: '38%', left: '38%', rot: 1.5, color: 'ink', extra: true },
];

const Slot = ({ slot, index }) => {
  const { t } = useLang();
  const [round, setRound] = useState(0);
  const q = questions[(index + round * slots.length) % questions.length];
  return (
    <span
      className={`note note-${slot.color}${slot.extra ? ' note-extra' : ''}`}
      style={{ top: slot.top, left: slot.left, '--rot': `${slot.rot}deg`, '--d': `${index * 2}s` }}
      // The text changes while the note is invisible, at the end of each cycle.
      onAnimationIteration={() => setRound((r) => r + 1)}
    >
      {t(q)}
    </span>
  );
};

const LearningArt = () => (
  <div className="art art-learning" aria-hidden="true">
    {slots.map((slot, i) => (
      <Slot key={i} slot={slot} index={i} />
    ))}
  </div>
);

export default LearningArt;
