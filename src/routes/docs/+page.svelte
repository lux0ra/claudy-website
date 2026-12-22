<script lang="ts">
  import { ArrowRight } from '@lucide/svelte';
  import { docs } from '#lib/site';
  import DocNav from '#lib/components/DocNav.svelte';
  import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
  title="Documentation — Claudy"
  description="Install, configure, integrate and upgrade your Claudy server."
  path="/docs"
/>
<div class="wrap docs-layout">
  <DocNav current="index" />
  <article class="docs-prose">
    <h1>Documentation</h1>
    <p>Install, configure, integrate and upgrade your Claudy server.</p>
    <div class="doc-list">
      {#each docs as { slug, title, summary } (slug)}
        <a href={`/docs/${slug}`}>
          <span><strong>{title}</strong><small>{summary}</small></span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      {/each}
    </div>
  </article>
</div>
