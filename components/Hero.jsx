'use client';
import { useLang } from './LanguageProvider';
export default function Hero() {
  const { t } = useLang();
  return (
    <section className="grid min-h-[650px] grid-cols-1 items-center gap-10 px-[5%] py-16 min-[901px]:grid-cols-[1.1fr_.9fr]">
      <div>
        <p className="mb-6 text-[11px] font-bold tracking-[2px]">{t.hello}</p>
        <h1 className="font-display text-[clamp(52px,8vw,120px)] leading-[.95] -tracking-[2px]">{t.h1[0]} <span className="block text-orange">{t.h1[1]}</span> {t.h1[2]}</h1>
        <h3 className="mt-6 text-[13px] font-bold tracking-[2px]">{t.role}</h3>
        <p className="my-6 max-w-[440px] text-sm leading-7">{t.intro}</p>
        <a href="#work" className="btn-main">{t.explore} ↗</a>
      </div>
      <div dir="ltr" className="group relative flex h-80 items-center justify-center sm:h-[470px]" aria-hidden="true">
        <div className="absolute inset-9 bg-[linear-gradient(color-mix(in_srgb,var(--fg)_13%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--fg)_13%,transparent)_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-[12%] right-0 h-[65%] w-3/4 bg-orange transition duration-500 group-hover:translate-x-[-8px]" />
        <div className="absolute bottom-0 left-[10%] h-3/4 w-[30%] bg-blue transition duration-500 group-hover:translate-y-2" />
        <div className="relative z-10 flex h-[65%] w-3/4 -rotate-5 flex-col items-center justify-center bg-ink text-paper shadow-[15px_15px_0_#fff] transition duration-500 group-hover:rotate-0">
          <span className="text-[13px] tracking-[5px]">CODE</span>
          <strong className="text-7xl text-orange sm:text-[110px]">&lt;/&gt;</strong>
          <small className="text-center tracking-[3px]">CREATING THE FUTURE</small>
        </div>
        <div className="absolute top-0 right-0 z-20 animate-[float_4s_ease-in-out_infinite] text-7xl">✳</div>
        <div className="absolute right-0 bottom-0 text-xs font-bold">01 / 04</div>
      </div>
    </section>
  );
}
