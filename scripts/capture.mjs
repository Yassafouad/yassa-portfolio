// Usage: node scripts/capture.mjs <url> <out.webp> [width=1440] [height=900] [waitMs=2500]
// Screenshots a page's first viewport and saves it as WebP.
import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";

const [url, out, w = "1440", h = "900", wait = "2500"] = process.argv.slice(2);
if (!url || !out) {
  console.error("Usage: node scripts/capture.mjs <url> <out.webp> [width] [height] [waitMs]");
  process.exit(1);
}

const browser = await chromium.launch({ args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 }).catch(() => {});
// Optional: PRESS=Space node scripts/capture.mjs ... (e.g. to start a game)
if (process.env.PRESS) {
  await page.mouse.click(+w / 2, +h / 2).catch(() => {});
  await page.keyboard.press(process.env.PRESS);
}
await page.waitForTimeout(+wait);
const png = await page.screenshot({ type: "png" });
await browser.close();

// Convert PNG → WebP with sharp (bundled with Next.js).
const sharp = (await import("sharp")).default;
await writeFile(out, await sharp(png).webp({ quality: 82 }).toBuffer());
console.log(`saved ${out}`);
