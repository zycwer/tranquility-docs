---
sidebar_position: 1
---

# Front-matter 速查

Hexo 文章的 front-matter 决定文章在主题中的展示方式。下表汇总主题会读取的全部字段，按需取用即可。

## 文章字段

| 字段 | 类型 | 作用 | 详见 |
| --- | --- | --- | --- |
| `title` | string | 文章标题 | — |
| `date` | date | 发布时间，决定排序、归档与时间线 | — |
| `updated` | date | 更新时间，用于 `article:modified_time` 与 JSON-LD | [Open Graph](./seo/open-graph.md) |
| `categories` | string[] | 文章所属子页，名称需与 `subpage.pages[].name` 一致 | [子页](./basic/subpage.md) |
| `tags` | string[] | 标签，用于标签云、标签页与相关文章 | [标签云](./writing/tagcloud.md) |
| `cover` | string | 列表封面，同时作为 `og:image` 的首选来源 | [文章封面](./writing/post-cover.md) |
| `toc` | boolean | 显示悬浮目录 | [文章目录](./writing/post-toc.md) |
| `sticky` | number | 大于 `0` 时置顶，数值越大越靠前 | [文章置顶](./writing/post-pin.md) |
| `timeline` | string | 归入首页时间线，值对应 `timeline.items[].name` | [时间线](./basic/timeline.md) |
| `photos` | string[] | 正文顶部的图片画廊（三列，窄屏两列） | — |
| `abstract` | string | 仅列表展示的摘要，优先级高于 `<!--more-->` | [文章摘要](./writing/post-excerpt.md) |
| `indexing` | boolean | 设为 `false` 时不进入站内搜索索引（不影响 SEO） | [文章搜索](./seo/search.md) |

## 页面字段

| 字段 | 类型 | 作用 | 详见 |
| --- | --- | --- | --- |
| `layout` | string | 设为 `about` 时使用「关于页」布局 | [关于页](./basic/about.md) |

> `layout: about` 只对 Hexo 原生页面（如 `source/about/index.md`）生效，文章无需设置。

## 完整示例

```yml
---
title: 我的一篇文章
date: 2026-01-01 12:00:00
updated: 2026-01-02 10:00:00
categories:
  - 技术
tags:
  - Hexo
  - 主题
cover: /assets/images/cover.jpg
toc: true
sticky: 1
timeline: article
photos:
  - /assets/images/gallery-1.jpg
  - /assets/images/gallery-2.jpg
abstract: 列表页展示的一段引导文字。
indexing: true
---
```

> `categories` 必须命中某个子页的 `name`，文章才会出现在对应子页中；`tags` 则用于子页内的标签聚合。
