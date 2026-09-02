/**
 * Extract a poster frame from every video in public/videos.
 *
 * Without posters, each tile has to pull a couple of megabytes of video just to
 * paint its first frame. A JPEG is a fraction of that, and Next's image
 * pipeline can then serve it as a properly sized WebP.
 *
 * Needs the dev server running (same origin, or the canvas is tainted) and
 * puppeteer available:
 *
 *     npm run dev
 *     node scripts/posters.mjs               # frame at 1.5s
 *     AT=4 ONLY=vlog-01 node scripts/posters.mjs   # retake one, later frame
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

let puppeteer;
try {
  puppeteer = require("puppeteer");
} catch {
  console.error(
    "puppeteer not found. Install it with:  npm i -D puppeteer\n" +
      "(or set NODE_PATH to a directory that has it)"
  );
  process.exit(1);
}

const BASE = process.env.BASE || "http://localhost:4321";
const AT = Number(process.env.AT || 1.5);
const ONLY = process.env.ONLY || "";
const HEIGHT = Number(process.env.HEIGHT || 1280);
const SRC_DIR = "public/videos";
const OUT_DIR = "public/images/films";

const files = fs
  .readdirSync(SRC_DIR)
  .filter((f) => f.endsWith(".mp4"))
  .filter((f) => !ONLY || f.includes(ONLY))
  .sort();

if (!files.length) {
  console.error(`no .mp4 files in ${SRC_DIR}`);
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

try {
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
} catch {
  console.error(`could not reach ${BASE} — is the dev server running?`);
  await browser.close();
  process.exit(1);
}

for (const file of files) {
  const src = `${BASE}/${SRC_DIR.replace("public/", "")}/${encodeURIComponent(file)}`;
  try {
    const dataUrl = await page.evaluate(
      async (src, at, height) => {
        const v = document.createElement("video");
        v.src = src;
        v.muted = true;
        v.playsInline = true;
        v.preload = "auto";

        await new Promise((res, rej) => {
          v.onloadedmetadata = res;
          v.onerror = () => rej(new Error("could not load"));
          setTimeout(() => rej(new Error("metadata timeout")), 30000);
        });

        v.currentTime = Math.min(at, Math.max(0, v.duration - 0.2));
        await new Promise((res, rej) => {
          v.onseeked = res;
          setTimeout(() => rej(new Error("seek timeout")), 30000);
        });

        const scale = Math.min(1, height / v.videoHeight);
        const c = document.createElement("canvas");
        c.width = Math.round(v.videoWidth * scale);
        c.height = Math.round(v.videoHeight * scale);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        return c.toDataURL("image/jpeg", 0.82);
      },
      src,
      AT,
      HEIGHT
    );

    const out = path.join(OUT_DIR, file.replace(/\.mp4$/, ".jpg"));
    const buf = Buffer.from(dataUrl.split(",")[1], "base64");
    fs.writeFileSync(out, buf);
    console.log(`${file.padEnd(24)} -> ${path.basename(out).padEnd(24)} ${Math.round(buf.length / 1024)}KB`);
  } catch (err) {
    console.error(`${file.padEnd(24)} FAILED: ${err.message}`);
  }
}

await browser.close();
