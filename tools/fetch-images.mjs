#!/usr/bin/env node
/* 从开放馆藏抓取条目图片与授权元数据（多源回退）。
   用法：
     node tools/fetch-images.mjs                      # 抓取缺失的
     node tools/fetch-images.mjs --id=ukiyo-e         # 只抓一条
     node tools/fetch-images.mjs --source=cle,met     # 限定源顺序
     node tools/fetch-images.mjs --limit=20           # 本轮最多抓 20 条
     node tools/fetch-images.mjs --force              # 全部重抓（保留已有元数据）
     node tools/fetch-images.mjs --meta-only          # 只重建授权元数据，不下载
     node tools/fetch-images.mjs --exclude=commons    # 跳过依赖 Commons 的条目
   产出：
     assets/img/styles/<id>.jpg
     data/images.js                                   # 运行时合并到 preview
     assets/img/credits.json                          # 审计用
*/

import fs from "node:fs";
import path from "node:path";
import { IMAGE_MANIFEST } from "./image-manifest.mjs";
import { SOURCES, sleep } from "./sources.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMG_DIR = path.join(ROOT, "assets", "img", "styles");
const DATA_IMAGES = path.join(ROOT, "data", "images.js");
const CREDITS = path.join(ROOT, "assets", "img", "credits.json");
const UA = "ArtAtlas/0.2 (local educational art-style reference)";
const MAX_BYTES = 1_400_000;

const args = process.argv.slice(2);
const onlyId = (args.find((a) => a.startsWith("--id=")) || "").split("=")[1];
const force = args.includes("--force");
const metaOnly = args.includes("--meta-only");
const excludeArg = (args.find((a) => a.startsWith("--exclude=")) || "").split("=")[1];
const exclude = excludeArg ? new Set(excludeArg.split(",").map((x) => x.trim())) : null;
const limitArg = Number((args.find((a) => a.startsWith("--limit=")) || "").split("=")[1]);
const limit = Number.isFinite(limitArg) && limitArg > 0 ? limitArg : Infinity;
const sourceArg = (args.find((a) => a.startsWith("--source=")) || "").split("=")[1];
const defaultOrder = sourceArg
  ? sourceArg.split(",").map((s) => s.trim()).filter((s) => SOURCES[s])
  : ["cle", "met", "ov", "commons"];

function isImage(buf) {
  if (buf.length < 2048) return false;
  const jpg = buf[0] === 0xff && buf[1] === 0xd8;
  const png = buf[0] === 0x89 && buf[1] === 0x50;
  const webp = buf.slice(0, 4).toString() === "RIFF" && buf.slice(8, 12).toString() === "WEBP";
  return jpg || png || webp;
}

async function download(url) {
  let wait = 8000;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.status === 429 || res.status >= 500) {
      const retry = Number(res.headers.get("retry-after")) * 1000;
      const delay = Number.isFinite(retry) && retry > 0 ? Math.min(retry, 90000) : wait;
      console.warn(`    图片限流 ${res.status}，${Math.round(delay / 1000)}s 后重试`);
      await sleep(delay);
      wait = Math.min(wait * 2, 90000);
      continue;
    }
    if (!res.ok) throw new Error(`image ${res.status}`);
    const len = Number(res.headers.get("content-length"));
    if (Number.isFinite(len) && len > MAX_BYTES) throw new Error(`图片过大 ${Math.round(len / 1024)}KB`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (!isImage(buf)) throw new Error("返回内容不是图片");
    if (buf.length > MAX_BYTES) throw new Error(`图片过大 ${Math.round(buf.length / 1024)}KB`);
    return buf;
  }
  throw new Error("图片连续限流");
}

function writeOutputs(map) {
  const sorted = {};
  Object.keys(map).sort().forEach((k) => { sorted[k] = map[k]; });
  const js = "/* 由 tools/fetch-images.mjs 生成，请勿手改。 */\n" +
    "window.ART_ATLAS_IMAGES = " + JSON.stringify(sorted, null, 2) + ";\n";
  fs.writeFileSync(DATA_IMAGES, js, "utf8");
  fs.writeFileSync(CREDITS, JSON.stringify(sorted, null, 2), "utf8");
}

async function main() {
  fs.mkdirSync(IMG_DIR, { recursive: true });
  // --force 只影响“是否跳过已存在文件”，不能丢弃既有授权元数据
  let map = {};
  if (fs.existsSync(CREDITS)) {
    try { map = JSON.parse(fs.readFileSync(CREDITS, "utf8")); } catch { map = {}; }
  }

  let items = IMAGE_MANIFEST;
  if (onlyId) items = items.filter((i) => i.id === onlyId);
  if (!items.length) {
    console.error("清单中没有匹配的 id：" + onlyId);
    process.exit(1);
  }

  let ok = 0, skipped = 0, failed = 0, attempts = 0;
  for (const item of items) {
    const dest = path.join(IMG_DIR, item.id + ".jpg");
    const exists = fs.existsSync(dest);
    if (!metaOnly && !force && exists && map[item.id]) {
      skipped++;
      continue;
    }
    if (attempts >= limit) break;
    attempts++;

    const order = (item.sources || defaultOrder).filter((k) => !exclude || !exclude.has(k));
    if (!order.length) { skipped++; continue; }
    let done = false;
    const errors = [];
    for (const key of order) {
      const src = SOURCES[key];
      if (!src) continue;
      try {
        const hit = await src.resolve(item);
        if (!hit) { errors.push(`${key}:无合格结果`); continue; }
        let bytes;
        if (metaOnly) {
          if (!exists) { errors.push(`${key}:本地缺文件`); continue; }
          bytes = fs.statSync(dest).size;
        } else {
          const buf = await download(hit.imageUrl);
          fs.writeFileSync(dest, buf);
          bytes = buf.length;
        }
        map[item.id] = {
          src: "assets/img/styles/" + item.id + ".jpg",
          alt: hit.title ? hit.title.slice(0, 160) : item.query,
          credit: hit.credit,
          license: hit.license,
          source: src.label,
          sourceUrl: hit.sourceUrl,
          bytes: bytes
        };
        ok++;
        console.log(`✓ ${item.id.padEnd(24)} ${String(Math.round(bytes / 1024)).padStart(4)}KB  ${key}  ${hit.license}${metaOnly ? "  (仅元数据)" : ""}`);
        done = true;
        break;
      } catch (err) {
        errors.push(`${key}:${err.message}`);
      }
    }
    if (!done) {
      failed++;
      console.warn(`✗ ${item.id}  ${errors.join(" | ")}`);
    }
    await sleep(metaOnly ? 250 : 600);
  }

  writeOutputs(map);
  console.log(`\n完成：${ok} 张新图，${skipped} 张跳过，${failed} 张失败；累计 ${Object.keys(map).length}/${IMAGE_MANIFEST.length}。`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
