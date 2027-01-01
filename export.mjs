// Copies the build to /site and fixes font paths so it opens without a server
import fs from 'node:fs';
fs.rmSync('site', { recursive: true, force: true });
fs.cpSync('out', 'site', { recursive: true });
const dir = 'site/_next/static/css';
for (const f of fs.readdirSync(dir)) {
  const p = `${dir}/${f}`;
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('url(_next/static/media/', 'url(../media/'));
}
