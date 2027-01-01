'use client';
import { useLang } from './LanguageProvider';
import Heading from './Heading';
import TechStack from './TechStack';
const skills = [['FRONT-END', 'HTML / CSS / JavaScript'], ['BACK-END', 'PHP / Python / MySQL'], ['FRAMEWORKS', 'React / Flutter'], ['TOOLS', 'Git / GitHub / VS Code']];
export default function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="bg-ink px-[5%] py-28 text-paper">
      <Heading {...t.skillsHead} />
      <div className="grid border-t border-white/30 sm:grid-cols-2">
        {skills.map(([title, text], i) => (
          <div key={title} className="relative border-b border-white/30 px-5 py-9 transition-all hover:bg-orange hover:ps-9 sm:odd:border-e">
            <span className="text-xs">0{i + 1}</span><span aria-hidden="true" className="absolute top-7 end-7 text-2xl">↗</span>
            <h3 className="mt-5 mb-2 font-display text-4xl">{t.skills[i]}</h3><p className="text-[13px] opacity-75">{text}</p>
          </div>
        ))}
      </div>
      <TechStack />
    </section>
  );
}
