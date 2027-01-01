'use client';
import { useLang } from './LanguageProvider';
import { email, socials } from '../lib/site';
export default function Contact() {
  const { t } = useLang();
  const send = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    location.href = `mailto:${email}?subject=${encodeURIComponent(t.subject + ' ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.from)}`;
  };
  const field = 'w-full border-b-2 border-ink bg-transparent py-3 placeholder:text-ink';
  return (
    <section id="contact" className="bg-orange px-[5%] py-28 text-ink">
      <span className="text-xs font-bold tracking-[3px]">{t.touch}</span>
      <h2 className="my-11 font-display text-[clamp(52px,10vw,130px)] leading-none">{t.idea[0]}<br /><span className="text-paper">{t.idea[1]}</span></h2>
      <a href={`mailto:${email}`} className="btn-main hover:!border-ink hover:!bg-ink">{t.contactMe} ↗</a>
      <form onSubmit={send} className="mt-14 max-w-xl space-y-4">
        <input name="name" required aria-label={t.name} placeholder={t.name} className={field} />
        <input name="from" type="email" required aria-label={t.email} placeholder={t.email} className={field} />
        <textarea name="message" required minLength={10} rows={3} aria-label={t.message} placeholder={t.message} className={field} />
        <button className="btn-main hover:!border-ink hover:!bg-ink">{t.send}</button>
      </form>
      <div className="mt-20 flex flex-wrap gap-8">{Object.entries(socials).map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer" className="border-b border-ink pb-1 text-xs font-bold uppercase">{n} ↗</a>)}</div>
    </section>
  );
}
