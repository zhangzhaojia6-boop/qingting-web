# Portal 1:1 Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 按 `docs/superpowers/reference/2026-04-23-target-board.png` 完成全站 01-18 模块的 1:1 复刻重构，并保持现有业务行为不变。

**Architecture:** 基于现有 Next.js App Router 结构，先锁定基准图契约与设计 token，再按页面簇重构（首页 → 解决方案/案例 → 行业/洞察/安全/方法论 → 联系/预约），最后新增 `/system-preview` 承载 14-18 内部验收资产。全程用数据契约测试 + SEO/路由测试 + 构建测试保证可执行性。

**Tech Stack:** Next.js 15 App Router, TypeScript, React 19, Tailwind CSS 4, Node assert tests (`tsx`/`node`), local content modules.

---

## Spec & Baseline

- Spec: `docs/superpowers/specs/2026-04-23-portal-full-refactor-design.md`
- Frozen target board: `docs/superpowers/reference/2026-04-23-target-board.png`
- SHA256: `ACBEF7945AF76BCEEB5F853CE12462A8AC3D0D899E5B09C27F074070D95E7F50`

## File Map (Locked Before Coding)

### Core shared layer

- Create: `content/target-board.ts`（冻结目标图与 01-18 模块映射契约）
- Create: `lib/design/tokens.ts`（全站颜色、字号、圆角、动效 token）
- Modify: `app/globals.css`（映射 token 与页面复刻样式）
- Modify: `components/ui/button.tsx`
- Modify: `components/ui/card.tsx`
- Modify: `components/ui/input.tsx`
- Modify: `components/ui/textarea.tsx`
- Modify: `components/layout/site-header.tsx`
- Modify: `components/layout/site-footer.tsx`
- Modify: `components/layout/page-shell.tsx`

### Home + conversion modules (01-04)

- Create: `components/sections/info-architecture-board.tsx`
- Create: `components/sections/conversion-funnel-board.tsx`
- Modify: `components/sections/hero-flow-visual.tsx`
- Modify: `app/(marketing)/page.tsx`
- Modify: `content/home.ts`

### Solutions / Case Studies (05-08)

- Create: `components/sections/solution-detail-board.tsx`
- Create: `components/sections/case-detail-board.tsx`
- Modify: `components/sections/solution-grid.tsx`
- Modify: `components/sections/case-study-grid.tsx`
- Modify: `app/(marketing)/solutions/page.tsx`
- Modify: `app/(marketing)/solutions/[slug]/page.tsx`
- Modify: `app/(marketing)/case-studies/page.tsx`
- Modify: `app/(marketing)/case-studies/[slug]/page.tsx`
- Modify: `content/solutions.ts`
- Modify: `content/case-studies.ts`
- Modify: `types/content.ts`

### Industries / Insights / Security / Methodology (09-12)

- Create: `components/sections/industry-icon-board.tsx`
- Create: `components/sections/insight-list-board.tsx`
- Create: `components/sections/security-governance-board.tsx`
- Create: `components/sections/methodology-flow-board.tsx`
- Modify: `app/(marketing)/industries/page.tsx`
- Modify: `app/(marketing)/insights/page.tsx`
- Modify: `app/(marketing)/security/page.tsx`
- Modify: `app/(marketing)/methodology/page.tsx`
- Modify: `content/industries.ts`
- Modify: `content/insights.ts`
- Modify: `content/security.ts`
- Modify: `content/methodology.ts`
- Modify: `types/content.ts`

### Contact / Book + System Preview (13-18)

- Create: `content/system-preview.ts`
- Create: `components/sections/system/design-tokens-board.tsx`
- Create: `components/sections/system/component-states-board.tsx`
- Create: `components/sections/system/motion-storyboard-board.tsx`
- Create: `components/sections/system/responsive-board.tsx`
- Create: `components/sections/system/system-overview-board.tsx`
- Create: `app/(marketing)/system-preview/page.tsx`
- Modify: `app/(marketing)/contact/page.tsx`
- Modify: `app/(marketing)/book/page.tsx`
- Modify: `components/sections/contact-form.tsx`
- Modify: `lib/seo/routes.ts`（显式保证 `/system-preview` 不进 sitemap）
- Modify: `content/navigation.ts`（显式保证 `/system-preview` 不进主导航与页脚导航）

