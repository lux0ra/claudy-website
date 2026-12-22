<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { Archive, ChartNoAxesColumn, Folders, Image, KeyRound, Share2 } from '@lucide/svelte';
  import SectionHead from './SectionHead.svelte';

  const features = [
    { icon: Folders, id: 'files' },
    { icon: Image, id: 'media' },
    { icon: Share2, id: 'sharing' },
    { icon: KeyRound, id: 'accounts' },
    { icon: ChartNoAxesColumn, id: 'analytics' },
    { icon: Archive, id: 'backups' },
  ] as const;
</script>

<section class="section wrap" id="features" aria-labelledby="features-title">
  <SectionHead
    id="features-title"
    eyebrow={locale.text.nav.features}
    title={locale.text.features.title}
  >
    <p>{locale.text.features.summary}</p>
  </SectionHead>
  <div class="feature-list">
    {#each features as { icon: Icon, id } (id)}
      <article class="feature">
        <div class="feature-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></div>
        <div>
          <h3>{locale.text.features.items[id].title}</h3>
          <p>{locale.text.features.items[id].detail}</p>
        </div>
      </article>
    {/each}
  </div>
  <div class="product-shots">
    <img
      class="product-shot"
      src="/media/library.webp"
      alt={locale.text.features.libraryAlt}
      width="1280"
      height="685"
      loading="lazy"
      decoding="async"
    />
    <img
      class="product-shot"
      src="/media/markdown.webp"
      alt={locale.text.features.markdownAlt}
      width="1280"
      height="887"
      loading="lazy"
      decoding="async"
    />
  </div>
</section>
