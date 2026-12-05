#!/usr/bin/env node
/* 打印覆盖统计：类别、地区、媒介、题材、年代分布、图片来源与来源覆盖率。
   用法：node tools/stats.mjs [--json] */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");
const asJson = process.argv.includes("--json");

const sandbox = { window: {}, console };
vm.createContext(sandbox);
const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sandbox, { filename: rel });

run("data/taxonomy.js");
run("data/manifest.js");
run("data/images.js");
for (const shard of sandbox.window.ART_ATLAS_MANIFEST.shards) {
  run("data/styles/" + shard.file);
}

const A = sandbox.window.ART_ATLAS;
const T = sandbox.window.ART_ATLAS_TAXONOMY;
const IMG = sandbox.window.ART_ATLAS_IMAGES || {};
const styles = A.styles;

function tally(list, keyFn) {
  const map = new Map();
  for (const s of styles) {
    const keys = keyFn(s);
    for (const k of [].concat(keys)) map.set(k, (map.get(k) || 0) + 1);
  }
  return map;
}

const byCategory = tally(styles, (s) => s.category);
const byRegion = tally(styles, (s) => s.regions || []);
const byMedia = tally(styles, (s) => s.media || []);
const byTheme = tally(styles, (s) => s.themes || []);
const imageStyles = styles.filter((s) => s.preview && s.preview.kind === "image");
const withImageMeta = styles.filter((s) => IMG[s.id]);
const sources = styles.map((s) => (s.sources || []).length);
const relationCount = styles.reduce((n, s) => n + (s.relations || []).length, 0);

const decades = new Map();
for (const s of styles) {
  const y = Number(s.period && s.period.start);
  if (!Number.isFinite(y)) continue;
  const bucket = Math.floor(y / 100) * 100;
  decades.set(bucket, (decades.get(bucket) || 0) + 1);
}

const provider = new Map();
for (const s of withImageMeta) {
  const label = (IMG[s.id].source || (/wikimedia/i.test(IMG[s.id].credit || "") ? "Wikimedia Commons" : "未标注"));
  provider.set(label, (provider.get(label) || 0) + 1);
}

if (asJson) {
  console.log(JSON.stringify({
    total: styles.length,
    images: imageStyles.length,
    imageMeta: withImageMeta.length,
    generated: styles.length - imageStyles.length,
    relations: relationCount,
    sourcesMissing: sources.filter((n) => n === 0).length,
    byCategory: Object.fromEntries(byCategory),
    provider: Object.fromEntries(provider)
  }, null, 2));
  process.exit(0);
}

const label = (arr, id) => (arr.find((x) => x.id === id) || {}).label || id;
const pad = (s, n) => String(s) + " ".repeat(Math.max(0, n - String(s).length));

console.log("艺格 · 覆盖统计");
console.log("条目 " + styles.length + " · 关系 " + relationCount + " 条 · 馆藏图 " + imageStyles.length +
  " · 程序样张 " + (styles.length - imageStyles.length) + " · 来源覆盖 " +
  Math.round((styles.length - sources.filter((n) => n === 0).length) / styles.length * 100) + "%");

console.log("\n类别");
T.categories.forEach((c) => {
  const n = byCategory.get(c.id) || 0;
  console.log("  " + pad(c.index + " " + c.label, 18) + pad(n, 4) + "█".repeat(n));
});

console.log("\n地区（多值）");
[...byRegion.entries()].sort((a, b) => b[1] - a[1]).forEach(([id, n]) => {
  console.log("  " + pad(label(T.regions, id), 14) + pad(n, 4) + "█".repeat(n));
});

console.log("\n媒介 top 10（多值）");
[...byMedia.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).forEach(([id, n]) => {
  console.log("  " + pad(label(T.media, id), 16) + pad(n, 4));
});

console.log("\n题材 top 10（多值）");
[...byTheme.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).forEach(([id, n]) => {
  console.log("  " + pad(label(T.themes, id), 16) + pad(n, 4));
});

console.log("\n图片来源");
[...provider.entries()].sort((a, b) => b[1] - a[1]).forEach(([k, n]) => {
  console.log("  " + pad(k, 26) + pad(n, 4));
});

console.log("\n起始年代分布（每世纪）");
[...decades.entries()].sort((a, b) => a[0] - b[0]).forEach(([d, n]) => {
  const tag = d < 0 ? "前" + Math.abs(d) : String(d);
  console.log("  " + pad(tag, 10) + pad(n, 3) + "█".repeat(n));
});