### Tests and test runner wiring

- Create: `tests/content/target-board-contract.test.ts`
- Create: `tests/content/design-token-contract.test.ts`
- Create: `tests/content/home-module-contract.test.ts`
- Create: `tests/content/solutions-case-contract.test.ts`
- Create: `tests/content/secondary-pages-contract.test.ts`
- Create: `tests/content/system-preview-contract.test.ts`
- Create: `tests/seo/system-preview-indexing.test.ts`
- Modify: `package.json`（把新增测试接入 `npm test`）

### Docs and handoff

- Modify: `README.md`
- Create: `docs/superpowers/reference/visual-diffs/2026-04-23/checklist.md`

---

### Task 1: Freeze Board Contract And Test Harness

**Files:**
- Create: `content/target-board.ts`
- Modify: `content/home.ts`
- Create: `tests/content/target-board-contract.test.ts`
- Modify: `package.json`
- Test Input: `docs/superpowers/reference/2026-04-23-target-board.png`

- [ ] **Step 1: Write the failing contract test**

```ts
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import * as home from "../../content/home";

const image = readFileSync("docs/superpowers/reference/2026-04-23-target-board.png");
const hash = createHash("sha256").update(image).digest("hex").toUpperCase();

assert.equal(hash, "ACBEF7945AF76BCEEB5F853CE12462A8AC3D0D899E5B09C27F074070D95E7F50");
assert.equal("homeBoardModules" in home, true);
const ids = (home as any).homeBoardModules.map((m: { id: string }) => m.id);
assert.deepEqual(ids, ["01", "02", "03", "04"]);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `tsx tests/content/target-board-contract.test.ts`  
Expected: FAIL（当前 `content/home.ts` 尚未提供 `homeBoardModules` 契约）。

- [ ] **Step 3: Implement board manifest and home contract data**

Create `content/target-board.ts` and add `homeBoardModules` into `content/home.ts`:

```ts
export const targetBoardManifest = {
  modules: [
    { id: "01", name: "首页主视觉" },
    { id: "02", name: "信息架构总览" },
    { id: "03", name: "转化漏斗总览" },
    { id: "04", name: "首页桌面端+移动端" },
    // ... keep through "18"
  ],
} as const;

export const homeBoardModules = [
  { id: "01", route: "/" },
  { id: "02", route: "/" },
  { id: "03", route: "/" },
  { id: "04", route: "/" },
] as const;
```

- [ ] **Step 4: Wire the new test into the test script**

```json
{
  "scripts": {
    "test": "... && tsx tests/content/target-board-contract.test.ts && ..."
  }
}
```

- [ ] **Step 5: Re-run the targeted test**

Run: `tsx tests/content/target-board-contract.test.ts`  
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add content/target-board.ts content/home.ts tests/content/target-board-contract.test.ts package.json
git commit -m "test: 锁定目标图基准与哈希契约"
```

### Task 2: Build Design Tokens Baseline (14/15 foundation)

**Files:**
- Create: `lib/design/tokens.ts`
- Modify: `app/globals.css`
- Modify: `components/ui/button.tsx`
- Modify: `components/ui/card.tsx`
- Modify: `components/ui/input.tsx`
- Modify: `components/ui/textarea.tsx`
- Modify: `components/layout/site-header.tsx`
- Modify: `components/layout/site-footer.tsx`
- Modify: `components/layout/page-shell.tsx`
- Create: `tests/content/design-token-contract.test.ts`
- Modify: `package.json`

- [ ] **Step 1: Write the failing token contract test**

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync("app/globals.css", "utf8");
assert.equal(css.includes("--portal-color-brand-primary"), true);
assert.equal(css.includes("--portal-radius-base"), true);
assert.equal(css.includes("--portal-motion-enter-ms"), true);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `tsx tests/content/design-token-contract.test.ts`  
Expected: FAIL（现有样式尚未暴露复刻 token 变量）。

