import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

/**
 * The card that appears when the link is pasted into a message, a DM or a
 * post. Without one, a shared link shows nothing at all.
 *
 * Composed rather than cropped: social platforms cut images to roughly 1.91:1,
 * which would take the top off a portrait. Here the photo sits in its own
 * column beside the type, so nothing important gets trimmed. The photo is
 * optional — until it exists the card runs as type only.
 */

export const runtime = "nodejs";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function portraitDataUrl(): string | null {
  try {
    const rel = site.portrait.replace(/^\//, "");
    const file = path.join(process.cwd(), "public", rel);
    if (!fs.existsSync(file)) return null;
    const ext = path.extname(file).toLowerCase();
    const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpengraphImage() {
  const portrait = portraitDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0b0b",
          color: "#f2f1ef",
        }}
      >
        {/* Type */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#8b8b88",
            }}
          >
            Portfolio
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: portrait ? 92 : 116,
                lineHeight: 1,
                letterSpacing: -4,
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              <span>Victor</span>
              <span>Olisa</span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 26,
                color: "#8b8b88",
                letterSpacing: -0.5,
              }}
            >
              {site.role}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: -0.5,
            }}
          >
            {site.statement}
          </div>
        </div>

        {/* Photo */}
        {portrait ? (
          <div style={{ display: "flex", width: 430, height: "100%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait}
              alt=""
              width={430}
              height={630}
              style={{ objectFit: "cover", width: 430, height: 630 }}
            />
          </div>
        ) : null}
      </div>
    ),
    size
  );
}
