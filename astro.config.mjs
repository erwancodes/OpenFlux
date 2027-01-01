// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://openflux.erwanx.com',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/article/') && !page.includes('/page/') && !page.includes('/ajouter-flux') && !page.includes('/rs'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