- [ ] **Step 3: Implement minimal token source and CSS mapping**

```ts
export const portalTokens = {
  color: { brand: { primary: "#2563EB" } },
  radius: { base: "14px" },
  motion: { enter: { durationMs: 280 } },
} as const;
```

- [ ] **Step 4: Re-run token test**

Run: `tsx tests/content/design-token-contract.test.ts`  
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add lib/design/tokens.ts app/globals.css components/ui components/layout/site-header.tsx components/layout/site-footer.tsx components/layout/page-shell.tsx tests/content/design-token-contract.test.ts package.json
git commit -m "feat: 建立1比1复刻设计token基线"
```

### Task 3: Rebuild Homepage Modules 01-04

**Files:**
- Create: `components/sections/info-architecture-board.tsx`
- Create: `components/sections/conversion-funnel-board.tsx`
- Modify: `components/sections/hero-flow-visual.tsx`
- Modify: `app/(marketing)/page.tsx`
- Modify: `content/home.ts`
- Create: `tests/content/home-module-contract.test.ts`
- Modify: `package.json`

- [ ] **Step 1: Write failing home-module contract**

```ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync("app/(marketing)/page.tsx", "utf8");
assert.equal(source.includes("InfoArchitectureBoard"), true);
assert.equal(source.includes("ConversionFunnelBoard"), true);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `tsx tests/content/home-module-contract.test.ts`  
Expected: FAIL（首页尚未接入 02/03 复刻模块组件）。

- [ ] **Step 3: Implement minimal module data + section components**

```tsx
<section aria-label="信息架构总览">
  <InfoArchitectureBoard items={homeBoardModules02} />
</section>
```

- [ ] **Step 4: Re-run targeted test and build**

Run:
```bash
tsx tests/content/home-module-contract.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/(marketing)/page.tsx components/sections/info-architecture-board.tsx components/sections/conversion-funnel-board.tsx components/sections/hero-flow-visual.tsx content/home.ts tests/content/home-module-contract.test.ts package.json
git commit -m "feat: 复刻首页01到04核心模块"
```

### Task 4: Rebuild Solutions And Case Studies 05-08

**Files:**
- Create: `components/sections/solution-detail-board.tsx`
- Create: `components/sections/case-detail-board.tsx`
- Modify: `components/sections/solution-grid.tsx`
- Modify: `components/sections/case-study-grid.tsx`
- Modify: `app/(marketing)/solutions/page.tsx`
- Modify: `app/(marketing)/solutions/[slug]/page.tsx`
- Modify: `app/(marketing)/case-studies/page.tsx`
- Modify: `app/(marketing)/case-studies/[slug]/page.tsx`
- Modify: `content/solutions.ts`
- Modify: `content/case-studies.ts`
- Modify: `types/content.ts`
- Create: `tests/content/solutions-case-contract.test.ts`
- Modify: `package.json`

**SolutionDetailContract (for `/solutions/[slug]`):**

1. `problemSummary: string`（必填，非空）
2. `approachSummary: string`（必填，非空）
3. `outcomes: string[]`（必填，最少 3 项，展示顺序固定为列表顺序）
4. `governanceControls: string[]`（必填，最少 2 项）
5. 空值策略：任一必填字段缺失即测试失败，不允许在页面层静默兜底。

**CaseDetailContract (for `/case-studies/[slug]`):**

1. `challenge: string` 映射“问题”（必填，非空）
2. `solution: string` 映射“方案”（必填，非空）
3. `results` 映射“结果”（最少 3 项）
4. `governance` 映射“治理”（最少 2 项）
5. 空值策略：任一字段缺失即测试失败，不允许页面层静默兜底。

- [ ] **Step 1: Write failing solutions/cases contract test**

