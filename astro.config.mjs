// @ts-check
import { defineConfig } from 'astro/config';

// SITE e BASE são definidos pelo workflow do GitHub Pages (actions/configure-pages),
// para que o build funcione em <utilizador>.github.io/<repositório>/ e num domínio próprio.
export default defineConfig({
  site: process.env.SITE || 'https://www.narcisus.pt',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
});
