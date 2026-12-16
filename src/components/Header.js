import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { TbFlask, TbArrowLeft } from 'react-icons/tb';
import { useLang } from '../i18n';
import { nav } from '../content';
import { lab } from '../lab/labContent';

const Header = ({ view }) => {
  const { lang, setLang, t } = useLang();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isLab = view === 'lab';

  // Highlight the nav link of the section in the middle of the screen (CV view only).
  useEffect(() => {
    if (isLab) return undefined;
    const sections = ['top', ...nav.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isLab]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when switching view, and lock page scroll while it is open.
  useEffect(() => setOpen(false), [view]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container header-inner">
        <a href={isLab ? '#/' : '#top'} className="logo" onClick={() => setOpen(false)}>
          BB<span>.</span>
        </a>

        {!isLab && (
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={active === n.id ? 'is-active' : ''}
                onClick={() => setOpen(false)}
              >
                {t(n.label)}
              </a>
            ))}
          </nav>
        )}

        <div className="header-actions">
          {isLab ? (
            <a className="view-switch" href="#/">
              <TbArrowLeft size={16} />
              <span>{t(lab.back)}</span>
            </a>
          ) : (
            <a className="view-switch is-lab" href="#/lab" onClick={() => setOpen(false)}>
              <TbFlask size={16} />
              <span>{t(lab.open)}</span>
            </a>
          )}
          <div className="lang-switch" role="group" aria-label={lang === 'fr' ? 'Langue' : 'Language'}>
            {['fr', 'en'].map((l) => (
              <button
                key={l}
                type="button"
                className={lang === l ? 'is-active' : ''}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          {!isLab && (
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
