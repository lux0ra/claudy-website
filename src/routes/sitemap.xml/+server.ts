import snapshot from '../../../content/release.json';
import { languages, localizedPath } from '#lib/i18n/locale';
import { basePublicPaths } from '#lib/site';
import { siteOrigin } from '#lib/seo';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
  const origin = siteOrigin;
  const lastmod = snapshot.publishedAt;
  const items = basePublicPaths.flatMap((path) => {
    const alternates = languages.map(
      (language) =>
        `    <xhtml:link rel="alternate" hreflang="${language}" href="${origin}${localizedPath(language, path)}"/>`,
    );
    alternates.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${path}"/>`,
    );
    return languages.map((language) =>
      [
        '  <url>',
        `    <loc>${origin}${localizedPath(language, path)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        ...alternates,
        '  </url>',
      ].join('\n'),
    );
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items.join('\n')}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
};
