<p align="center">
  <img src="docs/assets/logo.svg" alt="Сайт Claudy" width="56" height="56" />
</p>

<h1 align="center">Claudy Website</h1>

<p align="center">
  <strong>Официальный сайт Claudy.</strong>
</p>

<p align="center">
  Узнайте, что умеет Claudy, скачайте стабильную сборку для Linux и откройте документацию.
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Русский</strong>
</p>

<p align="center">
  <a href="https://github.com/lux0ra/claudy"><strong>Claudy</strong></a> ·
  <a href="#быстрый-старт"><strong>Быстрый старт</strong></a> ·
  <a href="#cloudflare-workers"><strong>Публикация</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Svelte-5-18181b?style=flat-square" alt="Svelte 5" />
  <img src="https://img.shields.io/badge/Runtime-Bun-18181b?style=flat-square" alt="Bun" />
  <img src="https://img.shields.io/badge/Deploy-Cloudflare%20Workers-18181b?style=flat-square" alt="Cloudflare Workers" />
</p>

<table align="center">
  <tr>
    <th align="center">Статические страницы</th>
    <th align="center">Стабильные релизы</th>
    <th align="center">Документация Claudy</th>
  </tr>
  <tr>
    <td align="center">SvelteKit + Svelte 5</td>
    <td align="center">Данные GitHub с кешированием</td>
    <td align="center">Руководства и история изменений из репозитория</td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/home-dark.png" />
    <img src="docs/assets/home-light.png" alt="Главная страница сайта Claudy" width="100%" />
  </picture>
</p>

## Что есть на сайте

- **Загрузки и быстрый старт** — бинарники Linux AMD64 и ARM64, файлы релиза и команды установки, которые можно скопировать.
- **Документация** — установка, настройка, API, обновление, Oracle Object Storage и история изменений.
- **Светлая, тёмная и системная темы** — выбранный режим применяется до первой отрисовки страницы.

<details>
<summary>Скриншот документации</summary>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/docs-dark.png" />
    <img src="docs/assets/docs-light.png" alt="Руководство по установке Claudy" width="100%" />
  </picture>
</p>

</details>

<a id="быстрый-старт"></a>
## ⚡ Быстрый старт

Установите Bun и Node.js 22.17 или новее.

```sh
git clone https://github.com/lux0ra/claudy-website.git
cd claudy-website
bun install --frozen-lockfile
bun run dev --host 127.0.0.1 --port 4173
```

Откройте [localhost:4173](http://127.0.0.1:4173/).

| Команда | Назначение |
| --- | --- |
| `bun run check` | Проверить TypeScript и Svelte |
| `bun run build` | Собрать сайт и Worker |
| `bun run preview --host 127.0.0.1 --port 4174` | Запустить production-сборку в локальном `workerd` |
| `bun run sync:upstream` | Обновить снимок релиза, документацию и историю изменений |
| `bun run deploy:built --dry-run` | Проверить готовый пакет Worker |

## Архитектура

SvelteKit пререндерит главную, документацию и историю изменений. Снимок последнего стабильного релиза Claudy хранится в `content/` и позволяет собирать сайт при недоступности GitHub. Руководство по установке использует `OBJECT_PROVIDER` — это имя настройки в приложении Claudy.

На главной `/api/release` обновляет данные стабильного релиза из GitHub с кешем на 30 минут. При сбое Worker отдаёт последний успешный ответ до семи дней, затем использует снимок из сборки.

<a id="cloudflare-workers"></a>
## ☁️ Cloudflare Workers

Для публикации вручную задайте в `.env` переменную `PUBLIC_SITE_URL` с публичным адресом Worker или своим доменом. При сборке адрес используется для canonical, Open Graph, sitemap и robots.txt.

```sh
bunx wrangler login
bun run deploy
```

Для публикации через GitHub Actions добавьте следующие значения в настройки репозитория.

| Имя | Тип | Значение |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | Переменная | Публичный адрес Worker или свой домен |
| `CLOUDFLARE_ACCOUNT_ID` | Переменная | ID аккаунта Cloudflare |
| `CLOUDFLARE_API_TOKEN` | Секрет | Токен с правом редактировать Workers в нужном аккаунте |
| `ENABLE_WORKERS_DEPLOY` | Переменная | Значение `true` включает публикацию из `main` |

[Workflow сайта](.github/workflows/website.yml) проверяет PR и собирает сайт на `main`. Ежедневный запуск обновляет снимок Claudy перед сборкой. Если Worker нужно авторизовать в GitHub API, добавьте его секрет `GITHUB_TOKEN` в Cloudflare. [Руководство Cloudflare](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/)

## Claudy by luxora

[Приложение Claudy](https://github.com/lux0ra/claudy) распространяется под лицензией [AGPL-3.0-only](content/upstream/LICENSE). Оригинальный файл [NOTICE](content/upstream/NOTICE) входит в этот репозиторий.
