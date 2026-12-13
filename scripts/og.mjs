// Renders public/og.png (1200x630 social preview) from the brand settings.
// Usage: node scripts/og.mjs   (needs Playwright's Chromium on the machine)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');
const name = src.match(/const name = '([^']+)'/)[1];
const html = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500&family=Inter+Tight:wght@700&display=swap" rel="stylesheet"><style>
body{margin:0;width:1200px;height:630px;background:#0a2a21;color:#fff;font-family:Inter;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box;position:relative;overflow:hidden}
.logo{display:flex;gap:16px;align-items:center;font:700 40px 'Inter Tight';letter-spacing:-.02em}
.m{width:40px;height:54px;border-radius:9px;background:#0f5c45;position:relative;transform:rotate(-8deg);box-shadow:inset 0 0 0 2px #ffffff22}
.m:after,.c:after{content:'';position:absolute;inset:7px;border-radius:5px;background:linear-gradient(115deg,#ffe08a,#ffb199 22%,#d3b8ff 45%,#9ad9ff 68%,#b9f3cf 88%)}
h1{font:700 84px/1.02 'Inter Tight';letter-spacing:-.035em;margin:0;max-width:760px}
p{font-size:28px;color:#ffffffb8;margin:0}
.c{position:absolute;right:70px;top:120px;width:250px;height:350px;border-radius:18px;background:#f6f5f1;transform:rotate(9deg);box-shadow:0 40px 80px -20px #000a}
.c:after{inset:12px;border-radius:10px}
.c2{right:230px;top:170px;transform:rotate(-6deg);opacity:.9}
</style></head><body><div class="c c2"></div><div class="c"></div><div class="logo"><span class="m"></span>${name}</div><h1>Know what every box made you.</h1><p>No commission. No per-card fees. One flat monthly price.</p></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.screenshot({ path: new URL('../public/og.png', import.meta.url).pathname });
await b.close();
console.log('wrote public/og.png');
