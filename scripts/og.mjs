// Renders public/og.png (1200x630 social preview) from the brand settings.
// Usage: node scripts/og.mjs   (needs Playwright's Chromium on the machine)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');
const name = src.match(/const name = '([^']+)'/)[1];
const mark = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const html = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Inter+Tight:wght@700&display=swap" rel="stylesheet"><style>
body{margin:0;width:1200px;height:630px;background:#04251a;color:#fff;font-family:Inter;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box;position:relative;overflow:hidden}
.logo{display:flex;gap:16px;align-items:center;font:700 40px 'Inter Tight';letter-spacing:-.02em}
h1{font:700 64px/1.05 'Inter Tight';letter-spacing:-.035em;margin:0;max-width:760px}
p{font-size:28px;color:#ffffffb8;margin:0}
.logo svg{width:40px;height:56px}
.big{position:absolute;right:90px;top:110px;width:300px;transform:rotate(6deg);filter:drop-shadow(0 40px 60px #0008)}
.big svg{width:100%;height:auto}
</style></head><body><div class="big">${mark}</div><div class="logo">${mark}${name}</div><h1>Unified revenue and operations infrastructure for your card business.</h1><p>Flat monthly pricing. No commission or per-card fees.</p></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.screenshot({ path: new URL('../public/og.png', import.meta.url).pathname });
await b.close();
console.log('wrote public/og.png');
