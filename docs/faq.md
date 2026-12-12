---
sidebar_position: 6
---

# 常见问题

安装与使用中最常见的问题及排查入口。

## 构建提示 Node.js 版本不满足？

Hexo 8 要求 Node.js ≥ 20.19，主题的 `engines` 与此一致。升级 Node.js 后删除 `node_modules` 并重新安装依赖。

## 首页为什么没有文章列表？

这是主题的设计：主页展示关于、时间线、项目、技能等个性内容，文章集中在「子页」与 `/blog/`。详见[设计逻辑](./design.md)；若站点不含文章，可切换为纯主页模式：

```yml
homepage_mode: landing
```

## 子页为空，或构建提示 There is no post in subpage？

文章的 `categories` 必须与 `subpage.pages[].name` **完全一致**（不是 `title` 或 `path`）。例如子页配置 `name: tech`，文章需写 `categories: [tech]`。详见[子页](./configuration/basic/subpage.md)。

## 访问 `/categories/` 出现 404？

主题用「子页」取代 Hexo 原生分类页，因此需要卸载 `hexo-generator-category`；文章分类入口在子页导航中，而不是 `/categories/`。详见[安装](./installation.md)。

## 归档页 404 / 导航「归档」打不开？

归档页由 `hexo-generator-archive` 生成，`hexo init` 默认自带，请勿卸载；缺失时执行 `npm install hexo-generator-archive`。详见[归档页](./configuration/basic/archive.md)。

## Mermaid 图表或数学公式不显示？

两者都按需加载：只有正文包含图表或公式的文章才会请求脚本。若仍不显示：

- 确认 CDN 可达，或通过 `mermaid.url` / `mathjax` 指向本地文件
- 数学公式需改用 `hexo-renderer-pandoc`（`hexo-renderer-marked` 会破坏 `\\`）

详见 [Mermaid](./configuration/writing/mermaid.md) 与[数学公式](./configuration/writing/math.md)。

## 自定义字体不生效，或个别字变成系统字体？

`zh_font` 只从主题配置文本中提取字符生成子集，配置之外的生僻字会回退到系统字体。检查 `zh_font.enable`、`_font/` 源字体与 `zh_font.style`。详见[自定义字体](./configuration/experience/font.md)。

## 搜索没有结果 / `search.json` 404？

确认 `search.enable: true`，且构建产物根目录存在 `search.json`（或 `search.path` 指定的路径）。索引在首次打开搜索时才懒加载，首次检索可能稍慢。详见[文章搜索](./configuration/seo/search.md)。

## PWA 无法安装，Service Worker 未注册？

Service Worker 仅在 HTTPS 或 `localhost` 下注册；部署更新后需重新构建并清除浏览器旧缓存。详见 [PWA](./configuration/experience/pwa.md)。

## 评论区不显示？

评论系统按 giscus > waline > disqus 的优先级，取**首个配置完整**的方案。检查必填字段（如 giscus 的 `repo`、`repo_id`、`category`、`category_id`）以及 CSP 是否放行。详见[评论系统](./advanced/comments.md)。

## 如何升级主题？版本号怎么理解？

见[升级指南](./maintenance/upgrade.md)、[版本号命名](./maintenance/versioning.md)与[更新日志](./maintenance/changelog.md)。
