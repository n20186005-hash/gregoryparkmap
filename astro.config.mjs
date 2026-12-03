import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { hakgalaSitemapSerializer } from './src/lib/hakgala-sitemap.mjs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Canonical origin for the single-attraction site (override with PUBLIC_SITE_URL).
const site = process.env.PUBLIC_SITE_URL || 'https://gregoryparkmap.com';

export default defineConfig({
  site,
  output: 'server',
  adapter: cloudflare(),
  integrations: [sitemap({ serialize(item) {
      const url = new URL('/galways-land-national-park', site).href;
      return item.url === url + '/' ? { ...item, url } : hakgalaSitemapSerializer(site)(item);
    } })],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});
