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
the filename) and are not published. Push to `main` to publish.

Write the `description` yourself: search results, link previews and the
site's own search show it as it is.

## Preview locally

```sh
bundle install
bundle exec jekyll serve --drafts   # http://localhost:4000
```

The Gemfile uses the `github-pages` gem, so the preview is built with the same
Jekyll (3.10) as the live site.

## Layout of things

- `_posts/` published posts · `_drafts/` unpublished
- `about.md`, `projects.md`, `feeds.md`, `search.md`, `skins.html`,
  `archive.html`, `category/*.html` static pages
- `archive.md`, `skins.md`, `category/*.md` and a few posts that exist as both
  `.md` and `.html`: the `.md` is an unpublished backup (`published: false`),
  edit the `.html`
- `_layouts/` page templates
- `podcasts/` podcast player, a page of its own without the site layout
- `feed.xml` RSS · `search.json` client-side search index · `sitemap.xml`
- `assets/` theme css/fonts/images/js
- `content/images/` images referenced at their old `/content/images/` paths
- `filez/` audio/video/images/js referenced at their old `/filez/` paths
- `akralith/` The Akralith: `index.md` and `chapter1.md` … `chapter29.md`.
  The copies in `akralith/chapters/` only send old links to these
- `sector7g/` mini-site, plain files

The feeds and podcasts pages fetch their feeds through the rss2json.com API and
show an error or leave a show out when it can't deliver.

## Deploy (GitHub Pages)

Repo → Settings → Pages → deploy from branch `main`. Custom domain
`nebulung.com` (`CNAME`). A push is live after about a minute.
