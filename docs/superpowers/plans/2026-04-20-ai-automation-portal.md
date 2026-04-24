# AI Automation Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready first version of the Qingtang Network AI automation marketing portal with strong brand presentation, clear conversion paths, and reusable content-driven architecture.

**Architecture:** Use Next.js App Router with a marketing route group, local structured content files, reusable section components, and a light motion layer that respects reduced motion. Prioritize homepage, solutions, case studies, methodology, and lead capture flows while leaving real CMS and CRM integrations for a later phase.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Zod, local content modules, Jest or Vitest-compatible unit tests, Route Handlers, Vercel deployment files.

---

### Task 1: Bootstrap The Project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `README.md`
- Create: `.env.example`
- Create: `vercel.json`

- [ ] **Step 1: Write the failing scaffold expectation**

Create a test or simple verification note that the app should build and expose the homepage route with Next.js App Router structure.

- [ ] **Step 2: Run the initial verification**

Run: `npm run build`
Expected: FAIL because the Next.js project has not been initialized yet.

- [ ] **Step 3: Add the minimal project scaffold**

Initialize the Next.js, TypeScript, and Tailwind project files with the smallest production-ready setup.

- [ ] **Step 4: Run the build again**

Run: `npm run build`
Expected: PASS or fail only on the next missing feature layer.

- [ ] **Step 5: Commit**

Run:
```bash
git add .
git commit -m "feat: 初始化营销站项目骨架"
```

### Task 2: Add Design Tokens And Core UI

**Files:**
- Modify: `app/globals.css`
- Create: `components/ui/button.tsx`
- Create: `components/ui/card.tsx`
- Create: `components/ui/badge.tsx`
- Create: `components/ui/input.tsx`
- Create: `components/ui/textarea.tsx`
- Create: `components/ui/container.tsx`
- Create: `components/ui/section.tsx`

- [ ] **Step 1: Write the failing visual contract**

Add a small test or render check that requires core UI primitives and theme tokens to exist.

- [ ] **Step 2: Run the targeted test**

Run: `npm run test -- ui`
Expected: FAIL because the primitives do not exist yet.

- [ ] **Step 3: Implement the minimal token system and UI primitives**

Add color tokens, typography rules, spacing, borders, and the core components used across pages.

- [ ] **Step 4: Verify the UI layer**

Run: `npm run build`
Expected: PASS with the new primitives wired into the app.

- [ ] **Step 5: Commit**

Run:
```bash
git add app/globals.css components/ui
git commit -m "feat: 建立设计 token 与基础 UI 组件"
```

### Task 3: Create Content Types And Lookup Utilities

**Files:**
- Create: `types/content.ts`
- Create: `content/site.ts`
- Create: `content/navigation.ts`
- Create: `content/solutions.ts`
- Create: `content/industries.ts`
- Create: `content/case-studies.ts`
- Create: `content/insights.ts`
- Create: `lib/content/solutions.ts`
- Create: `lib/content/industries.ts`
- Create: `lib/content/case-studies.ts`
- Create: `lib/content/insights.ts`
- Create: `tests/content/slug-lookups.test.ts`

- [ ] **Step 1: Write the failing content lookup tests**

Add tests for valid slug lookup, invalid slug lookup, featured content filters, and list ordering.

- [ ] **Step 2: Run the content tests**

Run: `npm run test -- tests/content/slug-lookups.test.ts`
Expected: FAIL because the content modules and helpers do not exist yet.

- [ ] **Step 3: Implement the content types, sample data, and lookup helpers**

Add the local content data files and utilities for retrieving lists and entries by slug.

- [ ] **Step 4: Re-run the content tests**

