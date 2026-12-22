import { defineConfig } from '@cloudflare/config';

export default defineConfig({
  worker: {
    name: 'claudy-website',
    compatibilityDate: '2026-12-22',
    compatibilityFlags: ['nodejs_compat'],
  },
});
