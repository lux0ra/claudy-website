<script lang="ts">
  import { siteOrigin } from '#lib/seo';

  let { title, description, path }: { title: string; description: string; path: string } = $props();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Claudy" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={`${siteOrigin}/media/social.png`} />
  <meta property="og:image:alt" content="Claudy — Self-hosted file sharing" />
  <meta name="twitter:card" content="summary_large_image" />
  {#if siteOrigin}
    <meta property="og:url" content={siteOrigin + path} />
    <link rel="canonical" href={siteOrigin + path} />
  {/if}
</svelte:head>
