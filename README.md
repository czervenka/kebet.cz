# Kebet - personal homepage

Static site built with [Eleventy](https://www.11ty.dev/) and Sass, published on GitHub Pages.
Every page is plain HTML generated at build time, so search engines index the full content.

## Run it

```sh
pnpm install
pnpm dev        # local server with live reload at http://localhost:8080, drafts visible
pnpm build      # production build into _site/ (drafts left out)
```

Requires Node.js 20 or newer (`.nvmrc` pins 22) and pnpm (version pinned in `package.json` → `packageManager`; `corepack enable` picks it up).

`pnpm-workspace.yaml` denies the build script of `@parcel/watcher`, an optional dependency of Sass that this project does not use. Without that entry, pnpm 11+ stops with `ERR_PNPM_IGNORED_BUILDS`.

## Add or edit content

| What | Where | Notes |
| --- | --- | --- |
| Name, intro, contact links, site URL | `src/_data/site.json` | Basic info on the site
| Changelog entry | `src/changelog/*.md` | One file per version. Front matter: `title`, `order` (higher = higher on the page), optional `meta` and `status`. Body = Markdown list. |
| Blog post | `src/posts/*.md` | File name becomes the URL: `/writing/<file-name>/`. Front matter: `title`, `description`, `date`. Add `draft: true` to keep it out of the published site. `example-post.md` is a template. |

The "## Writing" section on the home page appears once at least one published post exists.

## Change the look

All styles are Sass in `src/css/`. Eleventy compiles `main.scss` to `/css/main.css`; files starting with `_` are partials.

- `_tokens.scss` — colours, type sizes, text width and the underline settings. Start here.
- `_links.scss` — the link underline (background line + text-shadow gap around descenders).
- `_base.scss`, `_layout.scss`, `_components.scss` — the rest.

The font (Crimson Pro) is self-hosted from the `@fontsource-variable/crimson-pro` package, so no request goes to Google.

## Publish on GitHub Pages

1. Create a repository and push this folder to its `main` branch.
   - Repository named `<username>.github.io` → the site lives at `https://<username>.github.io/`.
   - Any other name → `https://<username>.github.io/<repo>/`. The workflow handles the sub-path automatically.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and deploys (`.github/workflows/deploy.yml`).

Custom domain: add it under Settings → Pages, then update `url` in `src/_data/site.json`.

---

Generated with Claude and hand-crafted to detail
