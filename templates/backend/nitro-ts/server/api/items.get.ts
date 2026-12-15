import { defineEventHandler } from 'h3';

export default defineEventHandler(() => ({
  count: 2,
  items: [
    { id: 1, title: 'File-System Server Routing', route: 'server/api/items.get.ts' },
    { id: 2, title: 'Universal Build Output', route: '.output/server/index.mjs' },
  ],
}));
