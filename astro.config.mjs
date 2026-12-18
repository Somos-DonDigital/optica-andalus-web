// @ts-check
/**
 * Óptica Andalus · web.
 * Versión de trabajo en GitHub Pages (https://somos-dondigital.github.io/optica-andalus-web/).
 * En producción (opticaandalus.com): SITE_URL=https://opticaandalus.com BASE_PATH=/ STAGING=false.
 * Todas las rutas internas pasan por url() (src/lib/url.ts), así que basta con cambiar la base.
 */
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://somos-dondigital.github.io',
  base: process.env.BASE_PATH ?? '/optica-andalus-web',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Mapa del sitio con las versiones de cada idioma (hreflang) para Google
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE' } } })],
});
