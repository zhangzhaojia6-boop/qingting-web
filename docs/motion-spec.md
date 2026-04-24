# Motion Spec (Visual Storyboard Locked)

## Scope

- 仅依据 `public/reference/16.png` 中明确出现的动效分镜与交互前后态。
- 可见但无法精确读取的时间、曲线、位移值统一写 `TODO_UNREADABLE`。
- 不新增动效类型，不额外设计。

## M-01 Hero 背景动效

| 项目 | 规格 |
| --- | --- |
| 来源 | Ref 16（`Hero 背景动效`） |
| 结构 | 4 帧分镜：`01`、`02`、`03`、`04`（帧名部分不可读） |
| 视觉关键词 | 星光流动、轨迹汇聚、能量扩散（可见语义） |
| 触发 | 页面加载后自动播放 |
| 循环 | 无限循环 |
| 时长 | `TODO_UNREADABLE` |
| 缓动 | `TODO_UNREADABLE` |
| 减弱策略 | `prefers-reduced-motion` 时降级为静态首帧（Ref 16 的 `01` 帧） |

## M-02 卡片 Hover 展开

| 项目 | 规格 |
| --- | --- |
| 来源 | Ref 16（`卡片 Hover 展开`） |
| 状态 | `悬停前` -> `悬停后` |
| 可见变化 | 信息层展开、高亮增强、层级提升 |
| 触发 | 鼠标进入卡片区域 |
| 退出 | 鼠标离开卡片区域恢复默认态 |
| 时长 | `TODO_UNREADABLE` |
| 缓动 | `TODO_UNREADABLE` |

## Motion Constraints

- 不使用额外动画主题，动效统一围绕 Ref 16 的“星光流动 + 卡片层级变化”。
- 禁止加入样张未出现的弹跳、旋转、夸张缩放。
- 所有数值参数在未拿到可读源前均保持 `TODO_UNREADABLE`，实现阶段不得擅自填值。
