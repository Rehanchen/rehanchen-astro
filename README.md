# Weijie Chen — Personal Website & Research Portfolio (Astro Edition)

这是基于 **Astro** 重构升级的个人网站与研究作品集项目（原 Jekyll 版本保留在 [`Rehanchen/rehanchen.github.io`](https://github.com/Rehanchen/rehanchen.github.io) 仓库中不变）。

## 目录结构（平时修改哪里？）

```text
rehanchen-astro/
├── astro.config.mjs              # 站点域名与 GitHub Pages 路径配置 (base: '/rehanchen-astro')
├── public/
│   ├── files/                    # 简历 PDF (cv202303-2.pdf) 与论文 PDF 附件
│   └── img/                      # 头像 (self-image.jpg)、网站图标与配图
├── src/
│   ├── data/site.ts              # 全站个人信息、邮箱、简历路径配置（对应原 _config.yml）
│   ├── content.config.ts         # 项目文章的字段自动校验规则
│   ├── content/projects/         # 所有项目与研究经历 (.md 文件，新增项目只需在此新建文件)
│   ├── components/               # 顶栏导航 (Header)、页脚 (Footer)、项目卡片 (ProjectCard)
│   ├── layouts/BaseLayout.astro  # 全站公共外壳（SEO、平滑切页过渡、深浅色主题同步）
│   ├── pages/                    # 路由页面：首页、Project Experience、Self Introduction、CV
│   └── styles/global.css         # 原生 CSS 视觉设计系统（浅色/深色主题变量与排版规范）
└── .github/workflows/deploy.yml  # 推送到 main 分支后自动打包发布到 GitHub Pages
```

## 日常更新指南

1. **新增项目或研究经历**：在 `src/content/projects/` 下新建一个 `.md` 文件（参考同目录已有文章头部的 `title`、`date`、`category`、`summary`、`keywords`），提交到 GitHub 即可自动出现在首页与 `Project Experience` 分类页。
2. **更新简历 PDF**：将新简历放入 `public/files/`，并更新 `src/data/site.ts` 中的 `cvPdf` 文件名。
3. **修改自我介绍**：直接编辑 `src/pages/self-introduction.astro`（已内置英文 / 中文一键切换）。
4. **以后想替换到主域名 `https://rehanchen.github.io/`**：只需将 `astro.config.mjs` 中的 `base: '/rehanchen-astro'` 改为 `base: '/'`。

## 本地开发与预览

```bash
npm install
npm run dev      # 启动本地实时预览
npm run build    # 构建静态产物至 dist/（自动校验所有文章字段）
```
