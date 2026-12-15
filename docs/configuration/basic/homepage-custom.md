---
sidebar_position: 2
---

# 首页自定义

通过 `index` 配置项配置首页个性化内容：

```yml
index: # 配置首页个性化内容
  motto: "长风破浪会有时！"
  poem:
    - 君不见高堂明镜悲白发
    - 朝如青丝暮成雪
  photo: /images/about.jpg
  about:
    title: 关于
    quote:
      - 酒入豪肠，七分酿成了月光
      - 余下的三分啸成剑气
      - 绣口一吐，就半个盛唐
    source: 余光中《寻李白》
    description:
      - 这是一份写给「宁静」的答卷
      - 不追热点，不加繁饰
      - 只把每一个特性做到恰到好处
```

## 配置项说明

| 字段 | 说明 |
| --- | --- |
| `index.motto` | 首页座右铭，展示在显眼位置 |
| `index.poem` | 诗句数组，按行展示 |
| `index.photo` | 首页个人照片地址 |
| `index.about.title` | 首页关于区块标题 |
| `index.about.quote` | 引用诗句，按行展示，使用更大字号与粗体 |
| `index.about.source` | 诗句出处，展示在诗句下方，可留空 |
| `index.about.description` | 说明文案，按行展示，字号与颜色弱于诗句 |
| `index.about.text` | 旧版单块正文，兼容保留；配置 `quote` 后不再生效 |

> `quote` / `description` 中的每个非空项渲染为一段，无需用空字符串手动制造行距。

> `index.photo` 也会作为 Open Graph `og:image` 的回退来源之一，详见 [Open Graph & Twitter Card](../seo/open-graph.md)。
