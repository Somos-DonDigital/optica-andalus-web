// @ts-check
/**
 * Óptica Andalus · web.
 * Versión de trabajo en GitHub Pages (https://somos-dondigital.github.io/optica-andalus-web/).
 * En producción (opticaandalus.com): SITE_URL=https://opticaandalus.com BASE_PATH=/ STAGING=false.
 * Todas las rutas internas pasan por url() (src/lib/url.ts), así que basta con cambiar la base.
 */
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://somos-dondigital.github.io',
  base: process.env.BASE_PATH ?? '/optica-andalus-web',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
