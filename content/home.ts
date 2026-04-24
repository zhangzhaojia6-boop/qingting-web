export const homePainPoints = [
  "线索跟进慢，销售高价值时间被重复动作吞掉",
  "客服重复回复多，复杂问题升级路径不清晰",
  "报表整理依赖人工，管理层看到异常总是偏晚",
  "跨系统流程断裂，数据流转无法稳定复制",
];

export const homeMetrics = [
  { value: "68%", label: "首次响应时间下降" },
  { value: "41%", label: "人工跟进工时下降" },
  { value: "22%", label: "高意向转化率提升" },
  { value: "80%", label: "日报整理时间下降" },
];

export const homeFaqs = [
  {
    question: "多久可以上线第一个自动化流程？",
    answer: "通常会先从边界清晰、ROI 明确的试点开始，在较短周期内完成落地与验证。",
  },
  {
    question: "是否必须替换现有系统？",
    answer: "不需要。首版方案优先连接和增强现有 CRM、客服、ERP 或协同系统，而不是推翻重来。",
  },
  {
    question: "AI 自动化是否会变成不可控黑箱？",
    answer: "不会。我们会保留人工接管、审批、日志和权限控制，让流程可追踪、可审计、可治理。",
  },
];

export const homeBoardModules = [
  { id: "01", route: "/", title: "首页主视觉" },
  { id: "02", route: "/", title: "信息架构总览" },
  { id: "03", route: "/", title: "转化漏斗总览" },
  { id: "04", route: "/", title: "首页桌面端+移动端" },
] as const;

export const homeHeroSignals = [
  { id: "S1", label: "Lead", value: "线索识别" },
  { id: "S2", label: "Ops", value: "流程执行" },
  { id: "S3", label: "Gov", value: "治理回路" },
] as const;

export const homeHeroDevices = [
  { id: "D1", label: "Desktop 1440", focus: "全链路总览" },
  { id: "D2", label: "Tablet 1024", focus: "中控编排" },
  { id: "D3", label: "Mobile 390", focus: "任务处理" },
] as const;

export const homeInfoArchitectureItems = [
  {
    id: "A1",
    title: "获客入口",
    rails: ["官网与表单统一入站", "客服会话自动打标", "投放归因实时回写"],
  },
  {
    id: "A2",
    title: "流程引擎",
    rails: ["线索去重与优先级排序", "跨 CRM/ERP 的任务分发", "人工接管节点保留审批"],
  },
  {
    id: "A3",
    title: "经营看板",
    rails: ["关键漏斗指标分钟级刷新", "异常波动自动预警", "日报周报自动归档"],
  },
] as const;

export const homeConversionFunnelItems = [
  { id: "01", stage: "识别", trigger: "评分去重", outcome: "高意向线索优先触达" },
  { id: "02", stage: "响应", trigger: "自动分配", outcome: "首次响应时间显著缩短" },
  { id: "03", stage: "推进", trigger: "节点提醒", outcome: "跨团队协作稳定流转" },
  { id: "04", stage: "复盘", trigger: "指标沉淀", outcome: "策略迭代按周闭环" },
] as const;
