import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at top, rgba(143, 216, 255, 0.22), transparent 28%), linear-gradient(180deg, #090b11 0%, #07090d 100%)",
          color: "#F5F7FA",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "999px",
            padding: "10px 18px",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#8FD8FF",
            alignSelf: "flex-start",
          }}
        >
          Enterprise AI Automation
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 880 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.06 }}>
            把重复工作，变成会交付结果的 AI 业务流程。
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.5, color: "rgba(245,247,250,0.72)" }}>
            倾听网络科技服务有限公司
          </div>
        </div>
      </div>
    ),
    size,
  );
}
