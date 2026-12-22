<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { setLanguage } from '#lib/i18n/index';
  import { languageFromPath } from '#lib/i18n/locale';
  import '#lib/styles/global.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
  setLanguage(() => languageFromPath(page.url.pathname));
  afterNavigate(() => {
    document.documentElement.lang = languageFromPath(page.url.pathname);
  });
</script>

<Header />
<main id="main" tabindex="-1">
  {@render children()}
</main>
<Footer />
