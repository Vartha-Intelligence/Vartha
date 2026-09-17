// Renders the two demo videos, their posters, the six cursor-card stills and the hero background.
// Needs: node 20+, ffmpeg on PATH (with libx264 and libvpx-vp9), `npm i` and `npx playwright install chromium`.
// Usage: npm run render            -> everything into ./out
//        node render.mjs demo1     -> just one video
//
// How it works: every animation in demo1.html / demo2.html is a pure function of time,
// exposed as window.render(t). We step t frame by frame, screenshot each frame, then encode.
// No screen recording, so every frame is sharp and the loop is exact.

import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const FPS = 30;
const only = process.argv[2];
const VIDEOS = [
  { file: "demo1.html", name: "vartha-demo-dashboard", poster: 12.0 },
  { file: "demo2.html", name: "vartha-demo-automation", poster: 11.5 },
].filter((v) => !only || v.file.startsWith(only));

fs.mkdirSync("out", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const ff = (...args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });

for (const v of VIDEOS) {
  const dir = `frames-${v.name}`;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir);
  await page.goto(`file://${process.cwd()}/${v.file}`);
  await page.waitForFunction(() => window.READY === true);
  const duration = await page.evaluate(() => window.DURATION);
  const total = Math.round(duration * FPS);
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.render(t), i / FPS);
    await page.screenshot({ path: `${dir}/f${String(i).padStart(4, "0")}.jpg`, type: "jpeg", quality: 95 });
  }
  await page.evaluate((t) => window.render(t), v.poster);
  await page.screenshot({ path: `out/${v.name}-poster.png` });

  const input = ["-framerate", String(FPS), "-i", `${dir}/f%04d.jpg`];
  const x264 = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart"];
  const vp9 = ["-c:v", "libvpx-vp9", "-b:v", "0", "-row-mt", "1", "-pix_fmt", "yuv420p"];
  ff(...input, ...x264, "-crf", "22", `out/${v.name}.mp4`);
  ff(...input, "-vf", "scale=1280:720", ...x264, "-crf", "24", `out/${v.name}-720p.mp4`);
  ff(...input, ...vp9, "-crf", "34", `out/${v.name}.webm`);
  ff(...input, "-vf", "scale=1280:720", ...vp9, "-crf", "36", `out/${v.name}-720p.webm`);
  ff("-i", `out/${v.name}-poster.png`, "-quality", "80", `out/${v.name}-poster.webp`);
  fs.rmSync(`out/${v.name}-poster.png`);
  console.log(`done: ${v.name} (${total} frames)`);
}

if (!only) {
  const stills = await browser.newPage({ viewport: { width: 2000, height: 1200 } });
  await stills.goto(`file://${process.cwd()}/stills.html`);
  await stills.waitForFunction(() => window.READY === true);
  const names = ["revenue", "leads", "alert", "automation", "reply", "home-screen"];
  for (let i = 0; i < names.length; i++) {
    const png = `out/card-${i + 1}-${names[i]}.png`;
    await (await stills.$(`#s${i + 1}`)).screenshot({ path: png });
    ff("-i", png, "-quality", "82", png.replace(".png", ".webp"));
    fs.rmSync(png);
  }
  await (await stills.$("#bg")).screenshot({ path: "out/hero-bg.png" });
  ff("-i", "out/hero-bg.png", "-quality", "82", "out/hero-bg.webp");
  fs.rmSync("out/hero-bg.png");
  console.log("done: stills");
}
await browser.close();
