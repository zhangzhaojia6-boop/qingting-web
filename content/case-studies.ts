import type { CaseStudy } from "../types/content";

export const caseStudies: CaseStudy[] = [
  {
    slug: "education-service-ops",
    clientLabel: "某教育服务团队",
    industry: "教育服务",
    challenge: "咨询量增长后，人工分配与回访节奏失控，出现大量高意向线索延迟响应。",
    solution:
      "为咨询、回访和群运营建立统一的 AI 协同流程，自动分类意向、生成摘要并触发下一步动作。",
    results: ["首次响应时间下降 68%", "人工跟进工时下降 41%", "高意向线索转化率提升 22%"],
    governance: ["关键节点人工审批", "全链路日志记录", "分角色权限控制"],
    techStack: ["CRM", "企业微信", "知识库"],
    featured: true,
  },
  {
    slug: "manufacturing-reporting-flow",
    clientLabel: "某制造企业",
    industry: "制造业",
    challenge: "日报与异常汇报依赖多部门手工拼接，管理层获取关键信息滞后。",
    solution: "打通 ERP、生产报表与协同工具，自动生成管理摘要并推送异常预警。",
    results: ["日报整理时间下降 80%", "异常上报速度提升 3.4 倍", "跨部门沟通成本显著下降"],
    governance: ["报表留痕", "异常升级路径可追踪", "人工复核出口保留"],
    techStack: ["ERP", "BI", "协同平台"],
    featured: true,
  },
];
