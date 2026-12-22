<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} — Claudy</title>
  <meta name="robots" content="noindex" />
</svelte:head>
<div class="wrap docs-layout">
  <article class="docs-prose">
    <h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
    <a class="text-link" href="/">Back to Claudy</a>
  </article>
</div>
