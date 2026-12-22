<script lang="ts">
  import { Check, Copy, Terminal } from '@lucide/svelte';
  import { architectures, assetBase, type Architecture, type Release } from '#lib/release';

  let { release }: { release: Release } = $props();
  let architecture = $state<Architecture>('amd64');
  let feedback = $state('');
  let code = $state<HTMLElement>();
  let reset: ReturnType<typeof setTimeout> | undefined;
  const arch = $derived(
    release.assets[`claudy-linux-${architecture}`]
      ? architecture
      : (architectures.find(({ id }) => release.assets[`claudy-linux-${id}`])?.id ?? architecture),
  );
  const ready = $derived(
    release.assets[`claudy-linux-${arch}`] &&
      release.assets['install.sh'] &&
      release.assets['checksums.txt'] &&
      release.assets['checksums.txt.sig'],
  );
  const commands = $derived(`(
  set -eu
  ARCH=${arch}
  BASE="${assetBase(release.tag)}"
  for file in "claudy-linux-\${ARCH}" install.sh checksums.txt checksums.txt.sig; do
    curl -fLO "\${BASE}/\${file}"
  done
  sha256sum -c checksums.txt --ignore-missing
  sudo bash install.sh "./claudy-linux-\${ARCH}"
)`);

  $effect(() => () => clearTimeout(reset));

  async function copy() {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(commands);
      feedback = 'Commands copied.';
    } catch {
      const selection = window.getSelection();
      if (selection && code) {
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      feedback = 'Copy the selected commands using your keyboard or browser menu.';
    }
    reset = setTimeout(() => {
      feedback = '';
    }, 2500);
  }
</script>

<section class="quickstart" aria-labelledby="quickstart-title">
  <div class="code-head">
    <h3 class="terminal-title" id="quickstart-title">
      <Terminal size={16} strokeWidth={1.75} aria-hidden="true" />Quick start
    </h3>
    {#if ready}
      <button type="button" class="copy-btn" onclick={copy}>
        {#if feedback === 'Commands copied.'}
          <Check size={14} strokeWidth={1.75} aria-hidden="true" /> Copied
        {:else}
          <Copy size={14} strokeWidth={1.75} aria-hidden="true" /> Copy commands
        {/if}
      </button>
    {/if}
  </div>
  {#if ready}
    <div class="code-body">
      <pre aria-label="Shell installation commands"><code bind:this={code}>{commands}</code></pre>
    </div>
    <div class="code-foot">
      <div class="arch-switch" role="group" aria-label="Installation architecture">
        {#each architectures as { id, label } (id)}
          {#if release.assets[`claudy-linux-${id}`]}
            <button
              type="button"
              aria-pressed={arch === id}
              onclick={() => {
                architecture = id;
                feedback = '';
              }}
            >
              {label}
            </button>
          {/if}
        {/each}
      </div>
      <span>Linux · bash · systemd</span>
    </div>
  {:else}
    <p class="install-note">
      The installer bundle is unavailable for this release. See the <a href="/docs/installation">
        installation guide
      </a>.
    </p>
  {/if}
  <span class="sr-only" aria-live="polite">{feedback}</span>
</section>
