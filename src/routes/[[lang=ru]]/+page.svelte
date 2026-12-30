<script lang="ts">
  import { onMount } from 'svelte';
  import snapshot from '../../../content/release.json';
  import { useLocale } from '#lib/i18n/index';
  import { buildSoftwareSchema, buildWebSiteSchema } from '#lib/seo';

  const locale = useLocale();
  import { isNewerOrEqualRelease, type ReleaseResult } from '#lib/release';
  import Seo from '#lib/components/Seo.svelte';
  import Hero from '#lib/components/Hero.svelte';
  import Features from '#lib/components/Features.svelte';
  import Architecture from '#lib/components/Architecture.svelte';
  import Downloads from '#lib/components/Downloads.svelte';
  import Resources from '#lib/components/Resources.svelte';

  let result = $state<ReleaseResult>({ release: snapshot, source: 'snapshot' });
  const structuredData = $derived([
    buildWebSiteSchema(locale.language),
    buildSoftwareSchema({
      language: locale.language,
      description: locale.text.hero.seoDescription,
      version: result.release.tag,
      publishedAt: result.release.publishedAt,
    }),
  ]);

  onMount(() => {
    const controller = new AbortController();
    fetch('/api/release', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const incoming: ReleaseResult = await response.json();
        if (isNewerOrEqualRelease(incoming.release, result.release)) result = incoming;
      })
      .catch(() => {}); // The prerendered release remains usable offline or when the Worker is unavailable.
    return () => controller.abort();
  });
</script>

<Seo
  title={locale.text.hero.seoTitle}
  description={locale.text.hero.seoDescription}
  path="/"
  {structuredData}
/>
<Hero release={result.release} />
<Features />
<Architecture />
<Downloads {result} />
<Resources />