```ts
import assert from "node:assert/strict";
import { solutions } from "../../content/solutions";
import { caseStudies } from "../../content/case-studies";

assert.equal(solutions.every((s) => Boolean(s.problemSummary)), true);
assert.equal(solutions.every((s) => Boolean(s.approachSummary)), true);
assert.equal(solutions.every((s) => s.outcomes.length >= 3), true);
assert.equal(solutions.every((s) => s.governanceControls.length >= 2), true);
assert.equal(caseStudies.every((c) => Boolean(c.challenge)), true);
assert.equal(caseStudies.every((c) => Boolean(c.solution)), true);
assert.equal(caseStudies.every((c) => c.results.length >= 3), true);
assert.equal(caseStudies.every((c) => c.governance.length >= 2), true);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `tsx tests/content/solutions-case-contract.test.ts`  
Expected: FAIL（`Solution` 尚无 `problemSummary/approachSummary/governanceControls` 字段）。

- [ ] **Step 3: Lock detail-page data model first**

```ts
export type Solution = {
  slug: string;
  titleZh: string;
  titleEn: string;
  problemSummary: string; // 问题
  approachSummary: string; // 方案
  outcomes: string[]; // 结果
  governanceControls: string[]; // 治理
  integrations: string[];
  ctaLabel: string;
  featured: boolean;
};
```

- [ ] **Step 4: Implement page and data refactor**

```tsx
<SolutionDetailBoard
  problem={solution.problemSummary}
  approach={solution.approachSummary}
  outcomes={solution.outcomes}
  governance={solution.governanceControls}
/>
```

- [ ] **Step 5: Re-run targeted tests + build**

Run:
```bash
tsx tests/content/solutions-case-contract.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add app/(marketing)/solutions app/(marketing)/case-studies components/sections/solution-detail-board.tsx components/sections/case-detail-board.tsx components/sections/solution-grid.tsx components/sections/case-study-grid.tsx content/solutions.ts content/case-studies.ts types/content.ts tests/content/solutions-case-contract.test.ts package.json
git commit -m "feat: 复刻解决方案与案例05到08模块"
```

### Task 5: Rebuild Industries / Insights / Security / Methodology 09-12

**Files:**
- Create: `components/sections/industry-icon-board.tsx`
- Create: `components/sections/insight-list-board.tsx`
- Create: `components/sections/security-governance-board.tsx`
- Create: `components/sections/methodology-flow-board.tsx`
- Modify: `app/(marketing)/industries/page.tsx`
- Modify: `app/(marketing)/insights/page.tsx`
- Modify: `app/(marketing)/security/page.tsx`
- Modify: `app/(marketing)/methodology/page.tsx`
- Modify: `content/industries.ts`
- Modify: `content/insights.ts`
- Modify: `content/security.ts`
- Modify: `content/methodology.ts`
- Modify: `types/content.ts`
- Create: `tests/content/secondary-pages-contract.test.ts`
- Modify: `package.json`

- [ ] **Step 1: Write failing secondary-page contract test**

```ts
import assert from "node:assert/strict";
import { industries } from "../../content/industries";
import { insights } from "../../content/insights";
import { methodologySteps } from "../../content/methodology";
import { governancePillars } from "../../content/security";

assert.equal(methodologySteps.length, 5);
assert.equal(industries.every((item) => Boolean(item.iconKey)), true);
assert.equal(insights.every((item) => Boolean(item.coverImage)), true);
assert.equal(governancePillars.every((item) => item.controls.length >= 2), true);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `tsx tests/content/secondary-pages-contract.test.ts`  
Expected: FAIL（`iconKey/coverImage/controls` 等新契约字段尚未建立）。

- [ ] **Step 3: Implement four board components + page wiring**

```tsx
<MethodologyFlowBoard steps={methodologySteps} />
<SecurityGovernanceBoard pillars={governancePillars} />
```

- [ ] **Step 4: Re-run targeted test + build**

Run:
```bash
tsx tests/content/secondary-pages-contract.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/(marketing)/industries app/(marketing)/insights app/(marketing)/security app/(marketing)/methodology components/sections/industry-icon-board.tsx components/sections/insight-list-board.tsx components/sections/security-governance-board.tsx components/sections/methodology-flow-board.tsx content/industries.ts content/insights.ts content/security.ts content/methodology.ts types/content.ts tests/content/secondary-pages-contract.test.ts package.json
git commit -m "feat: 复刻行业洞察治理方法论09到12模块"
```

### Task 6: Rebuild Contact/Book And Add `/system-preview` 13-18

