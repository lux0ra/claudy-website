<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { releaseUrl, type Release } from '#lib/release';
  import { repository } from '#lib/site';
  let { release }: { release: Release } = $props();
</script>

<section class="wrap hero" aria-labelledby="hero-title">
  <a class="release-announcement" href={releaseUrl(release.tag)}>
    <span class="release-status">{locale.text.hero.stable}</span>
    <span class="release-version">Claudy {release.tag}</span>
    <span class="release-notes">{locale.text.hero.notes} <span aria-hidden="true">›</span></span>
  </a>
  <div class="hero-cloud" aria-hidden="true">
    <svg viewBox="0 0 260 195" fill="none">
      <path class="cloud-ring" d="M20 97.5h220" />
      <path class="cloud-ring trail" d="M20 97.5h220" pathLength="100" />
      <circle class="cloud-node" cx="20" cy="97.5" r="3.5" />
      <circle class="cloud-node" cx="240" cy="97.5" r="3.5" />
      <g transform="translate(48 30) scale(.73)">
        <path
          d="M66 151h96a39 39 0 0 0 8-77 60 60 0 0 0-115-17 48 48 0 0 0 11 94Z"
          fill="currentColor"
        />
        <circle cx="65" cy="111" r="10" fill="var(--bg)" />
      </g>
    </svg>
  </div>
  <div class="hero-wordmark">
    <h1 id="hero-title">{locale.text.hero.title}</h1>
    <p class="hero-summary">{locale.text.hero.summary}</p>
    <div class="cta-row">
      <a href="#download" class="button primary">{locale.text.hero.download}</a>
      <a href={repository} class="hero-github">{locale.text.hero.github}</a>
    </div>
  </div>
</section>
