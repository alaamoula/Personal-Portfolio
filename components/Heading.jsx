export default function Heading({ label, first, accent }) {
  return <div data-reveal className="mb-14"><span className="text-[11px] font-bold tracking-[3px]">{label}</span><h2 className="mt-4 font-display text-[clamp(52px,8vw,95px)] leading-none">{first} <span className="text-orange">{accent}</span></h2></div>;
}
