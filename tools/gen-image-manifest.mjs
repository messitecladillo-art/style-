#!/usr/bin/env node
/* 从数据生成/更新图片检索清单。
   - 已存在的条目原样保留（人工改过的 query、file、sources 不会被覆盖）
   - 只为新出现的图片条目追加初稿
   - 已经改成程序样张的条目会被移除
   用法：node tools/gen-image-manifest.mjs */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "tools", "image-manifest.mjs");

const sandbox = { window: {}, console };
vm.createContext(sandbox);
const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sandbox, { filename: rel });

run("data/taxonomy.js");
run("data/manifest.js");
for (const shard of sandbox.window.ART_ATLAS_MANIFEST.shards) run("data/styles/" + shard.file);

const styles = sandbox.window.ART_ATLAS.styles.filter((s) => s.preview && s.preview.kind === "image");

function cleanName(name) {
  return String(name).replace(/\s+(Art|Arts|Painting|Photography|Architecture|School|Movement)$/i, "").trim();
}

function queryFor(s) {
  const base = cleanName(s.name.en);
  let suffix = "";
  if (s.category === "architecture") suffix = " building";
  else if (s.category === "photo-film") {
    if (/film|cinema|noir/i.test(base)) suffix = "";
    else if (/wave|neorealism|anime/i.test(base)) suffix = " film";
    else suffix = " photography";
  } else if (s.category === "painting" || s.category === "school") suffix = " painting";
  else if (s.category === "ancient" || s.category === "sacred") suffix = " art";
  else if (s.category === "craft") suffix = "";
  return (base + suffix).replace(/"/g, "");
}

// 读取旧清单，按 id 保留
const existing = new Map();
if (fs.existsSync(OUT)) {
  const mod = await import(pathToFileURL(OUT).href + "?t=" + Date.now());
  for (const item of mod.IMAGE_MANIFEST) existing.set(item.id, item);
}

const kept = [];
const added = [];
for (const s of styles) {
  if (existing.has(s.id)) kept.push(existing.get(s.id));
  else {
    const item = { id: s.id, query: queryFor(s) };
    added.push(item);
    kept.push(item);
  }
}

function line(item) {
  const parts = ['id: "' + item.id + '"', 'query: "' + item.query + '"'];
  for (const key of ["cle", "met", "ov", "file"]) {
    if (item[key]) parts.push(key + ': "' + item[key] + '"');
  }
  if (item.sources) parts.push("sources: " + JSON.stringify(item.sources));
  return "  { " + parts.join(", ") + " }";
}

const out = `/* 图片抓取清单
   初稿由 tools/gen-image-manifest.mjs 生成；file 为人工指定的精确文件，优先于 query。
   已存在的条目会被保留，可安全重复运行。抓完用 node tools/contact-sheet.mjs 核对。 */

export const IMAGE_MANIFEST = [
${kept.map(line).join(",\n")}
];
`;

fs.writeFileSync(OUT, out, "utf8");
const dropped = [...existing.keys()].filter((id) => !styles.some((s) => s.id === id));
console.log(`图片条目 ${kept.length}（新增 ${added.length}，移除 ${dropped.length}）`);
if (added.length) console.log("新增：" + added.map((a) => a.id).join(", "));
if (dropped.length) console.log("移除：" + dropped.join(", "));
