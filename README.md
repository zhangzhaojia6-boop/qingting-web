# 倾听网络 AI 自动化门户站

基于 Next.js App Router、TypeScript 和 Tailwind CSS 的企业 AI 自动化门户站。

## 当前状态

- 已完成首轮信息架构、设计规格和实施计划文档
- 已建立 Next.js 项目骨架与营销路由占位
- 下一步将继续补全设计 tokens、内容数据层和首页模块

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

- 设计规格：`docs/superpowers/specs/2026-04-20-ai-automation-portal-design.md`
- 实施计划：`docs/superpowers/plans/2026-04-20-ai-automation-portal.md`

