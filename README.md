# Card Front Office: marketing website

Static marketing site built with [Astro](https://astro.build). No runtime server, no client framework:
every page is plain HTML and CSS with a few small inline scripts.

## Pages
`/` home · `/product/` modules · `/solutions/card-shops/` · `/solutions/resellers/` · `/solutions/distributors/` ·
`/pricing/` plans, add-ons, feature matrix, FAQ · `/about/` · `/demo/` book a demo form ·
`/legal/terms/`, `/legal/privacy/`, `/legal/dpa/` (outline stubs, `noindex` until a lawyer writes them) · `404`

## Change the name, prices or features
Everything brand- and plan-related lives in **`src/config/site.ts`**:
- `name` and `domain`: change these two lines to rename the product everywhere (titles, meta tags, emails, copy).
- `PLANS`: plan cards and prices (annual = 10 × monthly is computed).
- `MATRIX`: the pricing-page feature comparison.
- `MODULES`: the product page sections.
- `formEndpoint`: where the demo form posts JSON. Empty = preview mode (shows a "not sent" confirmation).

After renaming, regenerate the social image: `node scripts/og.mjs` (needs Playwright's Chromium).

## Commands
```
npm install
npm run dev            # local dev server
npm run build          # production build into dist/
npm run build:preview  # build + copy to preview-dist/ with relative links (for static previews)
```

## Deploy
`dist/` is a static folder: deploy to Cloudflare Pages, Netlify, Vercel or Render static sites
(build command `npm run build`, output `dist`). Set the real domain in `src/config/site.ts` first so
canonical URLs, the sitemap and social tags are right.

## Design
Palette "Emerald": white ground, ink `#0b0f0d`, vivid emerald `#008a52` (brand), bright emerald
`#16c77a` (highlights), deep green `#04251a` (dark bands, footer). Red is only for negative numbers.
Type: Inter Tight (headings) and Inter (body). Tokens are at the top of `src/styles/global.css`.
Animations use transform and opacity only and switch off under `prefers-reduced-motion`.
The home page "Six tools out. One system in." animation lives in `src/components/Merge.astro`.

## Content rules
No invented customers, logos, testimonials or results. Placeholder slots are marked as placeholders.
All figures inside product screen mock-ups are invented sample data and are labelled as such.
