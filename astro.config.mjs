// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site.ts';

export default defineConfig({
  site: SITE.url,
  integrations: [sitemap({ filter: (page) => !page.includes('/legal/') && !page.includes('/404') })],
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
});
