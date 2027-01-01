'use client';
import { useLang } from './LanguageProvider';
export default function Footer() {
  const { t } = useLang();
  return <footer className="flex flex-col justify-between gap-3 bg-ink px-[5%] py-7 text-[10px] tracking-wider text-white sm:flex-row"><p>{t.footer[0]}</p><p>{t.footer[1]}</p></footer>;
}
