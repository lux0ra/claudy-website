<script lang="ts">
  import { license, repository } from '#lib/site';
  const columns = [
    {
      title: 'Project',
      links: [
        ['GitHub', repository],
        ['Releases', `${repository}/releases`],
        ['Changelog', '/changelog'],
      ],
    },
    {
      title: 'Docs',
      links: [
        ['Install', '/docs/installation'],
        ['API', '/docs/api'],
        ['Upgrade', '/docs/upgrade'],
      ],
    },
    {
      title: 'Community',
      links: [
        ['Contributing', `${repository}/blob/main/CONTRIBUTING.md`],
        ['Security', `${repository}/blob/main/SECURITY.md`],
        ['Issues', `${repository}/issues`],
      ],
    },
  ];
</script>

<footer class="site-footer">
  <div class="footer-columns">
    <div>
      <b>Claudy by luxora</b>
      <span class="footer-description">Self-hosted file sharing.</span>
      <a class="footer-license" href={license}>AGPL-3.0-only</a>
    </div>
    {#each columns as { title, links } (title)}
      <nav aria-label={title}>
        <b>{title}</b>
        {#each links as [label, href] (href)}
          <a {href}>{label}</a>
        {/each}
      </nav>
    {/each}
  </div>
  <svg class="footer-wordmark" viewBox="0 0 1000 375" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="footer-ink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="currentColor" stop-opacity=".15" />
        <stop offset="1" stop-color="currentColor" stop-opacity="0" />
      </linearGradient>
    </defs>
    <text
      x="500"
      y="290"
      text-anchor="middle"
      font-size="380"
      textLength="1040"
      lengthAdjust="spacingAndGlyphs"
      fill="url(#footer-ink)"
    >
      Claudy
    </text>
  </svg>
</footer>

<style>
  .footer-description,
  .footer-columns a.footer-license {
    opacity: 0.6;
  }
  .footer-columns a.footer-license {
    padding: 0;
  }
  .footer-columns a.footer-license:hover {
    opacity: 1;
  }
</style>
