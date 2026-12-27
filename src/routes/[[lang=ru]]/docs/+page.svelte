<script lang="ts">
  import { ArrowRight } from '@lucide/svelte';
  import { useLocale } from '#lib/i18n/index';
  import { buildBreadcrumbSchema, buildWebSiteSchema, siteOrigin } from '#lib/seo';
  import { docs } from '#lib/site';
  import DocNav from '#lib/components/DocNav.svelte';
  import Seo from '#lib/components/Seo.svelte';
  const locale = useLocale();
  const structuredData = $derived([
    buildWebSiteSchema(locale.language),
    buildBreadcrumbSchema([
      { name: 'Claudy', url: siteOrigin + locale.path('/') },
      { name: locale.text.nav.docs, url: siteOrigin + locale.path('/docs') },
    ]),
  ]);
</script>

<Seo
  title={`${locale.text.nav.docs} — Claudy`}
  description={locale.text.docs.seoDescription}
  path="/docs"
  {structuredData}
/>
<div class="wrap docs-layout">
  <DocNav current="index" />
  <article class="docs-prose">
    <h1>{locale.text.nav.docs}</h1>
    <p>{locale.text.docs.summary}</p>
    <div class="doc-list">
      {#each docs as { slug } (slug)}
        <a href={locale.path(`/docs/${slug}`)}>
          <span>
            <strong>{locale.text.docs.items[slug].title}</strong><small>
              {locale.text.docs.items[slug].summary}
            </small>
          </span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      {/each}
    </div>
  </article>
</div>
