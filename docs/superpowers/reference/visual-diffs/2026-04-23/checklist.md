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

- desktop-1536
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

## Tolerance Log

| file | moduleRef | spacingDeltaPx (<=8) | headingSizeDeltaPx (<=2) | reviewer | status |
| --- | --- | --- | --- | --- | --- |
| home-desktop-1440.png | 01,02,03,04 | pending | pending | codex | pending-capture |
| home-tablet-1024.png | 01,02,03,04 | pending | pending | codex | pending-capture |
| home-mobile-390.png | 01,02,03,04 | pending | pending | codex | pending-capture |
| solutions-desktop-1440.png | 05 | pending | pending | codex | pending-capture |
| solutions-tablet-1024.png | 05 | pending | pending | codex | pending-capture |
| solutions-mobile-390.png | 05 | pending | pending | codex | pending-capture |
| solution-detail-desktop-1440.png | 06 | pending | pending | codex | pending-capture |
| solution-detail-tablet-1024.png | 06 | pending | pending | codex | pending-capture |
| solution-detail-mobile-390.png | 06 | pending | pending | codex | pending-capture |
| case-studies-desktop-1440.png | 07 | pending | pending | codex | pending-capture |
| case-studies-tablet-1024.png | 07 | pending | pending | codex | pending-capture |
| case-studies-mobile-390.png | 07 | pending | pending | codex | pending-capture |
| case-detail-desktop-1440.png | 08 | pending | pending | codex | pending-capture |
| case-detail-tablet-1024.png | 08 | pending | pending | codex | pending-capture |
| case-detail-mobile-390.png | 08 | pending | pending | codex | pending-capture |
| industries-desktop-1440.png | 09 | pending | pending | codex | pending-capture |
| industries-tablet-1024.png | 09 | pending | pending | codex | pending-capture |
| industries-mobile-390.png | 09 | pending | pending | codex | pending-capture |
| insights-desktop-1440.png | 10 | pending | pending | codex | pending-capture |
| insights-tablet-1024.png | 10 | pending | pending | codex | pending-capture |
| insights-mobile-390.png | 10 | pending | pending | codex | pending-capture |
| security-desktop-1440.png | 11 | pending | pending | codex | pending-capture |
| security-tablet-1024.png | 11 | pending | pending | codex | pending-capture |
| security-mobile-390.png | 11 | pending | pending | codex | pending-capture |
| methodology-desktop-1440.png | 12 | pending | pending | codex | pending-capture |
| methodology-tablet-1024.png | 12 | pending | pending | codex | pending-capture |
| methodology-mobile-390.png | 12 | pending | pending | codex | pending-capture |
| contact-desktop-1440.png | 13 | pending | pending | codex | pending-capture |
| contact-tablet-1024.png | 13 | pending | pending | codex | pending-capture |
| contact-mobile-390.png | 13 | pending | pending | codex | pending-capture |
| book-desktop-1440.png | 13 | pending | pending | codex | pending-capture |
| book-tablet-1024.png | 13 | pending | pending | codex | pending-capture |
| book-mobile-390.png | 13 | pending | pending | codex | pending-capture |
| system-preview-desktop-1440.png | 14,15,16,17,18 | pending | pending | codex | pending-capture |
| system-preview-tablet-1024.png | 14,15,16,17,18 | pending | pending | codex | pending-capture |
| system-preview-mobile-390.png | 14,15,16,17,18 | pending | pending | codex | pending-capture |

## Blockers

- 2026-04-23: 无阻塞。已建立 desktop/tablet/mobile 三档统一模块基准与阈值判定。
- 2026-04-23 23:35（Asia/Shanghai）：`next lint` 在当前仓库会进入交互式 ESLint 初始化（无现成配置），自动化批次暂以 `npm test + npm run build + visual-compare` 作为可执行闭环。

## Automated Visual Reports

- 脚本：`scripts/visual-compare.ps1`
- 报告（JSON）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-desktop.json`
- 报告（Markdown）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-desktop.md`
- 质量报告（JSON）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-quality.json`
- 质量报告（Markdown）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-quality.md`
- 响应式报告（JSON）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-responsive.json`
- 响应式报告（Markdown）：`docs/superpowers/reference/visual-diffs/2026-04-23/report-responsive.md`
- 2026-04-23 14:29（Asia/Shanghai）：桌面模块级对比 `12/12` 通过（阈值 `normalizedDiff <= 0.20`）。
- 2026-04-23 14:29（Asia/Shanghai）：响应式采集覆盖 `12/12` 路由（desktop/tablet/mobile 三档截图齐备）。
- 2026-04-23 14:58（Asia/Shanghai）：三端质量判定 `12/12` 通过（阈值：desktop `<=0.20`、tablet `<=0.24`、mobile `<=0.28`）。
- 2026-04-23 23:10（Asia/Shanghai）：三端质量判定复跑 `12/12` 通过（阈值：desktop `<=0.20`、tablet `<=0.24`、mobile `<=0.28`）。
- 2026-04-23 23:26（Asia/Shanghai）：完成 `/case-studies` 文案校准后复跑 `12/12` 通过（desktopDiff `0.190562 -> 0.190510`）。
- 2026-04-24 08:17（Asia/Shanghai）：完成 `/case-studies` 图卡结构与焦点裁剪对比后复跑 `12/12` 通过（desktopDiff `0.190510 -> 0.127124`）。
- 2026-04-24 08:25（Asia/Shanghai）：完成首页 Hero 标题层级校准后复跑 `12/12` 通过（home mobileDiff `0.217398 -> 0.189528`）。
- 2026-04-24 13:50（Asia/Shanghai）：完成 `/case-studies` 紧凑图卡与三端模块裁剪校准后复跑 `12/12` 通过（tabletDiff `0.210668 -> 0.150933`，mobileDiff `0.242593 -> 0.185548`）。
- 2026-04-24 14:01（Asia/Shanghai）：完成首页 Hero 主视觉右侧裁切校准后复跑 `12/12` 通过（home desktopDiff `0.169268 -> 0.159025`，tabletDiff `0.174673 -> 0.171075`，mobileDiff `0.189528 -> 0.187471`）。

## Remaining Visual Gaps (Highest Impact First)

- `/`：desktopDiff `0.159025`，tabletDiff `0.171075`，mobileDiff `0.187471`（已低于三端阈值，可继续精修 Hero 左侧字重与图卡比例）。
- `/case-studies`：desktopDiff `0.130037`，tabletDiff `0.150933`，mobileDiff `0.185548`（三端通过，后续可继续微调卡片标题与图像垂直位置）。
- 下一轮优先修复顺序：`/` Hero 左侧字重与间距 -> `/case-studies` 卡片细节 -> `/solutions`。
