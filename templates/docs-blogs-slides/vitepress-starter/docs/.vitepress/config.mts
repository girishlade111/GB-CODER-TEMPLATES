import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'VitePress Docs',
  description: 'Vue & Vite powered static documentation workspace',
  themeConfig: {
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API', link: '/reference/api' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Markdown Extensions', link: '/guide/markdown-features' },
        ],
      },
      {
        text: 'Reference',
        items: [{ text: 'API Overview', link: '/reference/api' }],
      },
    ],
  },
});
