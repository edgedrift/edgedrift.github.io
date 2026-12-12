import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://edgedrift.io',
  output: 'static',
  base: process.env.PUBLIC_PREVIEW_BASE || '/',
  trailingSlash: 'always',
});
