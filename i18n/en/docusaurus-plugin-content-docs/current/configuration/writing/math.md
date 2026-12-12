---
sidebar_position: 8
---

# Math Formulas

The theme offers two ways to enable LaTeX math formula support. Both require the following setup first:

![Inline and block formulas rendered by MathJax](/img/math.webp)

- **Remove** Hexo's default markdown renderer `hexo-renderer-marked` and install `hexo-renderer-pandoc`. Remove any other markdown renderers as well!

  ```bash
  npm uninstall hexo-renderer-marked
  npm install hexo-renderer-pandoc
  ```

- Install pandoc from [pandoc.org](https://www.pandoc.org/).

## Method 1: Built-in LaTeX renderer

Use the theme's built-in LaTeX renderer. Enable `mathjax` in the config:

```yml
mathjax: true # load the LaTeX math library (from the npmmirror CDN by default)
```

You can also pass a full script URL to override the default CDN (npmmirror, Alibaba's China mirror; if your network cannot reach it, formulas stay stuck as raw `$...$` text):

```yml
# Local file (recommended: download tex-svg.js into source/vendors/ — zero external
# dependencies; the SVG output build needs no extra font files)
mathjax: /vendors/tex-svg.js

# Or a full URL of another CDN
mathjax: https://registry.npmmirror.com/mathjax/3.2.2/files/es5/tex-svg.js
```

When the script source is unreachable, the theme shows a visible failure notice at the top of the post body (instead of waiting forever), keeping the raw text readable.

> **Lazy loading**: MathJax is only requested when the article body contains TeX delimiters (`$...$`, `$$...$$`, `\(...\)`, `\[...\]`, `\begin{...}`). Code blocks are removed before detection, so a `$` in a shell prompt or template string does not trigger it. The script is loaded with `async` and does not block the article.

> The theme injects a config before the script loads, enabling `$...$` inline math and `$$...$$` display math by default (MathJax 3 does not recognize the `$` delimiter out of the box). If you define your own `window.MathJax` config, the theme will not override it.
>
> **Note**: the default `hexo-renderer-marked` breaks LaTeX `\\` (matrix line breaks and multi-line derivations will fail). Follow the prerequisites above and switch to `hexo-renderer-pandoc`, or protect the formulas yourself.

## Method 2: Third-party plugin (recommended)

Use the third-party plugin [hexo-filter-mathjax](https://github.com/next-theme/hexo-filter-mathjax) for server-side rendering. Set `mathjax: false` in the config.

For performance, Method 2 is recommended.
