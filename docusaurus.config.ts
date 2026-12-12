import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Tranquility',
  tagline: '一款为个人主页及多学科领域博主设计的 Hexo 主题',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true,
    // 启用 SWC/Rspack 构建（依赖 @docusaurus/faster），显著缩短构建时间
    faster: true,
  },

  // 生产环境 URL（自定义域名）
  url: 'https://docs.qwrcb.top',
  baseUrl: '/',

  onBrokenLinks: 'throw',
  // 锚点写错也直接构建失败（v4 将默认 throw）
  onBrokenAnchors: 'throw',
  // 相对 .md 链接写错时直接构建失败（配置已迁移到 markdown.hooks，见 v4 变更）
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // 中英双语：默认中文，英文作为另一可用语言
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {
        label: '简体中文',
        direction: 'ltr',
      },
      en: {
        label: 'English',
        direction: 'ltr',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // 「编辑此页」指向文档仓库（tranquility-docs）
          editUrl: 'https://github.com/zycwer/tranquility-docs/tree/main/',
          // 顶部版本下拉（本项目迭代较快）
          includeCurrentVersion: true,
          // 读取 Git 最后更新时间：页面展示「最后更新」，sitemap 同时输出 lastmod
          showLastUpdateTime: true,
        },
        // 文档站不需要 blog
        blog: false,
        // sitemap 附带 Git 最后更新时间，便于搜索引擎判断内容新鲜度
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // 社交分享卡片图
    image: 'img/docusaurus-social-card.jpg',
    metadata: [
      {
        name: 'keywords',
        content: 'Hexo, Hexo 主题, tranquility, 致远, 个人主页, 博客主题, 多领域博客',
      },
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Tranquility',
      logo: {
        alt: 'Tranquility Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tranquilitySidebar',
          position: 'left',
          label: '文档',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://zycwer.github.io/hexo-theme-tranquility/',
          label: '演示站',
          position: 'right',
        },
        {
          href: 'https://github.com/zycwer/hexo-theme-tranquility',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {
              label: '快速开始',
              to: '/docs/intro',
            },
            {
              label: '安装',
              to: '/docs/installation',
            },
            {
              label: '配置',
              to: '/docs/configuration',
            },
          ],
        },
        {
          title: '资源',
          items: [
            {
              label: '主题仓库',
              href: 'https://github.com/zycwer/hexo-theme-tranquility',
            },
            {
              label: '更新日志',
              to: '/docs/changelog',
            },
            {
              label: 'Release 记录',
              href: 'https://github.com/zycwer/hexo-theme-tranquility/releases',
            },
            {
              label: '演示站',
              href: 'https://zycwer.github.io/hexo-theme-tranquility/',
            },
          ],
        },
        {
          title: '社区',
          items: [
            {
              label: 'GitHub Issues',
              href: 'https://github.com/zycwer/hexo-theme-tranquility/issues',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Tranquility. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'json', 'markdown'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
