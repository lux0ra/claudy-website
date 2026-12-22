import { publicPaths } from '#lib/site';
import { siteOrigin } from '#lib/seo';
import type { RequestHandler } from './$types';

export const prerender = Boolean(siteOrigin);

export const GET: RequestHandler = ({ url }) => {
  const origin = siteOrigin || url.origin;
  const items = publicPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`,
    {
      headers: { 'content-type': 'application/xml; charset=utf-8' },
    },
  );
};