**Files:**
- Create: `content/system-preview.ts`
- Create: `components/sections/system/design-tokens-board.tsx`
- Create: `components/sections/system/component-states-board.tsx`
- Create: `components/sections/system/motion-storyboard-board.tsx`
- Create: `components/sections/system/responsive-board.tsx`
- Create: `components/sections/system/system-overview-board.tsx`
- Create: `app/(marketing)/system-preview/page.tsx`
- Modify: `app/(marketing)/contact/page.tsx`
- Modify: `app/(marketing)/book/page.tsx`
- Modify: `components/sections/contact-form.tsx`
- Create: `tests/content/system-preview-contract.test.ts`
- Create: `tests/seo/system-preview-indexing.test.ts`
- Modify: `lib/seo/routes.ts`
- Modify: `content/navigation.ts`
- Modify: `package.json`

- [ ] **Step 1: Write failing system-preview/contact-book contract tests**

```ts
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { buildSitemapEntries } from "../../lib/seo/routes";
import { primaryNavigation, footerNavigation } from "../../content/navigation";

const urls = buildSitemapEntries({ solutions: [], industries: [], caseStudies: [], insights: [] }).map((x) => x.url);
assert.equal(urls.some((url) => url.endsWith("/system-preview")), false);
assert.equal(primaryNavigation.some((item) => item.href === "/system-preview"), false);
assert.equal(footerNavigation.some((item) => item.href === "/system-preview"), false);
assert.equal(existsSync("app/(marketing)/system-preview/page.tsx"), true);
const source = readFileSync("app/(marketing)/system-preview/page.tsx", "utf8");
assert.equal(source.includes("index: false"), true);
assert.equal(source.includes("follow: false"), true);
assert.equal(source.includes("DesignTokensBoard"), true);
assert.equal(source.includes("ComponentStatesBoard"), true);
assert.equal(source.includes("MotionStoryboardBoard"), true);
assert.equal(source.includes("ResponsiveBoard"), true);
assert.equal(source.includes("SystemOverviewBoard"), true);

const contactSource = readFileSync("app/(marketing)/contact/page.tsx", "utf8");
const bookSource = readFileSync("app/(marketing)/book/page.tsx", "utf8");
assert.equal(contactSource.includes("ContactForm"), true);
assert.equal(bookSource.includes("ContactForm"), true);
```

- [ ] **Step 2: Run test to verify it fails**

Run:
```bash
tsx tests/seo/system-preview-indexing.test.ts
tsx tests/content/system-preview-contract.test.ts
```
Expected: FAIL（当前尚无 `/system-preview` 页面与 14-18 组件接线，contact/book 也未按新契约改造）。

- [ ] **Step 3: Implement page + noindex metadata + sitemap guard**

```ts
export const metadata = {
  title: "System Preview",
  robots: { index: false, follow: false },
};
```

- [ ] **Step 4: Re-run targeted test + build**

Run:
```bash
tsx tests/seo/system-preview-indexing.test.ts
tsx tests/content/system-preview-contract.test.ts
npm run build
```
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/(marketing)/system-preview components/sections/system content/system-preview.ts content/navigation.ts app/(marketing)/contact/page.tsx app/(marketing)/book/page.tsx components/sections/contact-form.tsx lib/seo/routes.ts tests/seo/system-preview-indexing.test.ts tests/content/system-preview-contract.test.ts package.json
git commit -m "feat: 复刻联系预约与系统预览13到18模块"
```

### Task 7: Responsive + Motion QA (Spec DoD Visual Gate)

**Files:**
- Modify: `app/globals.css`
- Modify: `components/sections/hero-flow-visual.tsx`
- Modify: `components/sections/info-architecture-board.tsx`
- Modify: `components/sections/conversion-funnel-board.tsx`
- Modify: `components/sections/solution-grid.tsx`
- Modify: `components/sections/case-study-grid.tsx`
- Modify: `components/sections/methodology-flow-board.tsx`
- Modify: `components/sections/security-governance-board.tsx`
- Modify: `components/sections/contact-form.tsx`
- Create: `docs/superpowers/reference/visual-diffs/2026-04-23/`
- Create: `docs/superpowers/reference/visual-diffs/2026-04-23/checklist.md`

- [ ] **Step 1: Create visual checklist file (failing gate placeholder)**

```md
# Visual Checklist
## Output Directory
`docs/superpowers/reference/visual-diffs/2026-04-23/`

