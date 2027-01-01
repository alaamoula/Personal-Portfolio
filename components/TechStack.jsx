import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';
const tech = [['HTML5', FaHtml5], ['CSS3', FaCss3Alt], ['JavaScript', FaJs], ['React.js', FaReact], ['Next.js', SiNextdotjs], ['Bootstrap', FaBootstrap], ['Tailwind CSS', SiTailwindcss], ['Git', FaGitAlt], ['GitHub', FaGithub]];
export default function TechStack() {
  return <ul data-reveal className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">{tech.map(([name, Icon]) => <li key={name} className="flex flex-col items-center gap-3 border border-white/30 py-6 text-xs transition hover:-translate-y-2 hover:border-orange hover:bg-orange"><Icon size={32} aria-hidden="true" />{name}</li>)}</ul>;
}
