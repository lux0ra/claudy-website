<script lang="ts">
  import { browser } from '$app/env';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { Check, Globe } from '@lucide/svelte';
  import { useLocale } from '#lib/i18n/index';
  import { basePath, localizedPath, type Language } from '#lib/i18n/locale';

  const locale = useLocale();
  const options = [
    { language: 'en', label: 'English' },
    { language: 'ru', label: 'Русский' },
  ] as const;

  let open = $state(false);
  let container: HTMLDivElement;
  let trigger: HTMLButtonElement;

  afterNavigate(() => {
    open = false;
  });

  function destination(language: Language) {
    return localizedPath(language, basePath(page.url.pathname)) +
      (browser ? page.url.search + location.hash : '');
  }

  function select(event: MouseEvent, language: Language) {
    const link = event.currentTarget as HTMLAnchorElement;
    const target = new URL(destination(language), location.origin);
    try {
      localStorage.setItem('claudy-language', language);
    } catch {
      // Keep an explicit English choice when the browser blocks storage.
      if (language === 'en' && target.pathname === '/') target.searchParams.set('lang', 'en');
    }
    link.href = target.href;
    open = false;
  }

  function outsideClick(event: MouseEvent) {
    if (open && event.target instanceof Node && !container.contains(event.target)) open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      open = false;
      trigger.focus();
    }
  }
</script>

<svelte:window onclick={outsideClick} onkeydown={onKeydown} />
<div class="language-switch" bind:this={container}>
  <button
    class="icon-btn"
    type="button"
    aria-label={locale.text.nav.language}
    title={locale.text.nav.language}
    aria-expanded={open}
    aria-controls="language-options"
    bind:this={trigger}
    onclick={() => {
      open = !open;
    }}
  >
    <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
  </button>
  <nav
    class="language-options"
    id="language-options"
    aria-label={locale.text.nav.language}
    hidden={!open}
  >
    {#each options as { language, label } (language)}
      <a
        href={destination(language)}
        lang={language}
        hreflang={language}
        aria-current={language === locale.language ? 'page' : undefined}
        data-sveltekit-reload
        onclick={(event) => select(event, language)}
      >
        {label}
        {#if language === locale.language}<Check
            size={13}
            strokeWidth={1.75}
            aria-hidden="true"
          />{/if}
      </a>
    {/each}
  </nav>
</div>
