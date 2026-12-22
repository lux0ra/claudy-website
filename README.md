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
  <a href="#quick-start"><strong>Quick Start</strong></a> ·
  <a href="#cloudflare-workers"><strong>Deployment</strong></a>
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

<a id="quick-start"></a>
## ⚡ Quick Start

Install Bun and Node.js 22.17 or later.

```sh
git clone https://github.com/lux0ra/claudy-website.git
cd claudy-website
bun install --frozen-lockfile
bun run dev --host 127.0.0.1 --port 4173
```

Open [localhost:4173](http://127.0.0.1:4173/).

| Command | Purpose |
| --- | --- |
| `bun run check` | Run TypeScript and Svelte checks |
| `bun run build` | Build the site and Worker |
| `bun run preview --host 127.0.0.1 --port 4174` | Run the production build in local `workerd` |
| `bun run sync:upstream` | Refresh the bundled release metadata, documentation, and changelog |
| `bun run deploy:built --dry-run` | Validate the built Worker package |

## Architecture

SvelteKit prerenders the homepage, docs, and changelog from a snapshot of the latest stable Claudy release. The snapshot lives in `content/` and keeps builds independent of GitHub availability. The Installation page uses `OBJECT_PROVIDER`, the setting name implemented by Claudy.

On the homepage, `/api/release` refreshes the stable release from GitHub with a 30-minute cache. If GitHub becomes unavailable, the Worker can serve the last successful response for up to seven days before falling back to the bundled snapshot.

<a id="cloudflare-workers"></a>
## ☁️ Cloudflare Workers

For local deployment, set `PUBLIC_SITE_URL` in `.env` to the public Worker URL or custom domain. The build uses it for canonical URLs, Open Graph, and the prerendered sitemap and robots.txt.

```sh
bunx wrangler login
bun run deploy
```

For GitHub Actions, set the following values in the repository settings.

| Name | Type | Value |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | Variable | Public Worker URL or custom domain |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Target Cloudflare account ID |
| `CLOUDFLARE_API_TOKEN` | Secret | Token scoped to editing Workers in the target account |
| `ENABLE_WORKERS_DEPLOY` | Variable | Set to `true` to enable deployment from `main` |

The [Website workflow](.github/workflows/website.yml) checks pull requests and builds on `main`. Its daily run refreshes the upstream snapshot before building. The Worker can use an optional `GITHUB_TOKEN` secret for its GitHub API requests. [Cloudflare setup guide](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)

## Claudy by luxora

The [Claudy application](https://github.com/lux0ra/claudy) is licensed under [AGPL-3.0-only](content/upstream/LICENSE). Its upstream [NOTICE](content/upstream/NOTICE) is included in this repository.
