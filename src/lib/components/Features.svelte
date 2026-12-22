<script lang="ts">
  import { Archive, ChartNoAxesColumn, Folders, Image, KeyRound, Share2 } from '@lucide/svelte';
  import SectionHead from './SectionHead.svelte';

  const features = [
    {
      icon: Folders,
      title: 'Files & folders',
      detail:
        'Drag in a file, paste a screenshot, or resume a large upload. Organize with nested folders, tags, favorites and Trash.',
    },
    {
      icon: Image,
      title: 'Media & Markdown',
      detail:
        'Seek through video, preview images, or write a Markdown note with tables, highlighted code and diagrams.',
    },
    {
      icon: Share2,
      title: 'Links & privacy',
      detail:
        'Keep items private, publish a short link, or make a guest link with a password, expiry or one-time access.',
    },
    {
      icon: KeyRound,
      title: 'Accounts & API tokens',
      detail:
        'Start solo or invite a team. Set individual quotas, share folders with view or edit access, and issue personal tokens.',
    },
    {
      icon: ChartNoAxesColumn,
      title: 'Analytics',
      detail:
        'Inspect server health and storage, review per-user usage, or open a personal view of your own library.',
    },
    {
      icon: Archive,
      title: 'Backups & updates',
      detail:
        'Schedule verified SQLite snapshots and opt into signed software updates. Back up your media separately.',
    },
  ];
</script>

<section class="section wrap" id="features" aria-labelledby="features-title">
  <SectionHead id="features-title" eyebrow="Features" title="Inside the workspace.">
    <p>The tools to organize your own files and choose what other people can see.</p>
  </SectionHead>
  <div class="feature-list">
    {#each features as { icon: Icon, title, detail } (title)}
      <article class="feature">
        <div class="feature-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></div>
        <div>
          <h3>{title}</h3>
          <p>{detail}</p>
        </div>
      </article>
    {/each}
  </div>
  <div class="product-shots">
    <img
      class="product-shot"
      src="/media/library.webp"
      alt="Claudy file library"
      width="1280"
      height="685"
      loading="lazy"
      decoding="async"
    />
    <img
      class="product-shot"
      src="/media/markdown.webp"
      alt="Claudy Markdown viewer"
      width="1280"
      height="887"
      loading="lazy"
      decoding="async"
    />
  </div>
</section>
