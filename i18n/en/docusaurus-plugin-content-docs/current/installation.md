---
sidebar_position: 2
---

# Installation

## Prerequisites

- [Node.js (>=20.19)](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Hexo 8+](https://hexo.io/)
- A working Hexo blog

If you're new to these, start with the [Hexo docs](https://hexo.io/docs/).

## Choose an Installation Method

Both methods are functionally equivalent — pick whichever fits your workflow:

| Method | Best for | Dependencies | Upgrade |
| --- | --- | --- | --- |
| **npm install** (Recommended) | Most users | Auto-installed | `npm install hexo-theme-tranquility@latest` |
| **Git clone** | Hacking the source / tracking main | Manual | `git pull` |

---

## Option A: Install via npm (Recommended)

### 1. Install the theme

Runtime dependencies (`hexo-pagination`, `opentype.js`, `wawoff2`, etc.) are installed automatically with the theme. The Nunjucks renderer is registered by the theme itself, so no extra package is needed.

```sh
cd hexo
npm install hexo-theme-tranquility
```

### 2. Enable the theme

Set the `theme` field to `tranquility` in your blog's root `_config.yml` (see [Themes | Hexo](https://hexo.io/docs/themes)):

```yml
theme: tranquility
```

### 3. Remove the conflicting dependency

`hexo-generator-category` conflicts with this theme's "Subpage" design and must be removed (npm cannot uninstall other packages automatically). Keep `hexo-generator-archive`, which powers the archive page:

```bash
npm uninstall hexo-generator-category
npm install hexo-generator-archive
```

### 4. Theme configuration

Create `_config.tranquility.yml` in your blog's root directory with **only the options you want to override** — the rest fall back to the in-package defaults (Hexo deep-merges them).

See the [Configuration Overview](/docs/configuration) or read the comments in the theme repo's [`_config-template.yml`](https://github.com/zycwer/hexo-theme-tranquility/blob/main/_config-template.yml).

---

## Option B: Install via Git Clone

### 1. Clone the theme

Clone this repository into your Hexo blog's `themes/tranquility` folder:

```sh
cd hexo
git clone https://github.com/zycwer/hexo-theme-tranquility.git themes/tranquility
```

### 2. Enable the theme

Set the `theme` field to `tranquility` in your blog's root `_config.yml` (see [Themes | Hexo](https://hexo.io/docs/themes)):

```yml
theme: tranquility
```

### 3. Remove conflicting dependencies and install required ones

```bash
npm uninstall hexo-generator-category
npm install hexo-pagination hexo-renderer-stylus nunjucks opentype.js wawoff2 hexo-generator-archive
```

`hexo-generator-category` conflicts with this theme's "Subpage" design and must be removed; `hexo-generator-archive` powers `/archives/` and should be kept.

### 4. Theme configuration

Copy `themes/tranquility/_config-template.yml` to your blog's root directory and rename it to `_config.tranquility.yml`:

```bash
cp themes/tranquility/_config-template.yml _config.tranquility.yml
```

Personalize the theme by editing `_config.tranquility.yml`. See the [Configuration Overview](/docs/configuration) or read the comments in the config file.

---

## Verify

```bash
hexo clean && hexo s
```

Open `http://localhost:4000` in your browser — the theme homepage means the installation succeeded.

---

## Troubleshooting

Reading error messages helps locate issues quickly.

### Missing dependencies

As the theme evolves, it may depend on more third-party modules. Users need to add new dependencies themselves. For example:

```log
...
Error: Cannot find module 'a_third_module'
...
```

The message clearly indicates the `a_third_module` module is missing — just install it:

```bash
npm install a_third_module
```

See [npm-install | npm Docs](https://docs.npmjs.com/cli/v8/commands/npm-install).

---

## Next Steps

- After installation, head to the [Configuration Overview](/docs/configuration) to personalize your site
- For upgrading, see the [Upgrade Guide](./maintenance/upgrade.md)
- To understand the "Subpage" and "Tag" split, see [Design Philosophy](./design.md)
