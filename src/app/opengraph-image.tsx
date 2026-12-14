import { ImageResponse } from "next/og";

export const alt = "Nguyễn Gia Kiệt | Frontend & Full-Stack Web Engineer";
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
          backgroundColor: "#F5F3EF",
          color: "#141413",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(20,20,19,0.14)",
            paddingBottom: "24px",
            fontSize: "24px",
            color: "#4A4844",
          }}
        >
          <span style={{ fontWeight: 600, color: "#141413" }}>
            Nguyen Gia Kiet
          </span>
          <span>@giakiet22102006</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Frontend & Full-Stack Web Engineer
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#4A4844",
              maxWidth: "860px",
              lineHeight: 1.4,
            }}
          >
            TravelVN · VN.ITJobs · Antigravity Custom Theme Skill (74+ Stars)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(20,20,19,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#625F59",
          }}
        >
          <span>HCMUTE K24 · Ho Chi Minh City</span>
          <span style={{ color: "#B8350E", fontWeight: 600 }}>
            giakiet2210.work@gmail.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
