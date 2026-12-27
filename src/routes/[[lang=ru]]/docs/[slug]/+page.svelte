<script lang="ts">
  import DocArticle from '#lib/components/DocArticle.svelte';
  import { useLocale } from '#lib/i18n/index';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
  const locale = useLocale();
</script>

<DocArticle
  current={data.slug}
  path={`/docs/${data.slug}`}
  description={locale.text.docs.items[data.slug].seoDescription}
  document={data.document}
/>
