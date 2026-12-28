import { PUBLIC_SITE_URL } from '$app/env/public';
import { localizedPath, type Language } from './i18n/locale.ts';
import { license, repository, stableReleases } from './site.ts';

export const defaultSiteOrigin = 'https://claudy.luxora.lol';
export const siteOrigin = PUBLIC_SITE_URL || defaultSiteOrigin;

const author = {
  '@type': 'Person',
  name: 'luxora',
  url: 'https://luxora.lol/',
  sameAs: ['https://github.com/lux0ra'],
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function buildWebSiteSchema(language: Language): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${siteOrigin}/#website`,
    name: 'Claudy',
    alternateName: 'Claudy by luxora',
    url: `${siteOrigin}${localizedPath(language, '/')}`,
    inLanguage: language === 'ru' ? 'ru-RU' : 'en-US',
    publisher: author,
  };
}

export function buildSoftwareSchema({
  language,
  description,
  version,
  publishedAt,
}: {
  language: Language;
  description: string;
  version: string;
  publishedAt: string;
}): Record<string, unknown> {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${siteOrigin}/#software`,
    name: 'Claudy',
    description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Linux',
    softwareVersion: version,
    dateModified: publishedAt,
    url: `${siteOrigin}${localizedPath(language, '/')}`,
    downloadUrl: stableReleases,
    codeRepository: repository,
    license,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    image: `${siteOrigin}/media/social.png`,
    screenshot: `${siteOrigin}/media/library-amoled.webp`,
    author,
    inLanguage: language === 'ru' ? 'ru-RU' : 'en-US',
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[],
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildTechArticleSchema({
  title,
  description,
  url,
  language,
  dateModified,
  version,
}: {
  title: string;
  description: string;
  url: string;
  language: Language;
  dateModified: string;
  version: string;
}): Record<string, unknown> {
  return {
    '@type': 'TechArticle',
    headline: title,
    description,
    url,
    inLanguage: language === 'ru' ? 'ru-RU' : 'en-US',
    dateModified,
    version,
    image: `${siteOrigin}/media/social.png`,
    author,
    publisher: author,
    isPartOf: { '@id': `${siteOrigin}/#website` },
  };
}
