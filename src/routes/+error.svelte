<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  import { page } from '$app/state';
  const locale = useLocale();
</script>

<svelte:head>
  <title>{page.status} — Claudy</title>
  <meta name="robots" content="noindex" />
</svelte:head>
<div class="wrap docs-layout">
  <article class="docs-prose">
    <h1>{page.status === 404 ? locale.text.error.missing : locale.text.error.generic}</h1>
    <a class="text-link" href={locale.path('/')}>{locale.text.error.home}</a>
  </article>
</div>
