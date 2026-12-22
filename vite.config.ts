import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { publicPaths } from './src/lib/site.ts';

export default defineConfig({
  build: { sourcemap: false },
  plugins: [
    tailwindcss(),
    sveltekit({
      compilerOptions: { runes: true },
      adapter: adapter(),
      prerender: { entries: ['*', ...publicPaths] },
    }),
  ],
});
