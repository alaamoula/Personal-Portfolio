// EDIT YOUR LINKS HERE. Empty project fields stay hidden.
export const email = 'your-email@example.com';
export const socials = { GitHub: 'https://github.com/', LinkedIn: 'https://linkedin.com/', Instagram: 'https://instagram.com/' };
export const projects = [
  ['WEB DEVELOPMENT', 'Website / Front-end', '</>', 'bg-[#171717] text-orange'],
  ['UI / UX DESIGN', 'Interface / Experience', '✳', 'bg-blue text-white'],
  ['CREATIVE PROJECTS', 'Personal / Experiments', '01', 'bg-[#d8d3c8] text-ink'],
].map(([title, text, symbol, color]) => ({ title, text, symbol, color, image: '', tech: '', github: '', demo: '' }));
