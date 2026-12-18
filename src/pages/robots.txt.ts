/** robots.txt: en la versión de trabajo bloquea todo; en producción (STAGING=false) abre el sitio y enlaza el mapa. */
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const staging = import.meta.env.STAGING !== 'false';
  const mapa = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site).href;
  return new Response(staging ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
