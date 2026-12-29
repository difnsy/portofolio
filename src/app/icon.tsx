import { ImageResponse } from "next/og";
import { initials } from "@/data/profile";
export const size = { width: 80, height: 80 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        borderRadius: 18,
        background: "#111111",
        color: "#fafafa",
        fontWeight: 800,
        fontSize: initials.length > 2 ? 33 : 40,
        letterSpacing: -1,
      }}
    >
      {initials}
      <span style={{ color: "#818cf8" }}>.</span>
    </div>,
    size,
  );
}
