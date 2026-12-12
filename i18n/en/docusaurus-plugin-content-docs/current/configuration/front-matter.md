---
sidebar_position: 1
---

# Front-matter Reference

A post's front-matter controls how it is presented by the theme. The tables below list every field the theme reads.

## Post fields

| Field | Type | Purpose | Details |
| --- | --- | --- | --- |
| `title` | string | Post title | — |
| `date` | date | Publish time; drives ordering, archive and timeline | — |
| `updated` | date | Update time; used by `article:modified_time` and JSON-LD | [Open Graph](./seo/open-graph.md) |
| `categories` | string[] | Subpage the post belongs to; must match `subpage.pages[].name` | [Subpage](./basic/subpage.md) |
| `tags` | string[] | Tags used by the tag cloud, tag pages and related posts | [Tag cloud](./writing/tagcloud.md) |
| `cover` | string | List cover; also the preferred `og:image` source | [Post cover](./writing/post-cover.md) |
| `toc` | boolean | Show the floating table of contents | [Post TOC](./writing/post-toc.md) |
| `sticky` | number | Pins the post when greater than `0`; larger values come first | [Pinned posts](./writing/post-pin.md) |
| `timeline` | string | Adds the post to the homepage timeline; matches `timeline.items[].name` | [Timeline](./basic/timeline.md) |
| `photos` | string[] | Image gallery above the post body (three columns, two on narrow screens) | — |
| `abstract` | string | List-only summary; takes precedence over `<!--more-->` | [Post excerpt](./writing/post-excerpt.md) |
| `indexing` | boolean | When `false`, the post is excluded from local search (SEO is unaffected) | [Search](./seo/search.md) |

## Page fields

| Field | Type | Purpose | Details |
| --- | --- | --- | --- |
| `layout` | string | Set to `about` to use the About page layout | [About page](./basic/about.md) |

> `layout: about` only applies to native Hexo pages (e.g. `source/about/index.md`), not posts.

## Full example

```yml
---
title: My post
date: 2026-01-01 12:00:00
updated: 2026-01-02 10:00:00
categories:
  - Tech
tags:
  - Hexo
  - Theme
cover: /assets/images/cover.jpg
toc: true
sticky: 1
timeline: article
photos:
  - /assets/images/gallery-1.jpg
  - /assets/images/gallery-2.jpg
abstract: A short lead shown only in post lists.
indexing: true
---
```

> `categories` must match a subpage `name` for the post to appear in that subpage; `tags` power tag aggregation inside the subpage.
