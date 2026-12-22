<script lang="ts">
  import DocArticle from '#lib/components/DocArticle.svelte';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<DocArticle
  current={data.slug}
  path={`/docs/${data.slug}`}
  description={data.summary}
  document={data.document}
/>
