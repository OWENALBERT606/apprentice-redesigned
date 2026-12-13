import { ImageResponse } from "next/og";

export const alt = "APPRENTICE: community empowerment in South Sudan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a page is shared and has no photo of its own. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          color: "white",
          background: "linear-gradient(135deg, #0c1a38 0%, #102044 55%, #0b73a5 120%)",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#54c5e4", fontWeight: 700 }}>
          APPRENTICE
        </div>
        <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.08, marginTop: 28 }}>
          A fair chance for every child and community
        </div>
        <div style={{ fontSize: 34, marginTop: 34, color: "rgba(255,255,255,0.85)" }}>
          Nonprofit empowering communities in South Sudan
        </div>
      </div>
    ),
    size
  );
}
