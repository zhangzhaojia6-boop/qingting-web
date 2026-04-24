# Design Tokens (Visual Spec First)

## Source Lock

- 主要依据：`public/reference/14.png`、`15.png`、`17.png`，并参考 `01-13/18` 的实际应用效果。
- 所有无法从图中精确读取的数值，统一写 `TODO_UNREADABLE`。
- 不新增风格，不自行发挥。

## Color Tokens

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `color.brand.primary` | 主品牌蓝 | Ref 14 色板第 1 项 | `TODO_UNREADABLE` |
| `color.brand.secondary` | 辅助强调色（青蓝） | Ref 14 色板第 2 项 | `TODO_UNREADABLE` |
| `color.surface.dark` | 深色信息面板/动效底色 | Ref 14 色板第 3 项 + Ref 16/18 | `TODO_UNREADABLE` |
| `color.neutral.500` | 中性文本/描边 | Ref 14 色板第 4 项 | `TODO_UNREADABLE` |
| `color.neutral.050` | 浅背景底色 | Ref 14 色板第 5 项 | `TODO_UNREADABLE` |
| `color.text.primary` | 主标题色 | Ref 01/05/07/12 | `TODO_UNREADABLE` |
| `color.text.secondary` | 次级说明文字 | Ref 01/03/06/13 | `TODO_UNREADABLE` |
| `color.border.soft` | 卡片细边框 | Ref 03/05/07/11 | `TODO_UNREADABLE` |

## Typography Tokens

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `font.family.base` | 基础字体族 | Ref 14 | `Inter` |
| `font.weight.heading` | 标题字重 | Ref 01/05/12 | `TODO_UNREADABLE` |
| `font.weight.body` | 正文字重 | Ref 01/06/10 | `TODO_UNREADABLE` |
| `font.size.hero` | 首屏主标题字号 | Ref 01 | `TODO_UNREADABLE` |
| `font.size.h2` | 页面主区块标题字号 | Ref 05/07/12 | `TODO_UNREADABLE` |
| `font.size.body` | 常规正文字号 | Ref 01/10/13 | `TODO_UNREADABLE` |
| `font.size.caption` | 注释/标签字号 | Ref 03/06/15 | `TODO_UNREADABLE` |

## Radius / Shadow / Border Tokens

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `radius.base` | 基础圆角 | Ref 14 | `8px` |
| `radius.card` | 卡片圆角 | Ref 03/05/07/11 | `TODO_UNREADABLE` |
| `radius.button` | 按钮圆角 | Ref 01/12/13 | `TODO_UNREADABLE` |
| `shadow.card.default` | 卡片默认投影 | Ref 04/07/14/15 | `TODO_UNREADABLE` |
| `shadow.card.hover` | 悬停增强投影 | Ref 16（Hover 前后） | `TODO_UNREADABLE` |
| `border.width.default` | 默认边框宽度 | Ref 03/05/11 | `TODO_UNREADABLE` |

## Grid / Layout Tokens

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `layout.grid.columns` | 栅格列数 | Ref 14（“栅格 12 列”） | `12` |
| `layout.container.max` | 内容最大宽度 | Ref 17 + 全局视觉 | `TODO_UNREADABLE` |
| `layout.gap.section` | 区块上下间距 | Ref 05/07/09/11 | `TODO_UNREADABLE` |
| `layout.gap.card` | 卡片网格间距 | Ref 05/07/09/18 | `TODO_UNREADABLE` |

## Breakpoint Tokens

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `breakpoint.desktop` | 桌面端 | Ref 17 | `>=1280px` |
| `breakpoint.tablet.min` | 平板最小宽度 | Ref 17 | `768px` |
| `breakpoint.tablet.max` | 平板最大宽度 | Ref 17 | `1279px` |
| `breakpoint.mobile` | 手机端 | Ref 17 | `<=767px` |

## Motion Token Placeholders

| Token | 语义 | 来源 | 值 |
| --- | --- | --- | --- |
| `motion.duration.fast` | 快速过渡 | Ref 16 | `TODO_UNREADABLE` |
| `motion.duration.base` | 常规过渡 | Ref 16 | `TODO_UNREADABLE` |
| `motion.duration.heroLoop` | Hero 背景循环时长 | Ref 16 | `TODO_UNREADABLE` |
| `motion.easing.standard` | 标准缓动 | Ref 16 | `TODO_UNREADABLE` |
