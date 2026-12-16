import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const LangContext = createContext(null);

const getInitialLang = () => {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) {
    // localStorage unavailable: fall back to the browser language
  }
  return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'fr' ? 'Boris Bouhali · Actuaire & analyste données' : 'Boris Bouhali · Actuary & Data Analyst';
    try {
      window.localStorage.setItem('lang', lang);
    } catch (e) {
      // ignore
    }
  }, [lang]);

  // t() picks the current language from a { en, fr } value; anything else is returned as is.
  const t = useCallback(
    (value) => (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value ? value[lang] : value),
    [lang]
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
