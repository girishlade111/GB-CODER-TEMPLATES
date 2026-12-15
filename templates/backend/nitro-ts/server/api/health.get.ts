import { defineEventHandler } from 'h3';

export default defineEventHandler(() => ({
  status: 'ok',
  framework: 'nitro',
  language: 'typescript',
  runtime: process.version,
  uptimeSeconds: Math.round(process.uptime()),
}));
