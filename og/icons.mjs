// 사이트 아이콘을 다시 뽑는다: `node og/icons.mjs`
// public/favicon.svg 를 크기별 PNG 와 favicon.ico 로 만든다(Safari, 아이폰 홈 화면, 카카오톡용).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { chromium } = require("/usr/local/lib/node_modules/playwright");
const svg = readFileSync("public/favicon.svg", "utf8");

const browser = await chromium.launch();
const page = await browser.newPage();
const render = async (size, out, pad = 0, bg = "transparent") => {
  await page.setViewportSize({ width: size, height: size });
  const inner = size - pad * 2;
  await page.setContent(
    `<body style="margin:0;background:${bg}"><div style="width:${size}px;height:${size}px;display:grid;place-items:center">` +
      svg.replace("<svg ", `<svg width="${inner}" height="${inner}" `) +
      `</div></body>`,
  );
  await page.screenshot({ path: out, omitBackground: bg === "transparent" });
};

await render(16, "/tmp/fav16.png");
await render(32, "/tmp/fav32.png");
await render(48, "/tmp/fav48.png");
await render(32, "public/favicon-32.png");
await render(192, "public/icon-192.png");
await render(512, "public/icon-512.png");
// 아이폰은 모서리를 직접 깎으니 꽉 찬 배경으로 준다.
await render(180, "public/apple-touch-icon.png", 0, "#0b0820");
await browser.close();
execFileSync("convert", ["/tmp/fav16.png", "/tmp/fav32.png", "/tmp/fav48.png", "public/favicon.ico"]);
console.log("saved icons");
