**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
# AGENTS.md

你正在构建一个高端、可转化、可上线的 B2B AI 企业自动化门户站。

## 一、项目目标

这个网站不是普通企业官网，而是一个同时服务于：
- 获客
- 用户转化
- 专业品牌建立
- 投资吸引力增强

的网站系统。

它必须让访客感觉这家公司具备：
- 真实交付能力
- 标准化方法论
- 产品化潜力
- 企业级可靠性

## 二、品牌方向

设计语言参考：
- OpenAI 式克制、留白、清晰层级、技术与人性并存的气质
- 但绝不直接复制 OpenAI 的 logo、blossom、字体、文案结构、品牌元素或可能造成混淆的识别方式

必须做到：
- 高级、干净、专业
- 比常规 SaaS 官网更有镜头感和叙事感
- 比普通“AI 代理/自动化”模板更克制，不要 AI slop

## 三、视觉与动效原则

### 视觉
- 深色基调优先
- 大标题、大留白、强层级
- 细描边、轻微光感、低饱和强调色
- 严格控制颜色数量
- 不要廉价玻璃拟态堆叠
- 不要大面积“赛博朋克紫”

### 动效
- 页面动效以“电影感、镜头感、节奏感”为主
- 优先使用：
  - 页面 reveal
  - 分层位移
  - 遮罩进场
  - 轻微 parallax
  - 数字滚动
  - 线路流动动画
- 不要滥用：
  - 无限旋转
  - 弹跳
  - 大量 hover 噱头
  - 重度 3D 粒子背景
- 尊重 `prefers-reduced-motion`
- 移动端必须有降级方案

## 四、业务定位

网站内容围绕以下能力展开：
- 企业流程自动化
- AI Agent 工作流
- 系统集成
- 人机协同审批
- 可追踪、可治理、可审计的自动化系统

避免写成：
- 聊天机器人展示站
- 空泛 AI 咨询站
- 只讲概念的品牌页

## 五、站点结构

至少包括以下页面：
- 首页
- 解决方案总览页
- 解决方案详情页模板
- 行业页模板
- 案例库与案例详情
- 方法论页
- 安全与合规页
- 关于页
- 洞察/博客
- 预约页
- 联系页
- 隐私与条款

## 六、技术要求

默认技术选择：
- Next.js App Router
- TypeScript
- Tailwind CSS
- 结构化内容文件（优先本地内容）
- 动效优先 CSS / WAAPI，复杂场景再用 Motion / Framer Motion
- 组件化开发
- 可维护的 design tokens
- 无障碍与性能优先

## 七、性能预算

必须尽量满足：
- 首屏内容尽快可见
- 视频组件有 poster 图
- 所有图片懒加载或正确优化
- 动效不阻塞交互
- 尽量逼近：
  - LCP < 2.5s
  - INP < 200ms
  - CLS < 0.1

## 八、SEO 与结构化数据

必须包含：
- metadata
- Open Graph / Twitter Card 图
- sitemap
- robots.txt
- canonical
- JSON-LD（Organization、Breadcrumb、Article、FAQ 等按页面需要配置）

## 九、转化要求

必须显式设计转化链路：
- 首页 CTA
- 解决方案页 CTA
- 案例页 CTA
- 表单提交后反馈
- 预约入口
- UTM 保留
- 埋点

## 十、代码规范

- 组件拆分清晰
- 命名可读
- 不做无意义抽象
- 不为了“炫”牺牲维护性
- 新增代码时顺带保证移动端布局成立
- 尽量保证 `build` 可通过
- 大任务结束前务必运行构建或静态检查，并修复明显问题

## 十一、交付规则

每次完成任务后：
1. 说明改了什么
2. 说明关键文件路径
3. 说明是否已运行 build / lint / typecheck
4. 说明剩余风险和下一个最合理动作

## 十二、严格禁止

- 使用 OpenAI logo / blossom / 类似变体
- 在页面中制造任何“与 OpenAI 官方合作”错觉
- 使用未授权品牌素材
- 使用版权不清晰的人脸、影视角色、品牌资产
- 构建仅桌面可用的页面
- 堆砌无意义动效
- 交付看似酷但无法维护的代码
