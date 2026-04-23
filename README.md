# 倾听网络 AI 自动化门户站

基于 Next.js App Router、TypeScript 和 Tailwind CSS 的企业 AI 自动化门户站。

## 当前状态

- 已完成 01-13 页面模块复刻与内容契约测试
- 已新增 `/system-preview`（14-18 内部验收板块）
- 已接入目标图、设计 token、页面契约、SEO 约束测试

## 验收与收录约束

- `/system-preview` 仅用于内部验收，不出现在主导航/页脚导航
- `/system-preview` 通过 `robots` 设置为 `index: false`、`follow: false`
- `sitemap` 显式排除 `/system-preview`
- 视觉对照清单：`docs/superpowers/reference/visual-diffs/2026-04-23/checklist.md`

## 本地开发

1. 安装依赖

```bash
npm install
```

2. 启动开发服务器

```bash
npm run dev
```

3. 运行当前最小校验

```bash
npm run test
```

4. 生产构建

```bash
npm run build
```

## 环境变量

复制 `.env.example` 为 `.env.local`，至少配置：

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`

## 部署

推荐部署到 Vercel：

1. 推送仓库到 Git 平台
2. 在 Vercel 导入项目
3. 配置环境变量
4. 触发 Preview / Production 部署

## 文档

- 设计规格：`docs/superpowers/specs/2026-04-23-portal-full-refactor-design.md`
- 实施计划：`docs/superpowers/plans/2026-04-23-portal-1to1-refactor.md`

