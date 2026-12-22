<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { Cpu, Database, ExternalLink, HardDrive, Package } from '@lucide/svelte';
  import { repository } from '#lib/site';
  import SectionHead from './SectionHead.svelte';

  const rows = [
    { icon: Package, id: 'runtime' },
    { icon: Database, id: 'database' },
    { icon: HardDrive, id: 'storage' },
    { icon: Cpu, id: 'footprint' },
  ] as const;
</script>

<section class="section wrap architecture" aria-labelledby="architecture-title">
  <SectionHead
    id="architecture-title"
    eyebrow={locale.text.architecture.eyebrow}
    title={locale.text.architecture.title}
  >
    <p>{locale.text.architecture.summary}</p>
    <a class="text-link" href={`${repository}#architecture`}>
      {locale.text.architecture.notes}
      <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
    </a>
  </SectionHead>
  <div class="architecture-table">
    {#each rows as { icon: Icon, id } (id)}
      <div class="architecture-row">
        <span class="ar-name">
          <Icon size={15} strokeWidth={1.75} aria-hidden="true" />{locale.text.architecture.rows[id]
            .name}
        </span>
        <div>
          <h3>{locale.text.architecture.rows[id].title}</h3>
          <p>
            {locale.text.architecture.rows[id].detail}
            {#if id === 'footprint'}
              {locale.text.architecture.measurement}
              <a class="text-link footprint-source" href={`${repository}#performance--footprint`}>
                {locale.text.architecture.source}
              </a>
            {/if}
          </p>
        </div>
      </div>
    {/each}
  </div>
</section>
