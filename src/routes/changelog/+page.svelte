<script lang="ts">
  import DocArticle from '#lib/components/DocArticle.svelte';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<DocArticle
  current="changelog"
  path="/changelog"
  description="Release history and changes from the official Claudy repository."
  document={data.document}
/>
