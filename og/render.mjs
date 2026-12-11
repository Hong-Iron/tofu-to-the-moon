// 링크 미리보기 이미지를 다시 뽑는다: 미리보기 서버가 켜진 상태에서 `node og/render.mjs`
// og/og.html(800x400)을 2배 해상도로 찍어 public/og.jpg(1600x800)로 저장한다.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/playwright");
const url = process.argv[2] ?? "http://localhost:5173/og/og.html";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 400 }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
});
await page.screenshot({ path: "/tmp/og.png", clip: { x: 0, y: 0, width: 800, height: 400 } });
await browser.close();
execFileSync("convert", ["/tmp/og.png", "-strip", "-quality", "88", "public/og.jpg"]);
console.log("saved public/og.jpg");
