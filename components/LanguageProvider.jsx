'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { translations, languages } from '../lib/translations';

const Context = createContext(null);
export const useLang = () => useContext(Context);

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem('lang'); } catch {}
    const first = saved || navigator.language.slice(0, 2);
    if (translations[first]) setLang(first);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const changeLang = next => {
    setLang(next);
    try { localStorage.setItem('lang', next); } catch {}
  };

  return <Context.Provider value={{ lang, changeLang, t: translations[lang] }}>{children}</Context.Provider>;
}

export function LanguageSwitcher({ className }) {
  const { lang, changeLang } = useLang();
  return (
    <div dir="ltr" className={`gap-1 ${className}`}>
      {Object.entries(languages).map(([code, label]) => (
        <button key={code} onClick={() => changeLang(code)} aria-pressed={lang === code} className={`cursor-pointer px-1.5 py-1 text-[11px] font-bold ${lang === code ? 'bg-orange text-ink' : ''}`}>{label}</button>
      ))}
    </div>
  );
}