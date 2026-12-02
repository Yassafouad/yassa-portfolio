import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Yassa Fouad — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public/images/yassa.png"));
  const src = `data:image/png;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#2A3BFF",
          color: "#ECEEE9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", left: 60, top: 56, fontSize: 30, display: "flex" }}>
          Full-Stack Developer · Cairo
        </div>
        <div
          style={{
            position: "absolute",
            left: 48,
            bottom: -30,
            fontSize: 230,
            fontWeight: 800,
            letterSpacing: -12,
            lineHeight: 0.82,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Yassa</span>
          <span>Fouad</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" height={600} style={{ position: "absolute", right: 30, bottom: 0 }} />
      </div>
    ),
    size,
  );
}
