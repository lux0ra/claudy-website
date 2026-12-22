<script lang="ts">
  import type { Snippet } from 'svelte';
  let {
    id,
    eyebrow,
    title,
    children,
  }: { id: string; eyebrow: string; title: string; children?: Snippet } = $props();
</script>

<div class="section-head">
  <div class="eyeline">{eyebrow}</div>
  <h2 {id}>{title}</h2>
  {@render children?.()}
</div>
