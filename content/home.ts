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
  { id: "01", route: "/" },
  { id: "02", route: "/" },
  { id: "03", route: "/" },
  { id: "04", route: "/" },
] as const;
