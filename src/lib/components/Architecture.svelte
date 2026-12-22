<script lang="ts">
  import { Cpu, Database, ExternalLink, HardDrive, Package } from '@lucide/svelte';
  import { repository } from '#lib/site';
  import SectionHead from './SectionHead.svelte';

  const rows = [
    {
      icon: Package,
      name: 'Runtime',
      title: 'Go + Svelte 5',
      detail: 'A static executable for Linux AMD64 or ARM64. No Go or Node.js runtime to install.',
    },
    {
      icon: Database,
      name: 'Database',
      title: 'SQLite · WAL',
      detail: 'File metadata, shares and settings live in an embedded SQLite database.',
    },
    {
      icon: HardDrive,
      name: 'Storage',
      title: 'Local / object / hybrid',
      detail: 'Keep media on disk, use Oracle or S3-compatible object storage, or combine both.',
    },
    {
      icon: Cpu,
      name: 'Footprint',
      title: '8–9 MiB idle cgroup memory',
      detail: 'Reported on a Linux ARM64 systemd deployment before first sign-in.',
    },
  ];
</script>

<section class="section wrap architecture" aria-labelledby="architecture-title">
  <SectionHead
    id="architecture-title"
    eyebrow="Architecture & performance"
    title="One Linux binary."
  >
    <p>
      Go serves an embedded Svelte 5 interface. SQLite keeps the catalog on disk. No Docker or
      external database is required.
    </p>
    <a class="text-link" href={`${repository}#architecture`}>
      Read the architecture notes <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
    </a>
  </SectionHead>
  <div class="architecture-table">
    {#each rows as { icon: Icon, name, title, detail } (name)}
      <div class="architecture-row">
        <span class="ar-name"><Icon size={15} strokeWidth={1.75} aria-hidden="true" />{name}</span>
        <div>
          <h3>{title}</h3>
          <p>
            {detail}
            {#if name === 'Footprint'}
              The measurement covers systemd cgroup memory. <a
                class="text-link footprint-source"
                href={`${repository}#performance--footprint`}
              >
                Measurement source
              </a>
            {/if}
          </p>
        </div>
      </div>
    {/each}
  </div>
</section>
