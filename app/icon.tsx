import { ImageResponse } from "next/og";

/**
 * Tab icon. A portrait is unreadable at 32px, so the monogram carries it —
 * inverted, which is how the wordmark reads everywhere else on the site.
 */

export const size = { width: 64, height: 64 };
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
          background: "#0b0b0b",
          color: "#f2f1ef",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1.5,
        }}
      >
        VO
      </div>
    ),
    size
  );
}
