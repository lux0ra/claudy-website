<script lang="ts">
  import { Download, Package } from '@lucide/svelte';
  import { architectures, assetUrl, releaseUrl, type ReleaseResult } from '#lib/release';
  import { stableReleases } from '#lib/site';
  import QuickStart from './QuickStart.svelte';
  import SectionHead from './SectionHead.svelte';

  let { result }: { result: ReleaseResult } = $props();
  const release = $derived(result.release);
  const links = [
    { name: 'install.sh', text: 'Installer' },
    { name: 'checksums.txt', text: 'SHA-256 checksums' },
    { name: 'checksums.txt.sig', text: 'Signature' },
  ] as const;
  const binaries = $derived(
    architectures.flatMap((architecture) => {
      const name = `claudy-linux-${architecture.id}` as const;
      const bytes = release.assets[name];
      return bytes ? [{ ...architecture, name, bytes }] : [];
    }),
  );
  const size = (bytes: number) => `${(bytes / 1024 ** 2).toFixed(1)} MiB`;
</script>

<section class="section wrap downloads" id="download" aria-labelledby="downloads-title">
  <div class="download-grid">
    <div class="download-info">
      <SectionHead id="downloads-title" eyebrow="Download" title="Run Claudy.">
        <p>
          Get the signed stable release for your Linux server, then finish setup in your browser.
        </p>
      </SectionHead>
      <div class="release-block">
        <h3 class="subheading">Linux binaries <span class="release-chip">{release.tag}</span></h3>
        <div class="asset-list">
          {#each binaries as { id, label, description, name, bytes } (id)}
            <a class="asset" href={assetUrl(release.tag, name)}>
              <span class="sr-only">Download</span>
              <div class="asset-icon">
                <Package size={19} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div><strong>Linux {label}</strong><small>{description}</small></div>
              <span class="asset-size">{size(bytes)}</span>
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          {:else}
            <p class="install-note">Binaries are unavailable for this release.</p>
          {/each}
        </div>
        <div class="artifact-links">
          {#each links as { name, text } (name)}
            {#if release.assets[name]}<a href={assetUrl(release.tag, name)}>{text}</a>{/if}
          {/each}
        </div>
        <p class="release-source">
          {#if result.source === 'snapshot'}Bundled release snapshot.
          {:else if result.source === 'cached'}Last known stable release.
          {:else}Official GitHub release.{/if}
          <a href={stableReleases}>Check latest</a> ·
          <a href={releaseUrl(release.tag)}>Release notes</a>
        </p>
      </div>
      <p class="install-note">
        Use a clean directory. Review the installer and <a
          href="/docs/installation#1-download--verify-the-prebuilt-binary"
        >
          verify the release
        </a> before running it with sudo. After installation, follow the guide for the setup token and
        HTTPS reverse proxy.
      </p>
    </div>
    <QuickStart {release} />
  </div>
</section>
