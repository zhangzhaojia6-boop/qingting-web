# Codex 1:1 复刻宣传门户执行稿

## 你这张图实际包含的画板

1. 01 首页 Hero
2. 02 企业 AI 自动化门户 / 信息架构总览
3. 03 转化漏斗总览
4. 04 首页桌面端 + 移动端
5. 05 解决方案页
6. 06 解决方案详情页
7. 07 案例页
8. 08 案例详情页
9. 09 行业页
10. 10 洞察页
11. 11 安全与治理页
12. 12 方法论页
13. 13 联系 / 预约页
14. 14 设计系统总览
15. 15 组件状态总览
16. 16 动效分镜
17. 17 响应式适配
18. 18 系统产品全景图

## 正确顺序

不要让 Codex 一次性“照图生成整站”。

先做：
- 14 设计系统
- 15 组件状态
- 16 动效
- 17 响应式

再做：
- 01 首页 Hero
- 02~13 业务页面
- 18 产品全景图

## 建议目录

```text
/public/reference/portal-board.png
/public/reference/artboards/01.png
/public/reference/artboards/02.png
...
/public/reference/artboards/18.png

/docs/page-map.md
/docs/design-tokens.md
/docs/component-inventory.md
/docs/motion-spec.md
/docs/text-lock.md
/docs/unknowns.md

/tests/visual/home.spec.ts
/AGENTS.md
```

## AGENTS.md 模板

```md
# Project goal

Rebuild the uploaded industrial AI marketing portal as a high-fidelity web portal.
Treat the reference images in `/public/reference/` as the source of truth.

## Non-negotiables

- Do not redesign, simplify, or improvise.
- Match layout hierarchy, spacing rhythm, card structure, border weight, radius, shadows, icon stroke style, chart style, and motion tone.
- Desktop first. Then tablet and mobile based on artboard 17.
- Use Chinese copy exactly where it is legible.
- If any text from the image is unreadable, mark it as `TODO_UNREADABLE_xx` instead of inventing copy.
- Prioritize visual fidelity before data integration.
- Use reusable components. Avoid duplicated section markup.
- Prefer static SVG, CSS, and local assets for charts and illustrations before wiring live APIs.

## Required workflow

1. Read all files in `/public/reference/` and `/docs/`.
2. First output/update specs in `/docs/` before large UI changes.
3. Implement in small focused batches.
4. After every batch:
   - run lint
   - run build
   - generate screenshots at desktop/tablet/mobile
   - compare against reference
   - list remaining visual gaps
5. Fix the highest-impact mismatches first.

## Build order

1. design tokens
2. shared layout shell
3. shared components
4. home hero
5. remaining sections/pages
6. motion
7. responsive behavior
8. screenshot QA

## Tech constraints

- Use Next.js + TypeScript.
- Use Tailwind or CSS variables for tokens.
- Use SVG or CSS for charts, dividers, and iconography where practical.
- Avoid adding heavy UI libraries unless necessary.
- Keep code easy to hand off and maintain.

## Definition of done

The result should feel like the same design system as the reference board, not “inspired by” it.
```

## 首轮 Prompt：先反向拆设计，不要急着写整站

```text
请读取以下参考资料：
- /public/reference/portal-board.png
- /public/reference/artboards/*.png

第一轮先不要做整站业务逻辑，先完成“反向设计文档”：
1. 生成 /docs/page-map.md
   - 列出 01~18 每个画板的用途、模块、视觉层级、信息结构
2. 生成 /docs/design-tokens.md
   - 提取颜色、字号层级、间距节奏、圆角、边框、阴影、按钮风格、卡片风格
3. 生成 /docs/component-inventory.md
   - 提取所有可复用组件：hero、tabs、metric cards、case cards、industry icon grid、security panel、step flow、contact form、charts、responsive previews
4. 生成 /docs/motion-spec.md
   - 提取 16 号画板里的动效语言
5. 生成 /docs/text-lock.md
   - 锁定所有可识别中文文案
6. 生成 /docs/unknowns.md
   - 列出图片中无法准确识别的细节，禁止自行脑补

输出完成后，不要大改页面，只创建最小骨架与文档。
```

## 第二轮 Prompt：先搭基线，不要全站一起做

```text
基于 /docs/page-map.md、/docs/design-tokens.md、/docs/component-inventory.md：
1. 先实现设计系统基线：
   - 全局 tokens
   - section shell
   - button variants
   - card variants
   - icon container
   - chart shell
2. 再实现 01、14、15、17 四个关键画板对应的页面/区块
3. 要求 desktop 1440px 下先做到高保真
4. 所有图片区先使用本地占位图，但色调、裁切、透明叠加关系要接近参考图
5. 完成后输出：
   - 已完成项
   - 与参考图的差异清单
   - 下一轮建议修复顺序
```

## 第三轮 Prompt：逐页推进

```text
不要重构已经完成的基线。继续实现剩余画板，但分批进行：

本轮只做：
- 02 信息架构总览
- 03 转化漏斗总览
- 04 首页桌面端 + 移动端预览
- 05 解决方案页
- 06 解决方案详情页

要求：
- 复用已有组件
- 保持统一视觉系统
- 不新增设计语言
- 本轮结束后生成 desktop/tablet/mobile 截图并列出差异
```

## 第四轮 Prompt：视觉校准

```text
现在进入视觉校准模式，不新增功能，只修视觉差异。

请逐项检查并修复：
- 字号是否偏大/偏小
- 左右留白是否一致
- 卡片圆角与边框是否统一
- 阴影是否过重
- 蓝色主色是否过艳
- 图标线条是否过粗
- 图表折线是否过抢眼
- Hero 区右侧工业图透明叠加是否接近参考
- 17 号响应式适配是否与参考图一致

每次只修一小批差异，修完就重新截图比较。
```

## 实战注意事项

- 不要一上来接真实接口，先静态高保真。
- 不要让 Codex 自己决定文案、结构和视觉风格。
- 不要一轮里同时改“设计系统 + 所有页面 + 响应式 + 动效”。
- 不要只给总览大图；最好把 01~18 单独导出后再喂。
- 真正决定成败的不是第一轮生成，而是截图比对后的 2~5 轮校准。

## 你现在最缺的不是“更强模型”，而是 3 个东西

1. 可执行的视觉规格
2. 锁死的组件与 token
3. 截图差异驱动的迭代流程
