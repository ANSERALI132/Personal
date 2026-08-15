# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page static portfolio site (`index.html` + `style.css` + `script.js`, no build step, no package manager, no dependencies). It's Anser Ali's professional portfolio — fire fighting/fire alarm/civil draftsman — with sections for Home, About, Skills, Experience, Projects, and Contact.

## Running the site

There is no build/lint/test tooling. To preview changes, serve the folder as static files — opening `index.html` directly via `file://` breaks the Google Fonts `preconnect` and any future relative-path fetches, so always serve over HTTP.

A dev server is preconfigured in `.claude/launch.json` (config name `portfolio-static-server`, port 5173), backed by `.claude/serve.ps1` — a dependency-free `System.Net.HttpListener` static file server rooted at the repo root. Use the Browser preview tool's `preview_start` with `{name: "portfolio-static-server"}` rather than inventing another way to serve the site.

## Architecture

- **`index.html`** — all content lives inline in this one file, organized as `<section id="...">` blocks (`home`, `about`, `skills`, `experience`, `projects`, `contact`) matching the nav anchors in `.nav-links`. Adding a new nav item means adding both the `<a href="#id">` in the header and the matching `<section id="id">`.
- **`style.css`** — theming is centralized in the `:root` custom properties block at the top (colors, radius, max-width, shadows). Change the palette/spacing there rather than hardcoding values in individual rules. Layout is grid/flexbox per section; the single responsive breakpoint (`max-width: 780px`) handles the mobile nav drawer and collapses the two-column grids (`about-grid`, `contact-wrap`, `hero-grid`, `form-row`) to one column.
- **`script.js`** — three independent behaviors, no framework: (1) navbar background toggle on scroll, (2) mobile menu open/close, (3) `IntersectionObserver`-based scroll-reveal that adds `.visible` to `.section`/`.hero-content` elements (styled in the "SCROLL REVEAL" block of `style.css`). The contact form has no backend — submit handler builds a `mailto:` link from the field values and hands off to the user's email client.
- **`assets/`** — static images (currently just `profile.png`), referenced with relative paths.

## Note on `.claude/`

`.claude/serve-video-ads.ps1` and the `video-ads-static-server` entry in `.claude/launch.json` are unrelated to this project — that script serves a completely different folder (`AI Video Ads Creator` on the Desktop) and proxies API calls to Claude/Replicate/imgbb. It doesn't touch this repo's files; ignore it when working on the portfolio site.
