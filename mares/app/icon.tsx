import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "#060B09",
          color: "#F2EFE6",
          fontSize: 22,
          fontFamily: "serif",
          fontStyle: "italic",
          fontWeight: 600,
          transform: "rotate(-3deg)",
        }}
      >
        m
      </div>
    ),
    size,
  );
}
