# IDC 数据维护规范

本仓库使用 Jekyll 的 `_data` 数据文件维护服务商和产品资料。新增服务商时，优先编辑 `providers.yml`，不要复制粘贴一整张商家卡片到多个页面。

## providers.yml 字段

- `id`：唯一、稳定的英文标识，不要重复。
- `name`：服务商名称。
- `slug`：用于未来独立商家档案 URL 的英文 slug。
- `regions`：实际提供服务的机房地区；必须有来源支持。
- `categories`：产品类型，例如 VPS、云服务器、物理服务器、大带宽。
- `summary`：客观简介，避免未经验证的绝对化宣传。
- `profile_url`：站内介绍页。
- `official_url`：商家官方网站。
- `affiliate_url`：联盟推广链接；没有就留空。
- `updated`：最近核对资料的日期，格式 YYYY-MM-DD。

## products.yml 建议字段

每条产品记录应包含唯一 `id`、对应的 `provider_id`、产品名称、地区、虚拟化/CPU/内存/存储、带宽、流量、IP、价格、计费周期、测试 IP、官方产品 URL、联盟 URL、信息来源及 `updated`。未知参数留空，不要猜测。不同地区或套餐应拆分成独立产品记录。

## SEO 与广告规范

1. 每家服务商使用唯一档案页，每个产品使用稳定 URL；不要为同一产品创建重复内容。
2. 页面标题、描述、H1、canonical、面包屑和内部链接应与页面主题一致。
3. 标注价格核对日期、促销条件和参数来源；过期优惠应更新或移除。
4. 付费广告与编辑测评明确区分；联盟链接使用 `rel="sponsored nofollow"`。
5. 不要批量生成只有商家名称不同、没有独立信息价值的薄内容页面。
6. 新增页面后同步更新 sitemap.xml，并检查 HTTP 状态、移动端布局和 Search Console 索引情况。

## 发布新闻与技术文章

新增文章建议放在 `_posts/` 目录，文件名使用 `YYYY-MM-DD-英文短slug.md`。文章使用 `layout: post`，新闻页会自动读取 `site.posts` 并生成列表；文章模板会统一输出导航、广告位、页脚、canonical、Open Graph 和 Article JSON-LD。

示例 Front Matter：

```yaml
---
layout: post
title: "香港 VPS 选购时，带宽和流量应该怎么看？"
description: "从端口带宽、月流量、线路和实际业务场景说明香港 VPS 套餐的关键参数。"
date: 2026-12-14
category: "服务器选购"
author: "DJVPS820 编辑部"
---
```

正文使用 Markdown 编写。每篇文章应有独立的问题、原创分析、真实参数或测试依据、内部链接和更新时间。不要只替换关键词批量生成相似文章。

## 当前有效的扩展方式

服务商资料放在 `_providers/`，一家公司一份 Markdown 文件；Jekyll 自动生成 `/idc/服务商slug/` 独立档案。新增商家时复制现有文件，修改唯一 `provider_id`、名称、描述、地区、类别、官网、联盟链接和核对日期。首页、IDC目录、地区目录和商家页自动读取该集合。

套餐放在 `_products/`，一款套餐一份 Markdown 文件，自动生成 `/products/产品slug/`。建议字段：`provider_id`、`provider`、`region`、`category`、`cpu`、`ram`、`storage`、`bandwidth`、`traffic`、`ip`、`price`、`billing_cycle`、`official_url`、`updated`。只有核实过的值才填写，未知项留空。产品目录支持按地区、类型筛选和最多三款产品横向对比。

广告位清单为 `_data/ad_slots.yml`。当前总开关为 `enabled: false`，五个顶部广告位（1920×100）和五个侧边广告位（200×100）保留配置，但不在页面渲染。投放时再启用总开关、对应广告位并配置图片、目标 URL、alt 文本；所有商业链接须标注 sponsored。


## 大规模文章库与分页发布（2026-12）

新闻中心使用 GitHub Pages 官方支持的 `jekyll-paginate` 在构建阶段生成静态分页，不会把所有文章一次性输出到浏览器页面。默认每页 20 篇，URL 为 `/news/`、`/news/page/2/`、`/news/page/3/`。文章分类从 Front Matter 自动汇总，分类入口通过 Google 站内搜索覆盖全部已收录文章，避免只筛选当前页或下载全站文章索引。

新增文章只需在 `_posts/` 添加 `YYYY-MM-DD-英文短slug.md`，填写 title、description、date、category、tags 等 front matter。不要把文章列表硬编码到 `news/index.html`，也不要在前端加载全站几万篇文章的 JSON。新闻首页的全站搜索入口使用 Google 的站内搜索结果，避免浏览器下载数万条记录。

GitHub Pages 使用官方支持的 `jekyll-paginate` 插件和 `github-pages` Gemfile。不要重新加入 `jekyll-paginate-v2` 等 GitHub Pages 默认构建环境不支持的插件；如果未来确实需要复杂分类分页，应先将 Pages 发布源切换为自定义 GitHub Actions，再启用额外插件。

GitHub Pages 使用仓库内的自定义 Actions 工作流构建，必须保留 `Gemfile`、`.github/workflows/pages.yml` 与 `plugins: jekyll-paginate-v2` 配置。发布前检查 Actions 的 build 与 deploy 两个任务均成功。
