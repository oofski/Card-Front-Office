// Copies a built site and rewrites root-relative links ("/pricing/") into
// relative file links ("../pricing/index.html"), so the static output can be
// opened from any sub-path or straight from disk (used for preview hosting).
// Usage: node scripts/relativize.mjs <in-dir> <out-dir>
import { cpSync, readdirSync, readFileSync, writeFileSync, statSync, rmSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage: relativize <in> <out>'); process.exit(1); }
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(out);

const toFile = (url) => {
  const m = url.match(/^([^?#]*)(.*)$/);
  let path = m[1];
  const rest = m[2];
  if (path.endsWith('/')) path += 'index.html';
  else if (!posix.extname(path)) path += '/index.html';
  return { path: path.replace(/^\//, ''), rest };
};

let n = 0;
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const dir = dirname(relative(out, f));
  let html = readFileSync(f, 'utf8');
  html = html.replace(/\b(href|src)=(["'])(\/(?!\/)[^"']*)\2/g, (all, attr, q, url) => {
    const { path, rest } = toFile(url);
    if (!existsSync(join(out, path))) return all;
    let rel = posix.relative(dir === '.' ? '' : dir.split('\\').join('/'), path) || 'index.html';
    n++;
    return `${attr}=${q}${rel}${rest}${q}`;
  });
  if (relative(out, f) === 'index.html' && !html.includes('claude:search'))
    html = html.replace('</title>', '</title><meta name="claude:search" content="Marketing website preview for a back-office software product for sports card shops, breakers, resellers and distributors. Pages for product modules, audience solutions, pricing with a feature comparison, about, book a demo and legal stubs. Light paper background, card-table green and gold accents, holographic trading-card graphics.">');
  writeFileSync(f, html);
}
console.log(`relativized ${n} links in ${out}`);
