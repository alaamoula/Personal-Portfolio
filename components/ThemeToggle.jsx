'use client';
import { useLang } from './LanguageProvider';
import { useEffect, useState } from 'react';
export default function ThemeToggle() {
  const { t } = useLang();
  const [theme, setTheme] = useState('light');
  useEffect(() => setTheme(document.documentElement.dataset.theme), []);
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  };
  return <button onClick={toggle} aria-label="Toggle color theme" className="cursor-pointer border px-3 py-2 text-[11px] font-bold hover:text-orange">{theme === 'dark' ? t.light : t.dark}</button>;
}
