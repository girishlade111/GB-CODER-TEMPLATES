import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://example.com',
  server: {
    port: 4321,
    host: true,
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/noop',
    },
  },
  integrations: [mdx(), sitemap()],
});