Run: `npm run test -- tests/content/slug-lookups.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

Run:
```bash
git add types content lib/content tests/content
git commit -m "feat: 添加本地内容数据层与 slug 工具"
```

### Task 4: Build The Shared Layout And Navigation

**Files:**
- Create: `components/layout/site-header.tsx`
- Create: `components/layout/site-footer.tsx`
- Create: `components/layout/page-shell.tsx`
- Create: `components/layout/breadcrumbs.tsx`
- Modify: `app/layout.tsx`
- Create: `app/(marketing)/layout.tsx`

- [ ] **Step 1: Write the failing navigation expectation**

Add a route-level test or render assertion requiring a shared header, footer, and navigation links.

- [ ] **Step 2: Run the navigation verification**

Run: `npm run test -- layout`
Expected: FAIL because the shared layout components are missing.

- [ ] **Step 3: Implement the shared layout**

Add the site header, footer, page shell, and marketing layout wiring.

- [ ] **Step 4: Verify shared navigation across routes**

Run: `npm run build`
Expected: PASS with layout components integrated.

- [ ] **Step 5: Commit**

Run:
```bash
git add components/layout app/layout.tsx app/(marketing)/layout.tsx
git commit -m "feat: 搭建全站布局与导航框架"
```

### Task 5: Implement The Homepage And Motion Foundation

**Files:**
- Create: `components/motion/reveal.tsx`
- Create: `components/motion/stagger-group.tsx`
- Create: `components/motion/parallax-layer.tsx`
- Create: `components/motion/metric-counter.tsx`
- Create: `components/sections/home-hero.tsx`
- Create: `components/sections/problem-cards.tsx`
- Create: `components/sections/metric-grid.tsx`
- Create: `components/sections/solution-matrix.tsx`
- Create: `components/sections/methodology-timeline.tsx`
- Create: `components/sections/case-preview.tsx`
- Create: `components/sections/governance-grid.tsx`
- Create: `components/sections/faq-accordion.tsx`
- Create: `components/sections/cta-banner.tsx`
- Create: `app/(marketing)/page.tsx`

- [ ] **Step 1: Write the failing homepage expectation**

Add tests or route assertions for homepage sections, CTA presence, and reduced-motion-safe rendering.

- [ ] **Step 2: Run the homepage tests**

Run: `npm run test -- homepage`
Expected: FAIL because the homepage sections do not exist yet.

- [ ] **Step 3: Implement the homepage and motion wrappers**

Build the homepage sections and the shared motion wrappers with graceful reduced-motion fallbacks.

- [ ] **Step 4: Verify homepage behavior**

Run: `npm run build`
Expected: PASS with homepage sections rendered.

- [ ] **Step 5: Commit**

Run:
```bash
git add components/motion components/sections app/(marketing)/page.tsx
git commit -m "feat: 完成首页与动效基座"
```

### Task 6: Implement Solutions And Case Studies

**Files:**
- Create: `app/(marketing)/solutions/page.tsx`
- Create: `app/(marketing)/solutions/[slug]/page.tsx`
- Create: `app/(marketing)/case-studies/page.tsx`
- Create: `app/(marketing)/case-studies/[slug]/page.tsx`
- Create: `tests/routes/solutions.test.ts`
- Create: `tests/routes/case-studies.test.ts`

- [ ] **Step 1: Write the failing route data tests**

Add tests for rendering detail pages from slug data and handling missing entries.

- [ ] **Step 2: Run the route tests**

Run: `npm run test -- tests/routes/solutions.test.ts tests/routes/case-studies.test.ts`
Expected: FAIL because the routes are not implemented yet.

- [ ] **Step 3: Implement the routes**

Build list and detail pages for solutions and case studies using shared section components and content helpers.

- [ ] **Step 4: Re-run route tests**

Run: `npm run test -- tests/routes/solutions.test.ts tests/routes/case-studies.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

Run:
```bash
git add app/(marketing)/solutions app/(marketing)/case-studies tests/routes
git commit -m "feat: 完成解决方案与案例页面"
```

### Task 7: Implement Methodology, Security, About, Insights, And Industries

**Files:**
- Create: `app/(marketing)/methodology/page.tsx`
- Create: `app/(marketing)/security/page.tsx`
- Create: `app/(marketing)/about/page.tsx`
- Create: `app/(marketing)/insights/page.tsx`
- Create: `app/(marketing)/insights/[slug]/page.tsx`
- Create: `app/(marketing)/industries/page.tsx`
- Create: `app/(marketing)/industries/[slug]/page.tsx`

- [ ] **Step 1: Write the failing route presence checks**

Add route-level assertions requiring each marketing page to render content and CTA anchors.

- [ ] **Step 2: Run the route presence checks**

Run: `npm run test -- marketing-secondary`
Expected: FAIL because the pages do not exist yet.

