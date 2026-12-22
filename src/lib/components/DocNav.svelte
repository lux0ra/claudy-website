<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  import { docs } from '#lib/site';

  let { current = '' }: { current?: string } = $props();
  const locale = useLocale();
</script>

<nav class="docs-nav" aria-label={locale.text.nav.docs}>
  <a href={locale.path('/docs')} aria-current={current === 'index' ? 'page' : undefined}>
    {locale.text.nav.docs}
  </a>
  {#each docs as { slug } (slug)}
    <a href={locale.path(`/docs/${slug}`)} aria-current={current === slug ? 'page' : undefined}>
      {locale.text.docs.items[slug].title}
    </a>
  {/each}
  <a href={locale.path('/changelog')} aria-current={current === 'changelog' ? 'page' : undefined}>
    {locale.text.docs.changelog}
  </a>
</nav>
