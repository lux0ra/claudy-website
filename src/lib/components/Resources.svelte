<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { BookOpen, Braces, ExternalLink, ShieldCheck } from '@lucide/svelte';
  import { license, repository } from '#lib/site';
  import SectionHead from './SectionHead.svelte';

  const links = $derived([
    {
      icon: BookOpen,
      title: locale.text.resources.install,
      detail: locale.text.docs.items.installation.summary,
      href: locale.path('/docs/installation'),
    },
    {
      icon: Braces,
      title: locale.text.resources.api,
      detail: locale.text.docs.items.api.summary,
      href: locale.path('/docs/api'),
    },
    {
      icon: ShieldCheck,
      title: locale.text.resources.upgrade,
      detail: locale.text.docs.items.upgrade.summary,
      href: locale.path('/docs/upgrade'),
    },
    {
      icon: null,
      title: locale.text.resources.source,
      detail: locale.text.resources.sourceDetail,
      href: repository,
    },
  ]);
</script>

<section class="section wrap resources" id="documentation" aria-labelledby="docs-title">
  <SectionHead
    id="docs-title"
    eyebrow={locale.text.resources.eyebrow}
    title={locale.text.resources.title}
  >
    <p>
      {locale.text.resources.licenseLead} <a href={license}>AGPL-3.0-only</a>{locale.text.resources
        .licenseTail}
    </p>
  </SectionHead>
  <div class="doc-list">
    {#each links as { icon: Icon, title, detail, href } (href)}
      <a {href}>
        <span class="doc-icon">
          {#if Icon}<Icon size={17} strokeWidth={1.75} aria-hidden="true" />
          {:else}
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
              />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          {/if}
        </span>
        <span><strong>{title}</strong><small>{detail}</small></span>
        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
      </a>
    {/each}
  </div>
</section>
