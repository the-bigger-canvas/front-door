// @ts-check
import { defineConfig } from 'astro/config';

// thebiggercanvas.com: a static site, built by GitHub Actions and served by GitHub Pages.
export default defineConfig({
  site: 'https://thebiggercanvas.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
