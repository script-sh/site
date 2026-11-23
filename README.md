# site

The public product site for script.sh: static Astro, English at `/` and Russian at `/ru/`, deployed to
Cloudflare Pages on the root domain. The app lives on `app.`, the API on `api.`.

## Commands

Node 24 (`.node-version`) and pnpm 10.

| Command | What it does |
|---|---|
| `pnpm install` | Install the pinned dependencies |
| `pnpm dev` | Dev server on http://localhost:4321 (Astro 7 runs it detached; `pnpm exec astro dev stop` stops it) |
| `pnpm build` | Static output in `dist/` |
| `pnpm preview` | Serve `dist/` on http://localhost:4321 |
| `pnpm check` | `astro check` (types) and `biome check` (lint, format) |
| `pnpm format` | Apply Biome's fixes and formatting |

## Layout

| Path | What |
|---|---|
| `src/styles/tokens.css` | A verbatim copy of the app's `frontend/src/shared/styles/tokens.css`. Copy it again when the app's tokens change; never edit it here |
| `src/styles/global.css` | Fonts, the site's type scale, layout and shared classes |
| `src/i18n/` | `en.ts` is the source dictionary, `ru.ts` is typed against it, so a missing key fails `pnpm check`. `pages.ts` lists every routed page |
| `src/pages/[...slug].astro` | Every page in `pages.ts`, in both locales, dispatched to its component in `src/components/pages/` |
| `src/copy/<page>.ts` | Each page's copy, `en` and `ru` typed against each other |
| `src/components/page/` | The building blocks of inner pages: section, points, steps, table, code, flow, limits, related |
| `src/layouts/Page.astro` | An inner page: hero (with an optional visual), sections, related pages |
| `src/pages/og/[slug].png.ts` | Open Graph images per page and locale, rendered at build with satori and resvg |
| `src/content.config.ts`, `src/lib/github.ts` | The changelog loader (below) |
| `src/data/history.ts` | The hand-written history shown on the changelog |
| `src/data/site.ts` | The domain and the app, API and repository links |
| `src/data/release.json` | The CLI release the download page shows: version, assets and checksums. `"placeholder": true` until the first release |
| `public/_headers` | Cloudflare Pages response headers |

## Changelog

At build time the `changelog` content collection asks the GitHub API for the releases of
`script-sh/cli` and for merged pull requests labelled `changelog` in `cli`, `monolith` and
`frontend`. A PR's public sentence is the first line under a `## Changelog` heading in its body, or its
title. Only `cli` entries link to GitHub; the other repositories are private.

Set `GITHUB_TOKEN` (fine-grained, read-only: metadata, contents, pull requests) in the build
environment. Without it the page shows a placeholder above the hand-written history; with it, an API
error fails the build. The feed is `/changelog.xml` (and `/ru/changelog.xml`).

## Theme

The site follows `prefers-color-scheme` and the header toggle stores an explicit choice in
`localStorage` (`theme`). The inline script in `Base.astro` applies it before the first paint, by
adding the app's `.dark` class to `<html>`.

## Rules

- Exact dependency versions only (`.npmrc` has `save-exact`).
- No external runtime scripts; fonts come from the `@fontsource-variable/geist*` packages and are bundled.
- Astro emits a content security policy with hashes for every script and style, so no inline
  `style` attributes: use classes.
- No comments in code.
