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
      const path = ['/galways-land-national-park', '/victoria-park-nuwara-eliya', '/nuwara-eliya-post-office', '/seetha-amman-kovil', '/pedro-tea-estate', '/nuwara-eliya-golf-club', '/horton-plains-national-park', '/new-zealand-farm-pattipola']
        .find((candidate) => item.url === new URL(candidate + '/', site).href);
      return path ? { ...item, url: new URL(path, site).href } : hakgalaSitemapSerializer(site)(item);
    } })],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});