## Naming Rule
`<route-key>-<breakpoint>.png`

## Required Routes
- home
- solutions
- solution-detail
- case-studies
- case-detail
- industries
- insights
- security
- methodology
- contact
- book
- system-preview

## Required Breakpoints
- desktop-1440
- tablet-1024
- mobile-390

## Module Mapping (for human comparison)
- home -> 01,02,03,04
- solutions -> 05
- solution-detail -> 06
- case-studies -> 07
- case-detail -> 08
- industries -> 09
- insights -> 10
- security -> 11
- methodology -> 12
- contact/book -> 13
- system-preview -> 14,15,16,17,18

## Tolerance Log Columns
- file
- moduleRef
- spacingDeltaPx (<=8)
- headingSizeDeltaPx (<=2)
- reviewer
- status
```

- [ ] **Step 2: Start local server for screenshot capture**

Run:
```bash
npm run dev -- --hostname 0.0.0.0 --port 3000
```
Expected: dev server running at `http://localhost:3000`.

- [ ] **Step 3: Capture required screenshots into target directory**

Use in-app browser screenshot capture and save files strictly as:
- `<route-key>-desktop-1440.png`
- `<route-key>-tablet-1024.png`
- `<route-key>-mobile-390.png`
Route key mapping for detail pages:
- `solution-detail` uses `/solutions/sales-automation`
- `case-detail` uses `/case-studies/education-service-ops`

- [ ] **Step 4: Fill tolerance log in checklist.md**

For each screenshot, record:
- `spacingDeltaPx`
- `headingSizeDeltaPx`
- `status` (`pass` / `needs-fix`)

- [ ] **Step 5: Apply responsive and motion polish**

```css
@media (max-width: 1024px) { /* 17 对应布局规则 */ }
```

- [ ] **Step 6: Re-run build and complete checklist evidence**

Run:
```bash
npm run build
```
Expected: PASS，并完成 checklist 勾选。

- [ ] **Step 7: Commit**

```bash
git add app/globals.css components/sections/hero-flow-visual.tsx components/sections/info-architecture-board.tsx components/sections/conversion-funnel-board.tsx components/sections/solution-grid.tsx components/sections/case-study-grid.tsx components/sections/methodology-flow-board.tsx components/sections/security-governance-board.tsx components/sections/contact-form.tsx docs/superpowers/reference/visual-diffs/2026-04-23
git commit -m "refactor: 完成响应式与动效验收收口"
```

### Task 8: Final Verification And Handoff

**Files:**
- Modify: `README.md`（新增 `/system-preview` 验收说明）

- [ ] **Step 1: Run full test suite**

Run:
```bash
npm test
```
Expected: PASS（含新增 contract tests）。

- [ ] **Step 2: Run typecheck**

Run:
```bash
npx tsc --noEmit
```
Expected: PASS.

- [ ] **Step 3: Run production build**

Run:
```bash
npm run build
```
Expected: PASS.

- [ ] **Step 4: Validate against spec checkpoints and visual checklist**

逐条核对：
- 01-13 页面结构与目标图一致
- `/system-preview` 承载 14-18
- `/system-preview` 不进导航和 sitemap，且 noindex
- `docs/superpowers/reference/visual-diffs/2026-04-23/checklist.md` 已完整记录容差判定

- [ ] **Step 5: Commit**

```bash
git add README.md
git commit -m "docs: 更新1比1复刻验收与运行说明"
```

---

## Execution Notes

- 执行本计划时，优先使用 `@superpowers:subagent-driven-development`。
- 若采用本线程串行执行，使用 `@superpowers:executing-plans` 并在每个 Task 完成后做 checkpoint。
- 若发现 spec 与实现现实冲突，先回写 spec 再继续编码，避免“代码与规范漂移”。
