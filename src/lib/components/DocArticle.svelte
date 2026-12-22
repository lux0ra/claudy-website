<script lang="ts">
  import { ExternalLink } from '@lucide/svelte';
  import DocNav from './DocNav.svelte';
  import Seo from './Seo.svelte';

  let {
    current,
    path,
    description,
    document,
  }: {
    current: string;
    path: string;
    description: string;
    document: {
      html: string;
      title: string;
      headings: { id: string; label: string }[];
      sourceUrl: string;
      version: string;
    };
  } = $props();
</script>

<Seo title={`${document.title} — Claudy`} {description} {path} />
<div class="wrap docs-layout">
  <DocNav {current} />
  <div class="docs-reading">
    <article class="docs-prose">
      <!-- Markdown is rendered with raw HTML disabled on the server. -->
      {@html document.html}
      <a class="text-link doc-source" href={document.sourceUrl}>
        View upstream source · {document.version}
        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </article>
    {#if document.headings.length > 1}
      <nav class="docs-toc" aria-label="On this page">
        <b>On this page</b>
        {#each document.headings as { id, label } (id)}
          <a href={`#${id}`}>{label}</a>
        {/each}
      </nav>
    {/if}
  </div>
</div>
