// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE are injected by the GitHub Pages workflow (actions/configure-pages),
// so the build works both on <user>.github.io/<repo>/ and on a custom domain.
export default defineConfig({
  site: process.env.SITE || 'https://www.narcisus.pt',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
});
