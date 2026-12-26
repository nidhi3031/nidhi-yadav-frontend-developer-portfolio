import { ImageResponse } from "next/og";

export const alt = "Nidhi Yadav — Frontend Developer & Creative UI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#121212",
          color: "#FAFAF8",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", width: 56, height: 56, borderRadius: 56, background: "#FF4D14" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -4, lineHeight: 0.95 }}>
            NIDHI YADAV
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#FF4D14", marginTop: 24 }}>
            Frontend Developer & Creative UI Developer
          </div>
        </div>
      </div>
    ),
    size
  );
}
