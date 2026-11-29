<div align="center">

# whoami

**The personal portfolio of [Caio Henrique](https://caiohenrique.vercel.app), software engineer at [Celcoin](https://www.celcoin.com.br/).**

Bilingual (English and Portuguese), calm to read, aligned to a single grid, with a few terminal touches.

[![build](https://github.com/caiohenrqq/whoami/actions/workflows/build.yml/badge.svg)](https://github.com/caiohenrqq/whoami/actions/workflows/build.yml)
[![release](https://img.shields.io/github/v/release/caiohenrqq/whoami?sort=semver)](https://github.com/caiohenrqq/whoami/releases)
[![site](https://img.shields.io/website?url=https%3A%2F%2Fcaiohenrique.vercel.app&label=site)](https://caiohenrique.vercel.app)
[![astro](https://img.shields.io/badge/astro-5-ff5d01)](https://astro.build/)
[![license](https://img.shields.io/badge/license-MIT-blue)](#license)

**[caiohenrique.vercel.app](https://caiohenrique.vercel.app)** · [Português](https://caiohenrique.vercel.app/pt-BR) · [CV (EN)](https://caiohenrique.vercel.app/cv/Caio_Henrique_Software_Engineer.pdf) · [CV (PT-BR)](https://caiohenrique.vercel.app/cv/Caio_Henrique_Engenheiro_de_Software.pdf)

<img src=".github/assets/preview.webp" alt="A short tour of the portfolio: the typed greeting, smooth scrolling through experience, stack and projects, then switching to Portuguese" width="900">

</div>

```console
$ whoami
caio henrique · software engineer @ celcoin

$ ls ~/whoami
about/  impact/  experience/  stack/  projects/  journey/  contact/
```

## Why

A portfolio should be quick to read and pleasant to look at. This one keeps a quiet dark palette, one accent colour and a single layout grid, and borrows a few habits from the terminal (`{ /section }` headings, `// comments` for metadata, a block caret) without dressing up as one.

It's also a small, real codebase: every piece of content lives in one typed file, both languages render from it, and nothing ships to the browser that the page doesn't need.

## Features

- **Bilingual:** every page exists in English and Portuguese, with localized metadata, `hreflang` pairs and a language switch that keeps you on the same page.
- **One source of truth:** experience, impact numbers, stack and projects live in [`src/data/profile.ts`](src/data/profile.ts). Durations, years of experience and age are computed, never typed in.
- **Aligned:** the navbar, headings and content share one left and one right edge at every width, and every section uses the same vertical rhythm.
- **Calm motion:** a slow background grid, one typed greeting and gentle reveals. Everything turns off when the system asks for reduced motion.
- **SEO ready:** canonical URLs, an Open Graph share image, `Person` and `ProfilePage` structured data, and a sitemap with language alternates.
- **Small details:** a terminal-style 404, a hello in the browser console, and CVs whose old links redirect to the latest version.

## Tech stack

| Area | Tools |
|---|---|
| Framework | [Astro 5](https://astro.build/), static output |
| Interactive islands | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Motion | [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/), [typed.js](https://github.com/mattboldt/typed.js) |
| Hosting | [Vercel](https://vercel.com/), with Web Analytics and Speed Insights |

## Requirements

- Node.js 18.20.8, 20.3 or newer, or 22 and newer (the versions Astro 5 supports).
- [Yarn](https://classic.yarnpkg.com/) 1.

## Quick start

```sh
git clone https://github.com/caiohenrqq/whoami.git
cd whoami
yarn install
yarn dev        # http://localhost:4321
```

| Command | What it does |
|---|---|
| `yarn dev` | Starts the dev server with hot reload |
| `yarn build` | Builds the static site into `dist/` |
| `yarn preview` | Serves the built site locally |

## Updating content

| To change | Edit |
|---|---|
| Experience, impact numbers, stack, projects | [`src/data/profile.ts`](src/data/profile.ts) (both languages side by side) |
| Interface text (section names, labels) | [`src/data/i18n.ts`](src/data/i18n.ts) |
| Titles, descriptions and structured data | [`src/pages/*.astro`](src/pages) and [`src/data/seo.ts`](src/data/seo.ts) |
| The journey story | [`src/pages/journey.astro`](src/pages/journey.astro) and [`src/pages/pt-BR/jornada.astro`](src/pages/pt-BR/jornada.astro) |
| CVs | `public/cv/*.pdf`. Old CV URLs redirect to them through [`vercel.json`](vercel.json) |
| Share image | `public/og.png` (1200×630) |

## How it works

```text
src/
├── data/          profile.ts (all content, EN + PT-BR) · i18n.ts (UI text) · seo.ts (schema, alternates)
├── components/    HomePage renders every section from data, for either language
├── layouts/       Layout.astro: head, SEO tags, background, navbar, footer
├── pages/         /  /journey  /pt-BR  /pt-BR/jornada  /404
└── styles/        global.css: theme, the shared container, motion
public/            cv/, journey/ photos, og.png, favicons
```

- **Static first:** Astro renders every page to HTML at build time. Only the parts that move (background, smooth scroll, reveals, the journey gallery) hydrate as React islands, and the gallery waits until it scrolls into view.
- **One layout rule:** the `.container` class owns a fixed gutter around at most 48rem of content. The header and every section use it, so their edges always match.
- **Page transitions:** Astro's client router swaps pages without a full reload, and every script re-initialises on `astro:page-load`.

## FAQ

<details>
<summary><b>Can I use this as a template for my own portfolio?</b></summary>

Yes, the code is MIT. Replace the content in `src/data/`, the journey pages and `public/`, and please don't reuse my CVs, photos or story (see [License](#license)).
</details>

<details>
<summary><b>Why does the site look still on my machine?</b></summary>

Your system is probably set to reduce motion. The site honours that setting: smooth scrolling, reveals and the moving background turn off.
</details>

<details>
<summary><b>How do I add another language?</b></summary>

1. Add the locale to the `Locale` type and to every `Localized` value in `src/data/profile.ts`.
2. Add its interface text to `ui` and teach `getLocale` its URL prefix, both in `src/data/i18n.ts`.
3. Create its pages under `src/pages/<locale>/`.
4. Add it to the `languages` switch in `src/components/Navbar.astro` and to the sitemap's `i18n` options in `astro.config.mjs`.
</details>

## Contributing

Spotted a bug, a typo or something out of alignment? [Open an issue](https://github.com/caiohenrqq/whoami/issues). Every push and pull request is built by [CI](.github/workflows/build.yml).

## License

The code is [MIT](LICENSE).

The personal content is not: my CVs (`public/cv/`), photos (`public/journey/`), share image (`public/og.png`) and the texts about me (including the journey story and `src/data/profile.ts`) are © Caio Henrique Santana, all rights reserved.
