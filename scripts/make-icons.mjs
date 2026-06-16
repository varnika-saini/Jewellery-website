// Generates all raster app icons with the Fioree "F" mark on a rose-gold
// gradient. Pure Node — no dependencies. Run with:
//   node scripts/make-icons.mjs
//
// Outputs:
//   src/app/apple-icon.png   180x180  (iPhone/iPad home screen)
//   public/icon-192.png      192x192  (Android / PWA)
//   public/icon-512.png      512x512  (Android / PWA, splash & install)
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

// Brand colors (lavender gradient with soft lilac-white "F")
const c1 = [142, 124, 195]; // #8E7CC3 (top-left)
const c2 = [94, 79, 148]; // #5E4F94 (bottom-right)
const cream = [250, 248, 253]; // #FAF8FD

// "F" mark geometry as fractions of the canvas, so it scales to any size and
// stays inside the central "safe zone" required for Android maskable icons.
const fracRects = [
  { x: 0.3667, y: 0.25, w: 0.0889, h: 0.5111 }, // vertical stem
  { x: 0.3667, y: 0.25, w: 0.2889, h: 0.0889 }, // top bar
  { x: 0.3667, y: 0.4667, w: 0.2222, h: 0.0833 }, // middle bar
];

// --- Minimal PNG writer ---
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++)
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function makePng(size) {
  const rects = fracRects.map((r) => ({
    x: r.x * size,
    y: r.y * size,
    w: r.w * size,
    h: r.h * size,
  }));
  const inRect = (x, y, r) =>
    x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;

  const raw = Buffer.alloc((size * 4 + 1) * size);
  let p = 0;
  for (let y = 0; y < size; y++) {
    raw[p++] = 0; // filter: none
    for (let x = 0; x < size; x++) {
      const isF = rects.some((r) => inRect(x, y, r));
      let rgb;
      if (isF) {
        rgb = cream;
      } else {
        const t = (x + y) / (size + size);
        rgb = [
          Math.round(c1[0] + (c2[0] - c1[0]) * t),
          Math.round(c1[1] + (c2[1] - c1[1]) * t),
          Math.round(c1[2] + (c2[2] - c1[2]) * t),
        ];
      }
      raw[p++] = rgb[0];
      raw[p++] = rgb[1];
      raw[p++] = rgb[2];
      raw[p++] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const targets = [
  { size: 180, path: "../src/app/apple-icon.png" },
  { size: 192, path: "../public/icon-192.png" },
  { size: 512, path: "../public/icon-512.png" },
];

for (const { size, path } of targets) {
  const png = makePng(size);
  writeFileSync(new URL(path, import.meta.url), png);
  console.log(`Wrote ${path.replace("../", "")} (${size}x${size}, ${png.length} bytes)`);
}
