<script lang="ts">
  import { serializeJsonLd, siteOrigin } from '#lib/seo';
  import { useLocale } from '#lib/i18n/index';
  import { languages, localizedPath } from '#lib/i18n/locale';

  let {
    title,
    description,
    path,
    type = 'website',
    structuredData = [],
  }: {
    title: string;
    description: string;
    path: string;
    type?: 'website' | 'article';
    structuredData?: Record<string, unknown>[];
  } = $props();

  const locale = useLocale();
  const openGraph = { en: 'en_US', ru: 'ru_RU' };
  const canonicalUrl = $derived(siteOrigin + locale.path(path));
  const socialImage = `${siteOrigin}/media/social.png`;
  const jsonLd = $derived(
    structuredData.length > 0
      ? serializeJsonLd({ '@context': 'https://schema.org', '@graph': structuredData })
      : '',
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="author" content="luxora" />
  <meta
    name="robots"
    content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  />
  <meta property="og:type" content={type} />
  <meta property="og:site_name" content="Claudy" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:locale" content={openGraph[locale.language]} />
  <meta
    property="og:locale:alternate"
    content={openGraph[locale.language === 'en' ? 'ru' : 'en']}
  />
  <meta property="og:image" content={socialImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:alt" content={locale.text.hero.seoTitle} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={socialImage} />
  <meta name="twitter:image:alt" content={locale.text.hero.seoTitle} />
  <link rel="canonical" href={canonicalUrl} />
  {#each languages as language (language)}
    <link rel="alternate" hreflang={language} href={siteOrigin + localizedPath(language, path)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={siteOrigin + path} />
  {#if jsonLd}
    {@html `<script type="application/ld+json">${jsonLd}</script>`}
  {/if}
</svelte:head>
