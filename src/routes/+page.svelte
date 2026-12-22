<script lang="ts">
  import { onMount } from 'svelte';
  import snapshot from '../../content/release.json';
  import type { ReleaseResult } from '#lib/release';
  import Seo from '#lib/components/Seo.svelte';
  import Hero from '#lib/components/Hero.svelte';
  import Features from '#lib/components/Features.svelte';
  import Architecture from '#lib/components/Architecture.svelte';
  import Downloads from '#lib/components/Downloads.svelte';
  import Resources from '#lib/components/Resources.svelte';

  let result = $state<ReleaseResult>({ release: snapshot, source: 'snapshot' });

  onMount(() => {
    const controller = new AbortController();
    fetch('/api/release', { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) result = await response.json();
      })
      .catch(() => {}); // The prerendered release remains usable offline or when the Worker is unavailable.
    return () => controller.abort();
  });
</script>

<Seo
  title="Claudy — Self-hosted file sharing"
  description="Your files, media, and Markdown on a server you control. Explore Claudy and download the stable Linux release."
  path="/"
/>
<Hero release={result.release} />
<Features />
<Architecture />
<Downloads {result} />
<Resources />
