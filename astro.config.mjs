import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://material.tikajaya.com',
  output: 'static',
  integrations: [tailwind()],
});
