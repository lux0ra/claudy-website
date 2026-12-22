<script lang="ts">
  import '#lib/styles/global.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children } = $props();
</script>

<Header />
<main id="main" tabindex="-1">
  {@render children()}
</main>
<Footer />
