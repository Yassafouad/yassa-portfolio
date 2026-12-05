// Builds the site icons from one SVG monogram: app/icon.svg, app/apple-icon.png, app/favicon.ico.
// Run with: node scripts/icons.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const NIGHT = "#0b0d0c";
const GOLD = "#f2b33d";

const glyphs = `<g fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="square" stroke-linejoin="miter">
    <path d="M13 17 L22 31 L31 17 M22 31 V47"/>
    <path d="M51 17 H39 V47 M39 31 H49"/>
  </g>`;

const svg = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${NIGHT}"/>
  ${glyphs}
</svg>
`;

await writeFile("src/app/icon.svg", svg(14));

// iOS rounds the corners itself, so the apple icon is a full square.
await sharp(Buffer.from(svg(0))).resize(180, 180).png().toFile("src/app/apple-icon.png");

// favicon.ico with PNG-encoded 16, 32 and 48 px images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(svg(14)), { density: 300 }).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...pngs]));
console.log("icons written");
