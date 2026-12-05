#!/usr/bin/env node
/* 生成审图板：把已抓取的图片排成网格，人工核对是否切题。
   用法：node tools/contact-sheet.mjs
   产出：.preview/contact-sheet.html（用浏览器打开或交给 Playwright 截图）*/

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const CREDITS = path.join(ROOT, "assets", "img", "credits.json");
const OUT = path.join(ROOT, ".preview", "contact-sheet.html");

if (!fs.existsSync(CREDITS)) {
  console.error("还没有 credits.json，先运行 node tools/fetch-images.mjs");
  process.exit(1);
}

const map = JSON.parse(fs.readFileSync(CREDITS, "utf8"));
const entries = Object.entries(map).sort(([a], [b]) => a.localeCompare(b));

const cards = entries.map(([id, m]) => `
  <figure>
    <img src="../${m.src}" alt="">
    <figcaption>
      <b>${id}</b>
      <span>${(m.alt || "").slice(0, 90)}</span>
      <em>${m.license || ""} · ${Math.round((m.bytes || 0) / 1024)} KB</em>
    </figcaption>
  </figure>`).join("");

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<title>审图板 · ${entries.length} 张</title>
<style>
  body { margin: 0; padding: 24px; background: #f5f1e8; color: #191713;
         font: 12px/1.5 "PingFang SC","Microsoft YaHei",sans-serif; }
  h1 { font: 400 26px/1.2 Georgia,serif; margin: 0 0 4px; }
  p.note { color: #5c554a; margin: 0 0 20px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  figure { margin: 0; border-top: 1px solid #191713; padding-top: 6px; }
  img { width: 100%; aspect-ratio: 4/3; object-fit: cover; background: #ede7da;
        border: 1px solid #d8d0bf; display: block; }
  figcaption { padding-top: 6px; display: flex; flex-direction: column; gap: 2px; }
  b { font-family: Consolas,monospace; font-size: 10px; }
  span { color: #5c554a; font-size: 10px; line-height: 1.4; }
  em { color: #8a8174; font-style: normal; font-size: 9px; }
</style></head>
<body>
  <h1>审图板</h1>
  <p class="note">共 ${entries.length} 张。检查：是否切题、是否横图、是否清晰、是否有水印或文字。发现问题改 image-manifest.mjs 后重抓。</p>
  <div class="grid">${cards}</div>
</body></html>`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html, "utf8");
console.log(`审图板已生成：${OUT}（${entries.length} 张）`);
