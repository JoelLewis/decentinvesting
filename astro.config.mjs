import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://decentinvesting.com',
  integrations: [svelte(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  // Astro 7 defaults to 'jsx' whitespace rules, which drop spaces between
  // multi-line expressions (e.g. Callout icon + title). Keep lossless mode.
  compressHTML: true,
});
