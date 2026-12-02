# Changelog

## 2026-12-02

### Added

- **Astro Content Collections for Writing**: Migrated articles to Markdown files under `src/content/writing/{en,zh-hk}/`, validated by `src/content.config.ts` and rendered via dynamic `[slug].astro` routes.
- **Writing Archive Pages**: Restored `/writing/` and `/zh-hk/writing/` as bilingual archive listings (moving the site-building post to `/writing/building-this-site/`).
- **Bilingual RSS Feeds**: Added `/rss.xml` and `/zh-hk/rss.xml` via `@astrojs/rss`, linked in `<head>` and the footer.
- **Photography Lightbox**: Added a zero-dependency native `<dialog>` darkroom viewer in `PhotographySection.astro` with on-demand 1920px WebP assets, prev/next buttons, keyboard arrow navigation, and `Esc`/backdrop close.
- **Type Checking in Build Pipeline**: Added `@astrojs/check` and `typescript`, added `npm run check`, and updated `npm run build` to run `astro check && astro build`.
- **Skip Link**: Added a keyboard-visible "Skip to content" link targeting `#main-content`.

### Changed

- **Per-Slot Responsive Image Sizes**: Configured per-slot `sizes` (`ph-a`, `ph-b`, `ph-c`, `ph-d`) in `PhotographySection.astro` to match the 6-column desktop grid.
- **Article Typography & Semantics**: Added a direct link to the Traditional Chinese full text on the English *Tianxia Limin* page, switched post dates to `<time datetime>`, and styled inline post links and archive navigation.
- **Shared CSS Utilities**: Consolidated `.sr-only`, `.skip-link`, and `@keyframes cursor-blink` into `src/styles/global.css`.
- **Watermark Script**: Updated `scripts/watermark.py` docstring, added macOS/Linux font fallbacks, and added `--max-edge` (default `2400`) resizing with JPEG `optimize=True`.
- **Documentation**: Updated `README.md` with the new directory structure, Markdown writing workflow, lightbox note, and `npm run check` command.

### Fixed

- **Touchscreen Header Accessibility**: Scoped `.site-header.is-condensed` hiding to `@media (hover: hover)` so touch devices keep navigation, theme toggle, and language switcher accessible at any scroll depth.
- **Inert Project Cards**: Removed placeholder `href="#"` links when a project has no `github` URL.
- **Configured Email Support**: Wired `site.email` in `AboutSection.astro` to render a `mailto:` link automatically once configured.
- **SEO & Open Graph Metadata**: Fixed `hreflang="x-default"` on subpages to point to the current page's English canonical URL, corrected `og:locale` to `en_US` on English pages, and set `og:type="article"` on post pages.
