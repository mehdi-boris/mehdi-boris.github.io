import { useLang } from '../../i18n';

// A timeline of ancient Egypt and Greece scrolling slowly from right to left, on a loop.
const events = [
  { year: { en: 'c. 2560 BC', fr: 'v. 2560 av. J.-C.' }, label: { en: 'Great Pyramid of Giza', fr: 'Grande pyramide de Gizeh' } },
  { year: { en: 'c. 1330 BC', fr: 'v. 1330 av. J.-C.' }, label: { en: 'Tutankhamun', fr: 'Toutânkhamon' } },
  { year: { en: 'c. 750 BC', fr: 'v. 750 av. J.-C.' }, label: { en: "Homer's Iliad", fr: "L'Iliade d'Homère" } },
  { year: { en: '438 BC', fr: '438 av. J.-C.' }, label: { en: 'The Parthenon', fr: 'Le Parthénon' } },
  { year: { en: '331 BC', fr: '331 av. J.-C.' }, label: { en: 'Founding of Alexandria', fr: "Fondation d'Alexandrie" } },
  { year: { en: '30 BC', fr: '30 av. J.-C.' }, label: { en: 'Death of Cleopatra', fr: 'Mort de Cléopâtre' } },
];

const TimelineArt = () => {
  const { t } = useLang();
  const row = (copy) =>
    events.map((e, i) => (
      <li key={`${copy}-${i}`}>
        <span className="tl-dot" />
        <strong>{t(e.year)}</strong>
        <span>{t(e.label)}</span>
      </li>
    ));
  return (
    <div className="art art-timeline" aria-hidden="true">
      <div className="tl-line" />
      <ul className="tl-track">
        {row('a')}
        {row('b')}
      </ul>
    </div>
  );
};

export default TimelineArt;
