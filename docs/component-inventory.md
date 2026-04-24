# Component Inventory (From `public/reference/01-18.png`)

## Rules

- 仅记录视觉样张中出现的组件。
- 不新增组件，不改交互模型。
- 无法确认的字段/状态统一使用 `TODO_UNREADABLE`。

## Global Components

| ID | 组件名 | 来源 Ref | 必备状态 | 备注 |
| --- | --- | --- | --- | --- |
| C-01 | Logo 锁定区 | 01/04 | default | Logo 沿用既有设计，不替换 |
| C-02 | 顶部主导航 | 02 | default / active | 活动项样式细节 `TODO_UNREADABLE` |
| C-03 | 主按钮（Primary） | 01/12/13 | default / hover / pressed / disabled | hover/pressed 视觉值 `TODO_UNREADABLE` |
| C-04 | 次按钮（Secondary） | 04 | default / hover / disabled | 边框与文字色数值 `TODO_UNREADABLE` |

## Home / Funnel / Architecture Components

| ID | 组件名 | 来源 Ref | 必备状态 | 备注 |
| --- | --- | --- | --- | --- |
| C-05 | Hero 价值点图标组 | 01 | default | 4 个图标项（文案已锁定于 text-lock） |
| C-06 | Hero 右侧视觉面板 | 01 | default | 工厂机械臂+渐隐遮罩 |
| C-07 | 信息架构树卡片 | 02 | default / active | 每列含标题+3 条子项 |
| C-08 | 漏斗阶段卡片 | 03 | default | 5 阶段结构固定 |
| C-09 | 漏斗折线图 | 03 | default | 折线与节点样式细节 `TODO_UNREADABLE` |
| C-10 | 多端设备 Mock 组件 | 04 | default | Desktop + Mobile 双端并列 |

## Solution / Case / Industry / Insight Components

| ID | 组件名 | 来源 Ref | 必备状态 | 备注 |
| --- | --- | --- | --- | --- |
| C-11 | 分类 Tab | 05/08/10 | default / active | hover 与 focus 细节 `TODO_UNREADABLE` |
| C-12 | 能力卡片（Icon + 标题 + 链接） | 05 | default / hover | hover 文案与位移细节 `TODO_UNREADABLE` |
| C-13 | 方案详情能力清单 | 06 | default | 点列图标样式固定 |
| C-14 | 方案详情数据面板（图表） | 06 | default | 图表轴与图例微样式 `TODO_UNREADABLE` |
| C-15 | 收益 KPI 卡片 | 06/08 | default | 数值主色与单位层级固定 |
| C-16 | 案例卡片（图+标题+指标） | 07 | default / hover | hover 细节 `TODO_UNREADABLE` |
| C-17 | 行业图标入口卡 | 09 | default / hover | 部分行业名称不可读 |
| C-18 | 洞察列表项 | 10 | default / hover | 含缩略图、标题、日期 |

## Security / Methodology / Contact Components

| ID | 组件名 | 来源 Ref | 必备状态 | 备注 |
| --- | --- | --- | --- | --- |
| C-19 | 合规认证卡组 | 11 | default | ISO/等保/CSA 认证展示 |
| C-20 | 治理能力清单 | 11 | default | 多项治理能力标签 |
| C-21 | 方法论 Step Flow | 12 | default | 5 步固定顺序（文案见 text-lock） |
| C-22 | 联系表单字段 | 13 | default / focus / error / disabled | 错误文案细节 `TODO_UNREADABLE` |
| C-23 | 联系方式信息块 | 13 | default | 电话/邮箱格式固定 |

## System Preview Components

| ID | 组件名 | 来源 Ref | 必备状态 | 备注 |
| --- | --- | --- | --- | --- |
| C-24 | 色板展示卡 | 14 | default | 色值文本存在不可读项 |
| C-25 | 字体/圆角展示卡 | 14 | default | 显示 `Inter` 与 `8px` |
| C-26 | 按钮状态矩阵 | 15 | default / hover / pressed / disabled / loading | 各状态标签部分不可读 |
| C-27 | 表单状态矩阵 | 15 | default / focus / error / success | 错误文案示例 `TODO_UNREADABLE` |
| C-28 | 卡片状态矩阵 | 15 | default / hover / loading | loading 样式细节 `TODO_UNREADABLE` |
| C-29 | Hero 动效帧组 | 16 | keyframe-01..04 | 帧名部分不可读 |
| C-30 | 卡片 Hover 前后对照组 | 16 | before / after | 交互细节见 motion-spec |
| C-31 | 响应式对照组件 | 17 | desktop / tablet / mobile | 三端布局策略固定 |
| C-32 | 产品能力矩阵 | 18 | default | 价值主张/核心能力/技术底座/应用场景 |
