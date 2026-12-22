<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { Download, Package } from '@lucide/svelte';
  import { architectures, assetUrl, releaseUrl, type ReleaseResult } from '#lib/release';
  import { stableReleases } from '#lib/site';
  import QuickStart from './QuickStart.svelte';
  import SectionHead from './SectionHead.svelte';

  let { result }: { result: ReleaseResult } = $props();
  const release = $derived(result.release);
  const links = [
    { name: 'install.sh', key: 'installer' },
    { name: 'checksums.txt', key: 'checksums' },
    { name: 'checksums.txt.sig', key: 'signature' },
  ] as const;
  const binaries = $derived(
    architectures.flatMap((architecture) => {
      const name = `claudy-linux-${architecture.id}` as const;
      const bytes = release.assets[name];
      return bytes ? [{ ...architecture, name, bytes }] : [];
    }),
  );
  const number = $derived(
    new Intl.NumberFormat(locale.language, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
  );
  const size = (bytes: number) =>
    `${number.format(bytes / 1024 ** 2)} ${locale.text.downloads.mib}`;
</script>

<section class="section wrap downloads" id="download" aria-labelledby="downloads-title">
  <div class="download-grid">
    <div class="download-info">
      <SectionHead
        id="downloads-title"
        eyebrow={locale.text.nav.download}
        title={locale.text.downloads.title}
      >
        <p>{locale.text.downloads.summary}</p>
      </SectionHead>
      <div class="release-block">
        <h3 class="subheading">
          {locale.text.downloads.binaries} <span class="release-chip">{release.tag}</span>
        </h3>
        <div class="asset-list">
          {#each binaries as { id, label, name, bytes } (id)}
            <a class="asset" href={assetUrl(release.tag, name)}>
              <span class="sr-only">{locale.text.nav.download}</span>
              <div class="asset-icon">
                <Package size={19} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div><strong>Linux {label}</strong><small>{locale.text.downloads[id]}</small></div>
              <span class="asset-size">{size(bytes)}</span>
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          {:else}
            <p class="install-note">{locale.text.downloads.unavailable}</p>
          {/each}
        </div>
        <div class="artifact-links">
          {#each links as { name, key } (name)}
            {#if release.assets[name]}<a href={assetUrl(release.tag, name)}>
                {locale.text.downloads[key]}
              </a>{/if}
          {/each}
        </div>
        <p class="release-source">
          {locale.text.downloads.sources[result.source]}
          <a href={stableReleases}>{locale.text.downloads.latest}</a> ·
          <a href={releaseUrl(release.tag)}>{locale.text.downloads.notes}</a>
        </p>
      </div>
      <p class="install-note">
        {locale.text.downloads.installLead}
        <a href={locale.path('/docs/installation#1-download--verify-the-prebuilt-binary')}>
          {locale.text.downloads.verify}
        </a>
        {locale.text.downloads.installTail}
      </p>
    </div>
    <QuickStart {release} />
  </div>
</section>
