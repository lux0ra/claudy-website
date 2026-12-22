<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { Menu, Moon, Sun, X } from '@lucide/svelte';
  import { onMount } from 'svelte';
  import { useLocale } from '#lib/i18n/index';
  import LanguageSwitch from './LanguageSwitch.svelte';
  import { repository } from '#lib/site';

  type Theme = 'system' | 'dark' | 'light';
  const locale = useLocale();
  const links = $derived([
    { href: locale.path('/#features'), label: locale.text.nav.features },
    { href: locale.path('/#documentation'), label: locale.text.nav.docs },
  ]);

  let theme = $state<Theme>('system');
  let systemDark = $state(false);
  let open = $state(false);
  let menuButton: HTMLButtonElement;
  const modes = $derived<Theme[]>(
    systemDark ? ['system', 'light', 'dark'] : ['system', 'dark', 'light'],
  );
  const nextTheme = $derived(modes[(modes.indexOf(theme) + 1) % modes.length]);
  const themeLabel = $derived(
    `${locale.text.nav.theme}: ${locale.text.nav.modes[theme]}. ${locale.text.nav.switchTheme} ${locale.text.nav.modes[nextTheme]}`,
  );

  onMount(() => {
    const saved = document.documentElement.dataset.theme;
    if (saved === 'dark' || saved === 'light') theme = saved;
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const updateSystem = () => {
      systemDark = preference.matches;
    };
    updateSystem();
    preference.addEventListener('change', updateSystem);
    return () => preference.removeEventListener('change', updateSystem);
  });

  afterNavigate(() => {
    open = false;
  });

  function changeTheme() {
    theme = nextTheme;
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem('claudy-theme', theme);
    } catch {
      // The current selection still applies when storage is disabled.
    }
  }

  function closeOnEscape(event: KeyboardEvent) {
    if (open && event.key === 'Escape') {
      open = false;
      menuButton.focus();
    }
  }
</script>

<svelte:window onkeydown={closeOnEscape} />
<a class="skip" href="#main">{locale.text.nav.skip}</a>
<div id="top" class="header-spacer" aria-hidden="true"></div>
<header class="site-header">
  <div class="wrap head-inner">
    <a class="brand" href={locale.path('/')} aria-label={locale.text.nav.home}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path
          d="M8.5 18h8.75a3.75 3.75 0 0 0 .75-7.42A5.5 5.5 0 0 0 7.3 9.05 4.25 4.25 0 0 0 8.5 18Z"
        />
        <circle cx="8.75" cy="14" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span>Claudy</span>
    </a>
    <nav class="head-links" aria-label={locale.text.nav.main}>
      {#each links as { href, label } (href)}
        <a {href}>{label}</a>
      {/each}
    </nav>
    <div class="head-actions">
      <button
        class="icon-btn theme"
        type="button"
        aria-label={themeLabel}
        title={themeLabel}
        onclick={changeTheme}
      >
        <Moon class="theme-moon" size={16} strokeWidth={1.75} aria-hidden="true" />
        <Sun class="theme-sun" size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <LanguageSwitch />
      <button
        class="icon-btn menu-btn"
        type="button"
        aria-label={open ? locale.text.nav.close : locale.text.nav.open}
        aria-expanded={open}
        aria-controls="mobile-nav"
        bind:this={menuButton}
        onclick={() => {
          open = !open;
        }}
      >
        {#if open}<X size={16} strokeWidth={1.75} aria-hidden="true" />
        {:else}<Menu size={16} strokeWidth={1.75} aria-hidden="true" />{/if}
      </button>
    </div>
  </div>
  <nav class="wrap mobile-nav" id="mobile-nav" aria-label={locale.text.nav.mobile} hidden={!open}>
    {#each [...links, { href: locale.path('/#download'), label: locale.text.nav.download }, { href: repository, label: 'GitHub' }] as { href, label } (href)}
      <a
        {href}
        onclick={() => {
          open = false;
        }}
      >
        {label}
      </a>
    {/each}
  </nav>
</header>
