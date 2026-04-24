import type { CaseStudy } from "../types/content";

export const caseStudies: CaseStudy[] = [
  {
    slug: "education-service-ops",
    clientLabel: "汽车零部件企业",
    industry: "汽车零部件",
    coverImage: "/reference/case-cards/automotive-parts.png",
    challenge: "咨询量增长后，人工分配与回访节奏失控，出现大量高意向线索延迟响应。",
    solution:
      "为咨询、回访和群运营建立统一的 AI 协同流程，自动分类意向、生成摘要并触发下一步动作。",
    results: ["首次响应时间下降 68%", "人工跟进工时下降 41%", "高意向线索转化率提升 22%", "咨询到回访流转耗时下降 35%"],
    governance: ["关键节点人工审批", "全链路日志记录", "分角色权限控制", "敏感数据脱敏展示"],
    featured: true,
  },
  {
    slug: "manufacturing-reporting-flow",
    clientLabel: "电子制造企业",
    industry: "电子制造",
    coverImage: "/reference/case-cards/electronics-manufacturing.png",
    challenge: "日报与异常汇报依赖多部门手工拼接，管理层获取关键信息滞后。",
    solution: "打通 ERP、生产报表与协同工具，自动生成管理摘要并推送异常预警。",
    results: ["日报整理时间下降 80%", "异常上报速度提升 3.4 倍", "跨部门沟通成本显著下降", "管理层晨会准备时间减少 58%"],
    governance: ["报表留痕", "异常升级路径可追踪", "人工复核出口保留", "关键指标变更需审批"],
    featured: true,
  },
  {
    slug: "equipment-quality-loop",
    clientLabel: "装备制造企业",
    industry: "装备制造",
    coverImage: "/reference/case-cards/equipment-manufacturing.png",
    challenge: "质量复盘分散在表格、群消息与现场记录中，异常定位和改进闭环耗时较长。",
    solution: "建立质量异常归集、责任分派与复盘追踪流程，让关键问题自动沉淀为可复制的处理模板。",
    results: ["质量复盘周期下降 52%", "异常闭环效率提升 31%", "重复问题发生率下降 24%", "跨班组协同响应提升 38%"],
    governance: ["复盘记录留痕", "责任节点可追踪", "关键结论人工确认", "敏感批次信息分级展示"],
    featured: true,
  },
];
