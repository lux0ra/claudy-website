<script lang="ts">
  import { docs } from '#lib/site';

  let { current = '' }: { current?: string } = $props();
</script>

<nav class="docs-nav" aria-label="Documentation">
  <a href="/docs" aria-current={current === 'index' ? 'page' : undefined}>Documentation</a>
  {#each docs as { slug, title } (slug)}
    <a href={`/docs/${slug}`} aria-current={current === slug ? 'page' : undefined}>{title}</a>
  {/each}
  <a href="/changelog" aria-current={current === 'changelog' ? 'page' : undefined}>Changelog</a>
</nav>
