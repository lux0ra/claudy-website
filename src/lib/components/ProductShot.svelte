<script lang="ts">
  let { view, alt }: {
    view: 'library' | 'markdown' | 'analytics' | 'settings';
    alt: string;
  } = $props();
</script>

{#each ['light', 'amoled'] as theme (theme)}
  <img
    class="product-shot product-shot--{theme}"
    src="/media/{view}-{theme}.webp"
    {alt}
    width="1280"
    height="800"
    loading="lazy"
    decoding="async"
  />
{/each}
