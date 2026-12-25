<p align="center">
  <img src="docs/assets/logo.svg" alt="Claudy Website" width="56" height="56" />
</p>

<h1 align="center">Claudy Website</h1>

<p align="center">
  <strong>The official home of Claudy on the web.</strong>
</p>

<p align="center">
  Explore Claudy, download the latest stable build for Linux, and read the documentation.
</p>

<p align="center">
  <strong>English</strong> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <a href="https://github.com/lux0ra/claudy"><strong>Claudy</strong></a> ·
  <a href="https://claudy.luxora.lol"><strong>claudy.luxora.lol</strong></a> ·
  <a href="#license"><strong>License</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Svelte-5-18181b?style=flat-square" alt="Svelte 5" />
  <img src="https://img.shields.io/badge/Runtime-Bun-18181b?style=flat-square" alt="Bun" />
  <img src="https://img.shields.io/badge/Deploy-Cloudflare%20Workers-18181b?style=flat-square" alt="Cloudflare Workers" />
</p>

<table align="center">
  <tr>
    <th align="center">Prerendered pages</th>
    <th align="center">Stable release downloads</th>
    <th align="center">Upstream documentation</th>
  </tr>
  <tr>
    <td align="center">SvelteKit + Svelte 5</td>
    <td align="center">Cached GitHub release data</td>
    <td align="center">Guides and changelog from Claudy</td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/home-dark.png" />
    <img src="docs/assets/home-light.png" alt="Claudy Website homepage" width="100%" />
  </picture>
</p>

## What the Website Includes

- **Downloads and Quick Start** — Linux AMD64 and ARM64 binaries, release artifacts, and copyable installation commands.
- **Documentation** — Installation, Configuration, API, Upgrade, Oracle Object Storage, and the changelog.
- **Light, Dark, and System themes** — the selected mode applies before the first paint.

<details>
<summary>Documentation preview</summary>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/docs-dark.png" />
    <img src="docs/assets/docs-light.png" alt="Claudy Installation Guide" width="100%" />
  </picture>
</p>

</details>

## Architecture

SvelteKit prerenders the homepage, docs, and changelog from a snapshot of the latest stable Claudy release. The snapshot lives in `content/` and keeps builds independent of GitHub availability.

On the homepage, `/api/release` refreshes the stable release from GitHub with a 30-minute cache. If GitHub becomes unavailable, the Worker can serve the last successful response for up to seven days before falling back to the bundled snapshot.

<a id="license"></a>
## License

The source code, design, copy, and assets of this website are **All rights reserved** (`© 2026 luxora`). See [LICENSE](LICENSE) for details.

Exceptions:

- The [Claudy application](https://github.com/lux0ra/claudy) and upstream materials in `content/upstream/` are licensed under [AGPL-3.0-only](content/upstream/LICENSE) (see [NOTICE](content/upstream/NOTICE)).
- The bundled Geist Sans font (`static/media/geist.woff2`) is licensed under the [SIL Open Font License 1.1](static/media/geist-OFL.txt).
- Third-party packages in `package.json` remain under their respective licenses.
