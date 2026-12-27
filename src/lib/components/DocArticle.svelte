<script lang="ts">
  import snapshot from '../../../content/release.json';
  import { useLocale } from '#lib/i18n/index';
  import {
    buildBreadcrumbSchema,
    buildTechArticleSchema,
    buildWebSiteSchema,
    siteOrigin,
  } from '#lib/seo';
  import { ExternalLink } from '@lucide/svelte';
  import DocNav from './DocNav.svelte';
  import Seo from './Seo.svelte';

  let {
    current,
    path,
    description,
    document,
  }: {
    current: string;
    path: string;
    description: string;
    document: {
      html: string;
      title: string;
      headings: { id: string; label: string }[];
      sourceUrl: string;
      version: string;
    };
  } = $props();
  const locale = useLocale();
  const changelog = $derived(current === 'changelog');
  const title = $derived(changelog ? locale.text.docs.changelog : document.title);
  const fullUrl = $derived(siteOrigin + locale.path(path));
  const breadcrumbs = $derived(
    changelog
      ? [
          { name: 'Claudy', url: siteOrigin + locale.path('/') },
          { name: title, url: fullUrl },
        ]
      : [
          { name: 'Claudy', url: siteOrigin + locale.path('/') },
          { name: locale.text.nav.docs, url: siteOrigin + locale.path('/docs') },
          { name: title, url: fullUrl },
        ],
  );
  const structuredData = $derived([
    buildWebSiteSchema(locale.language),
    buildBreadcrumbSchema(breadcrumbs),
    buildTechArticleSchema({
      title,
      description,
      url: fullUrl,
      language: locale.language,
      dateModified: snapshot.publishedAt,
      version: document.version,
    }),
  ]);
</script>

<Seo title={`${title} — Claudy`} {description} {path} type="article" {structuredData} />
<div class="wrap docs-layout">
  <DocNav {current} />
  <div class="docs-reading">
    <article class="docs-prose">
      <!-- Markdown is rendered with raw HTML disabled on the server. -->
      {#if changelog}
        <h1 id="changelog">{title}</h1>
        <p>{locale.text.docs.changelogIntro}</p>
        <div lang="en">{@html document.html}</div>
      {:else}
        {@html document.html}
      {/if}
      <a class="text-link doc-source" href={document.sourceUrl}>
        {locale.text.docs.source} · {document.version}
        <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </article>
    {#if document.headings.length > 1}
      <nav class="docs-toc" aria-label={locale.text.docs.onPage}>
        <b>{locale.text.docs.onPage}</b>
        {#each document.headings as { id, label } (id)}
          <a href={`#${id}`} lang={changelog ? 'en' : undefined}>{label}</a>
        {/each}
      </nav>
    {/if}
  </div>
</div>
