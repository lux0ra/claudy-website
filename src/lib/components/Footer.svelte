<script lang="ts">
  import { useLocale } from '#lib/i18n/index';
  const locale = useLocale();
  import { license, repository } from '#lib/site';
  const columns = $derived([
    {
      title: locale.text.footer.project,
      links: [
        ['GitHub', repository],
        [locale.text.footer.releases, `${repository}/releases`],
        [locale.text.docs.changelog, locale.path('/changelog')],
      ],
    },
    {
      title: locale.text.footer.docs,
      links: [
        [locale.text.footer.install, locale.path('/docs/installation')],
        [locale.text.docs.items.api.title, locale.path('/docs/api')],
        [locale.text.docs.items.upgrade.title, locale.path('/docs/upgrade')],
      ],
    },
    {
      title: locale.text.footer.community,
      links: [
        [locale.text.footer.contributing, `${repository}/blob/main/CONTRIBUTING.md`],
        [locale.text.footer.security, `${repository}/blob/main/SECURITY.md`],
        [locale.text.footer.issues, `${repository}/issues`],
      ],
    },
  ]);
</script>

<footer class="site-footer">
  <div class="footer-columns">
    <div>
      <b>Claudy by <a href="https://luxora.lol/">luxora</a></b>
      <span class="footer-description">{locale.text.footer.summary}</span>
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
  .footer-columns b a {
    display: inline;
    padding: 0;
    opacity: 1;
  }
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
