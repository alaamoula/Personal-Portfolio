'use client';
import { useLang, LanguageSwitcher } from './LanguageProvider';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
const links = [['about', '👋'], ['skills', '⚡'], ['work', '💼'], ['contact', '✉️']];
export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      const end = innerHeight + scrollY >= document.body.scrollHeight - 5;
      setActive(end ? 'contact' : links.reduce((a, [id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight / 3 ? id : a, ''));
    };
    const onKey = e => e.key === 'Escape' && setOpen(false);
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('keydown', onKey); onScroll();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey); };
  }, []);
  return (
    <header className="sticky top-0 z-50 flex h-[85px] items-center justify-between border-b border-fg bg-bg px-[5%]">
      <a href="#" dir="ltr" className="text-lg font-bold tracking-tight sm:text-[22px]">ALAA MOULA <span className="text-orange">®</span></a>
      <nav id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-14 border-b bg-bg px-[5%] pt-6 pb-16 lg:static lg:flex lg:flex-row lg:gap-9 lg:border-0 lg:p-0`}>
        {links.map(([id, icon]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined} className={`group relative w-fit text-xs font-bold uppercase hover:text-orange ${active === id ? 'text-orange underline underline-offset-8' : ''}`}>
            {t.nav[id]}
            <span aria-hidden="true" className="pointer-events-none absolute top-[calc(100%+12px)] left-1/2 grid size-[38px] -translate-x-1/2 scale-0 place-items-center rounded-full bg-orange text-lg transition group-hover:scale-100 group-focus-visible:scale-100">{icon}</span>
          </a>
        ))}
        <LanguageSwitcher className="flex lg:hidden" />
      </nav>
      <div className="flex items-center gap-3 sm:gap-5">
        <p className="hidden items-center gap-2 text-xs font-bold sm:flex"><span className="size-2.5 rounded-full bg-orange" /> {t.available}</p>
        <LanguageSwitcher className="hidden lg:flex" />
        <ThemeToggle />
        <button className="text-2xl lg:hidden" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      </div>
    </header>
  );
}
