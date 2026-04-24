export const targetBoardImagePath = "docs/superpowers/reference/2026-04-23-target-board.png";
export const targetBoardSha256 =
  "ACBEF7945AF76BCEEB5F853CE12462A8AC3D0D899E5B09C27F074070D95E7F50";

export const targetBoardModules = [
  { id: "01", name: "首页主视觉" },
  { id: "02", name: "信息架构总览" },
  { id: "03", name: "转化漏斗总览" },
  { id: "04", name: "首页桌面端+移动端" },
  { id: "05", name: "解决方案页总览" },
  { id: "06", name: "解决方案详情页" },
  { id: "07", name: "案例页总览" },
  { id: "08", name: "案例详情页" },
  { id: "09", name: "行业页" },
  { id: "10", name: "洞察页" },
  { id: "11", name: "安全页" },
  { id: "12", name: "方法论页" },
  { id: "13", name: "联系/预约页" },
  { id: "14", name: "设计 Token 面板" },
  { id: "15", name: "组件状态面板" },
  { id: "16", name: "动效故事板" },
  { id: "17", name: "响应式规则面板" },
  { id: "18", name: "系统总览面板" },
] as const;

export const targetBoardManifest = {
  imagePath: targetBoardImagePath,
  sha256: targetBoardSha256,
  modules: targetBoardModules,
} as const;