- [ ] **Step 3: Implement the secondary marketing pages**

Create the methodology, security, about, insights, and industries pages using the content model and shared layouts.

- [ ] **Step 4: Verify route coverage**

Run: `npm run build`
Expected: PASS with all secondary routes reachable.

- [ ] **Step 5: Commit**

Run:
```bash
git add app/(marketing)/methodology app/(marketing)/security app/(marketing)/about app/(marketing)/insights app/(marketing)/industries
git commit -m "feat: 补齐方法论与支撑内容页面"
```

### Task 8: Implement Contact And Booking Flows

**Files:**
- Create: `types/forms.ts`
- Create: `lib/forms/contact-schema.ts`
- Create: `lib/forms/book-schema.ts`
- Create: `lib/forms/utm.ts`
- Create: `components/sections/contact-form.tsx`
- Create: `app/(marketing)/contact/page.tsx`
- Create: `app/(marketing)/book/page.tsx`
- Create: `app/api/contact/route.ts`
- Create: `app/api/book/route.ts`
- Create: `tests/forms/contact-schema.test.ts`
- Create: `tests/forms/book-schema.test.ts`

- [ ] **Step 1: Write the failing form tests**

Add tests for invalid inputs, valid inputs, and UTM extraction behavior.

- [ ] **Step 2: Run the form tests**

Run: `npm run test -- tests/forms/contact-schema.test.ts tests/forms/book-schema.test.ts`
Expected: FAIL because the schemas and handlers do not exist yet.

- [ ] **Step 3: Implement schemas, form UI, and route handlers**

Add Zod schemas, client-side form shell, and simple server handlers returning success and validation errors.

- [ ] **Step 4: Re-run the form tests and build**

Run:
```bash
npm run test -- tests/forms/contact-schema.test.ts tests/forms/book-schema.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 5: Commit**

Run:
```bash
git add types/forms.ts lib/forms components/sections/contact-form.tsx app/(marketing)/contact app/(marketing)/book app/api tests/forms
git commit -m "feat: 完成联系与预约表单流程"
```

### Task 9: Add Metadata, JSON-LD, And Deployment Support

**Files:**
- Create: `types/seo.ts`
- Create: `lib/seo/metadata.ts`
- Create: `lib/seo/jsonld.ts`
- Create: `lib/seo/breadcrumbs.ts`
- Create: `app/robots.ts`
- Create: `app/sitemap.ts`
- Create: `app/opengraph-image.tsx`
- Create: `tests/seo/metadata.test.ts`

- [ ] **Step 1: Write the failing SEO tests**

Add tests for metadata builders, breadcrumb builders, and JSON-LD output structure.

- [ ] **Step 2: Run the SEO tests**

Run: `npm run test -- tests/seo/metadata.test.ts`
Expected: FAIL because the SEO utilities do not exist yet.

- [ ] **Step 3: Implement SEO helpers and framework files**

Add metadata helpers, JSON-LD builders, robots, sitemap, and OG image placeholder generation.

- [ ] **Step 4: Verify SEO integration**

Run:
```bash
npm run test -- tests/seo/metadata.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 5: Commit**

Run:
```bash
git add types/seo.ts lib/seo app/robots.ts app/sitemap.ts app/opengraph-image.tsx tests/seo
git commit -m "feat: 添加 SEO 与部署支持文件"
```

### Task 10: Final Verification And Documentation

**Files:**
- Modify: `README.md`
- Modify: `.env.example`
- Modify: `vercel.json`

- [ ] **Step 1: Update documentation**

Document installation, development, content maintenance, placeholder integrations, and Vercel deployment steps.

- [ ] **Step 2: Run the full verification suite**

Run:
```bash
npm run test
npm run build
```
Expected: PASS.

- [ ] **Step 3: Run lint if configured**

Run: `npm run lint`
Expected: PASS, or document clearly if lint is not configured yet.

- [ ] **Step 4: Review against the spec**

Verify the implemented pages, content model, CTA flow, reduced-motion behavior, and non-goals against `docs/superpowers/specs/2026-04-20-ai-automation-portal-design.md`.

- [ ] **Step 5: Commit**

Run:
```bash
git add README.md .env.example vercel.json
git commit -m "docs: 完善门户站运行与部署说明"
```
