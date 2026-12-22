<script lang="ts">
  import { siteOrigin } from '#lib/seo';
  import { useLocale } from '#lib/i18n/index';
  import { languages, localizedPath } from '#lib/i18n/locale';

  let { title, description, path }: { title: string; description: string; path: string } = $props();
  const locale = useLocale();
  const openGraph = { en: 'en_US', ru: 'ru_RU' };
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Claudy" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={siteOrigin + locale.path(path)} />
  <meta property="og:locale" content={openGraph[locale.language]} />
  <meta
    property="og:locale:alternate"
    content={openGraph[locale.language === 'en' ? 'ru' : 'en']}
  />
  <meta property="og:image" content={`${siteOrigin}/media/social.png`} />
  <meta property="og:image:alt" content={locale.text.hero.seoTitle} />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="canonical" href={siteOrigin + locale.path(path)} />
  {#each languages as language (language)}
    <link rel="alternate" hreflang={language} href={siteOrigin + localizedPath(language, path)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={siteOrigin + path} />
</svelte:head>
