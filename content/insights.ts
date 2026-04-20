import type { Insight } from "../types/content";

export const insights: Insight[] = [
  {
    slug: "agent-governance-basics",
    titleZh: "企业 Agent 治理的起点，不是模型，而是流程",
    titleEn: "Enterprise Agent Governance Starts With Workflow, Not Models",
    excerpt: "真正的企业落地，不取决于模型有多聪明，而取决于流程边界、审批机制与日志能力。",
    publishedAt: "2026-04-20",
    tags: ["治理", "Agent", "企业自动化"],
    featured: true,
    body: [
      "企业引入 Agent 后，最常见的问题不是模型质量，而是边界不清。",
      "当流程无法追踪、权限不清晰时，再强的模型也很难进入核心业务。",
    ],
  },
  {
    slug: "automation-pilot-playbook",
    titleZh: "从试点到规模化：企业自动化项目应该怎么起步",
    titleEn: "From Pilot To Scale: How Enterprise Automation Should Start",
    excerpt: "先做 ROI 明确、边界清晰、可追踪的试点，再逐步扩展到更复杂流程。",
    publishedAt: "2026-04-19",
    tags: ["实施方法", "试点", "ROI"],
    featured: true,
    body: [
      "自动化项目起步时，选对第一个流程比一次做很多更重要。",
      "把成功定义成可追踪的业务结果，而不是酷炫的演示。"
    ],
  },
];
