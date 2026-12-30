<script lang="ts">
  const dimensions = {
    library: { width: 1440, height: 832 },
    markdown: { width: 1440, height: 1132 },
    analytics: { width: 1280, height: 907 },
    settings: { width: 1280, height: 907 },
  } as const;

  let { view, alt }: {
    view: keyof typeof dimensions;
    alt: string;
  } = $props();
  const size = $derived(dimensions[view]);
</script>

{#each ['light', 'amoled'] as theme (theme)}
  <img
    class="product-shot product-shot--{theme}"
    src="/media/{view}-{theme}.webp"
    {alt}
    width={size.width}
    height={size.height}
    loading="lazy"
    decoding="async"
  />
{/each}
