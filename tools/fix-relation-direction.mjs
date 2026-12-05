/* 一次性维护脚本：把关系方向校正为
   - origin 指向更早的风格（源自）
   - influence 指向更晚的风格（影响了谁）
   只改动 type 字段，不增删关系。用法：node tools/fix-relation-direction.mjs */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");
const sb = { window: {}, console };
vm.createContext(sb);
const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sb, { filename: rel });
run("data/taxonomy.js");
run("data/manifest.js");
for (const sh of sb.window.ART_ATLAS_MANIFEST.shards) run("data/styles/" + sh.file);
const S = sb.window.ART_ATLAS.styles;
const by = Object.fromEntries(S.map((s) => [s.id, s]));

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const changes = [];
for (const s of S) {
  for (const r of s.relations || []) {
    const t = by[r.target];
    if (!t) continue;
    const a = s.period.start;
    const b = t.period.start;
    if (r.type === "influence" && b < a - 8) changes.push({ src: s.id, target: r.target, from: "influence", to: "origin" });
    if (r.type === "origin" && b > a + 8) changes.push({ src: s.id, target: r.target, from: "origin", to: "influence" });
  }
}

const fileOf = {};
for (const sh of sb.window.ART_ATLAS_MANIFEST.shards) {
  const txt = fs.readFileSync(path.join(ROOT, "data", "styles", sh.file), "utf8");
  for (const s of S) {
    if (new RegExp('id:\\s*"' + esc(s.id) + '"').test(txt)) fileOf[s.id] = sh.file;
  }
}

let applied = 0, missed = 0;
const touched = new Set(changes.map((c) => fileOf[c.src]).filter(Boolean));
for (const file of touched) {
  const p = path.join(ROOT, "data", "styles", file);
  let text = fs.readFileSync(p, "utf8");
  for (const ch of changes.filter((c) => fileOf[c.src] === file)) {
    const idIdx = text.search(new RegExp('id:\\s*"' + esc(ch.src) + '"'));
    if (idIdx < 0) { missed++; console.log("MISS id", ch.src); continue; }
    const relIdx = text.indexOf("relations:", idIdx);
    const endIdx = text.indexOf("],", relIdx);
    if (relIdx < 0 || endIdx < 0) { missed++; console.log("MISS rel", ch.src); continue; }
    const block = text.slice(relIdx, endIdx);
    const re = new RegExp('(target:\\s*"' + esc(ch.target) + '"\\s*,\\s*type:\\s*")' + ch.from + '"');
    const next = block.replace(re, "$1" + ch.to + '"');
    if (next === block) { missed++; console.log("MISS line", ch.src, ch.target, ch.from); continue; }
    text = text.slice(0, relIdx) + next + text.slice(endIdx);
    applied++;
  }
  fs.writeFileSync(p, text, "utf8");
}
console.log("changes", changes.length, "applied", applied, "missed", missed);
