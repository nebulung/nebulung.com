# nebulung.com — Jekyll site

Migrated from HTMLy (ByetHost) to Jekyll for GitHub Pages, December 2026.
The low-contrast dark theme is deliberate; `assets/css/screen.css` is the
original nebutheme2 stylesheet with only responsive/functional additions
appended at the end.

## Write a post

Create `_posts/YYYY-MM-DD-slug.md`:

```markdown
---
layout: post
title: "Post title"
date: 2026-12-18 12:00:00
categories: ["linux"]
tags: ["linux", "music"]
description: "One-line summary for search engines and the feed."
---

Post body in Markdown. Raw HTML/JS embeds are fine.
Use <!--more--> to cut the home-page teaser.
```

URL becomes `/YYYY/MM/slug/`. Drafts go in `_drafts/` (no date needed in
the filename) and are not published. Push to publish.

## Preview locally

```sh
bundle install
bundle exec jekyll serve --drafts   # http://localhost:4000
```

## Layout of things

- `_posts/` published posts · `_drafts/` unpublished
- `about.md`, `skins.md`, `games.md`, `feeds.md`, … static pages
  (`games/` holds the inline browser games)
- `projects.md`, `archive.md`, `search.md`, `category/` — new in migration
- `feed.xml` RSS · `search.json` client-side search index · `sitemap.xml`
- `assets/` theme css/fonts/images/js
- `content/images/` images referenced at their old `/content/images/` paths
- `filez/` audio/images/js referenced at their old `/filez/` paths
  (56 files; see migration inventory)
- `akralith/` and `sector7g/` mini-sites drop in as plain folders

## Deploy (GitHub Pages)

Repo → Settings → Pages → deploy from branch. Custom domain
`nebulung.com`, enforce HTTPS once the certificate is issued.
