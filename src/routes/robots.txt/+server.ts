import { siteOrigin } from '#lib/seo';
import type { RequestHandler } from './$types';

export const prerender = Boolean(siteOrigin);

export const GET: RequestHandler = ({ url }) =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${siteOrigin || url.origin}/sitemap.xml\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
