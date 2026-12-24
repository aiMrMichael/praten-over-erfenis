// @ts-check
import { defineConfig } from 'astro/config';
import zoekindex from './src/lib/zoekindex.mjs';

// Statische build, dezelfde URL's als v1: /werkwijze.html, /en/werkwijze.html, ...
export default defineConfig({
  site: 'https://pratenovererfenis.nl',
  output: 'static',
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  integrations: [zoekindex()],
});
