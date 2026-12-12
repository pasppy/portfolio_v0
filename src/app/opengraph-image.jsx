import { ImageResponse } from "next/og";

export const alt = "Nayedul Alam (pasppy) — Web Developer & Systems Builder";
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
          backgroundColor: "#0b0c0e",
          color: "#f4f3ee",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          borderTop: "6px solid #c8ff2e",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 22,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#9a9b96",
            }}
          >
            <span style={{ color: "#f4f3ee", fontWeight: 700 }}>NAYEDUL ALAM</span>
            <span>/</span>
            <span style={{ color: "#c8ff2e" }}>@PASPPY</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(244, 243, 238, 0.16)",
              backgroundColor: "#181b21",
              fontSize: 18,
              color: "#f4f3ee",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "9999px",
                backgroundColor: "#c8ff2e",
              }}
            />
            <span>Open to work</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Building web systems that</span>
            <span style={{ color: "#c8ff2e" }}>actually ship.</span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#9a9b96",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Web Developer &amp; CS student building production applications with
            React, Next.js, Node.js, and Supabase.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 243, 238, 0.14)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#9a9b96",
          }}
        >
          <span>React.js · Next.js · Node.js · Supabase · Tailwind CSS</span>
          <span style={{ color: "#f4f3ee" }}>India · Remote</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
