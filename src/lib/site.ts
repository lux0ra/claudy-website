import { languages, localizedPath } from './i18n/locale.ts';

export const repository = 'https://github.com/lux0ra/claudy';
export const stableReleases = `${repository}/releases/latest`;
export const license = `${repository}/blob/main/LICENSE`;

export const docs = [
  { slug: 'installation', source: { en: 'docs/INSTALL.md', ru: 'docs/ru/INSTALL.md' } },
  { slug: 'configuration', source: { en: '.env.example', ru: '.env.example' } },
  { slug: 'api', source: { en: 'docs/API.md', ru: 'docs/ru/API.md' } },
  { slug: 'upgrade', source: { en: 'docs/UPGRADE.md', ru: 'docs/ru/UPGRADE.md' } },
  { slug: 'oracle', source: { en: 'docs/ORACLE.md', ru: 'docs/ru/ORACLE.md' } },
] as const;

export const basePublicPaths = [
  '/',
  '/docs',
  ...docs.map(({ slug }) => `/docs/${slug}` as const),
  '/changelog',
] as const;
export const publicPaths = languages.flatMap((language) =>
  basePublicPaths.map((path) => localizedPath(language, path)),
);
