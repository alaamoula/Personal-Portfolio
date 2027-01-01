'use client';
import { useLang } from './LanguageProvider';
import Heading from './Heading';
export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className="border-t border-fg px-[5%] py-28">
      <Heading {...t.aboutHead} />
      <div data-reveal className="grid gap-8 md:grid-cols-2 md:gap-16">
        <h3 className="font-display text-[clamp(36px,5vw,55px)] leading-tight">{t.motto[0]}<br />{t.motto[1]}</h3>
        <div className="space-y-5 leading-[1.9]">
          <p>{t.bio[0]}</p>
          <p>{t.bio[1]}</p>
          <a href="#contact" className="inline-block border-b-2 border-orange pb-2 font-bold">{t.connect} ↗</a>
        </div>
      </div>
    </section>
  );
}
