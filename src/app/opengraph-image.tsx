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
          backgroundColor: "#FAFAFA",
          color: "#09090B",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(9,9,11,0.12)",
            paddingBottom: "24px",
            fontSize: "24px",
            color: "#3F3F46",
          }}
        >
          <span style={{ fontWeight: 700, color: "#09090B" }}>
            Nguyen Gia Kiet
          </span>
          <span style={{ color: "#0369A1", fontWeight: 600 }}>@giakietdev</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
              color: "#09090B",
            }}
          >
            Frontend & Full-Stack Web Engineer
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#3F3F46",
              maxWidth: "960px",
              lineHeight: 1.45,
            }}
          >
            TravelVN · VN.ITJobs · ChemVerse VN · Antigravity Theme Skill (77+ Stars)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(9,9,11,0.12)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#52525B",
          }}
        >
          <span>HCMUTE K24 · 1,157+ Automated Tests · Ho Chi Minh City</span>
          <span style={{ color: "#C2410C", fontWeight: 600 }}>
            giakiet2210.work@gmail.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
