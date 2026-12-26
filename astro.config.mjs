import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://md-jawad-117.github.io',
  trailingSlash: 'always',
  vite: { plugins: [tailwind()] },
});
