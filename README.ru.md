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
  <a href="https://claudy.luxora.lol"><strong>claudy.luxora.lol</strong></a> ·
  <a href="#лицензия"><strong>Лицензия</strong></a>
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

## Архитектура

SvelteKit пререндерит главную, документацию и историю изменений. Снимок последнего стабильного релиза Claudy хранится в `content/` и позволяет собирать сайт при недоступности GitHub.

На главной `/api/release` обновляет данные стабильного релиза из GitHub с кешем на 30 минут. При сбое Worker отдаёт последний успешный ответ до семи дней, затем использует снимок из сборки.

<a id="лицензия"></a>
## Лицензия

Исходный код, дизайн, тексты и ресурсы этого сайта распространяются на условиях **All rights reserved** (`© 2026 luxora`). Подробности — в файле [LICENSE](LICENSE).

Исключения:

- [Приложение Claudy](https://github.com/lux0ra/claudy) и материалы в `content/upstream/` распространяются под лицензией [AGPL-3.0-only](content/upstream/LICENSE) (см. [NOTICE](content/upstream/NOTICE)).
- Встроенный шрифт Geist Sans (`static/media/geist.woff2`) распространяется под лицензией [SIL Open Font License 1.1](static/media/geist-OFL.txt).
- Сторонние пакеты из `package.json` остаются под своими лицензиями.
