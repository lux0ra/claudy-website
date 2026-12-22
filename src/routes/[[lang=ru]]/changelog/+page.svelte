<script lang="ts">
  import DocArticle from '#lib/components/DocArticle.svelte';
  import { useLocale } from '#lib/i18n/index';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
  const locale = useLocale();
</script>

<DocArticle
  current="changelog"
  path="/changelog"
  description={locale.text.docs.changelogDescription}
  document={data.document}
/>
