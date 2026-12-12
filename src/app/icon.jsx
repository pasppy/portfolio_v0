import { ImageResponse } from "next/og";

export const size = {
  width: 96,
  height: 96,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0b0c0e",
          borderRadius: "20px",
          border: "4px solid #c8ff2e",
          color: "#c8ff2e",
          fontSize: 44,
          fontWeight: 800,
          fontFamily: "sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        P
      </div>
    ),
    {
      ...size,
    }
  );
}
