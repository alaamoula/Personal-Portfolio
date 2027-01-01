'use client';
import { useLang } from './LanguageProvider';
import Heading from './Heading';
import { projects } from '../lib/site';
export default function Projects() {
  const { t } = useLang();
  return (
    <section id="work" className="border-b border-fg px-[5%] py-28">
      <Heading {...t.workHead} />
      <div data-reveal className="row g-4">
        {projects.map((p, i) => (
          <div key={p.title} className="col-12 col-md-6 col-lg-4">
            <article className="group h-full border border-fg transition hover:-translate-y-2">
              <div className={`relative flex h-[230px] items-center justify-center overflow-hidden ${p.color}`}>
                {p.image ? <img src={p.image} alt={t.projects[i][0]} loading="lazy" className="size-full object-cover" /> : <div dir="ltr" aria-hidden="true" className="font-display text-[100px] transition duration-500 group-hover:scale-120 group-hover:-rotate-10">{p.symbol}</div>}
                <span className="absolute top-4 start-4 font-bold">0{i + 1}</span>
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-bold">{t.projects[i][0]}</h3><p className="mt-2 text-[11px] text-muted">{t.projects[i][1]}</p>
                {p.tech && <p className="mt-2 text-xs">{p.tech}</p>}
                <div className="mt-3 flex gap-4 text-xs font-bold">
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer">GITHUB ↗</a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">{t.demo} ↗</a>}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
