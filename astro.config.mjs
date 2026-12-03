import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are filled in by the GitHub Pages workflow,
// so the site keeps working if the repository is renamed.
export default defineConfig({
  site: process.env.SITE_URL || 'https://sanhtet-sanpai.github.io',
  base: process.env.BASE_PATH || '/',
});
