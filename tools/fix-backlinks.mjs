/* 补齐关系回链。
   默认只报告；加 --write 才写入分片文件。
   用法：
     node tools/fix-backlinks.mjs           # 列出缺回链的关系
     node tools/fix-backlinks.mjs --write   # 在对方条目补一条逆关系
   逆映射：influence↔origin、parallel↔parallel、reaction→influence、branch→origin */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");
const WRITE = process.argv.includes("--write");

const sb = { window: {}, console };
vm.createContext(sb);
const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sb, { filename: rel });
run("data/taxonomy.js");
run("data/manifest.js");
for (const sh of sb.window.ART_ATLAS_MANIFEST.shards) run("data/styles/" + sh.file);

const S = sb.window.ART_ATLAS.styles;
const by = Object.fromEntries(S.map((s) => [s.id, s]));
const INVERSE = { influence: "origin", origin: "influence", parallel: "parallel", reaction: "influence", branch: "origin" };

const missing = [];
for (const s of S) {
  for (const r of s.relations || []) {
    const other = by[r.target];
    if (!other) continue;
    if ((other.relations || []).some((x) => x.target === s.id)) continue;
    missing.push({ from: s.id, to: r.target, type: r.type, add: INVERSE[r.type] || "parallel" });
  }
}

console.log("缺回链：" + missing.length);
if (!WRITE) {
  missing.forEach((m) => console.log("  " + m.from + " --" + m.type + "--> " + m.to + "   建议在 " + m.to + " 加 " + m.add));
  process.exit(0);
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const fileOf = {};
for (const sh of sb.window.ART_ATLAS_MANIFEST.shards) {
  const txt = fs.readFileSync(path.join(ROOT, "data", "styles", sh.file), "utf8");
  for (const s of S) {
    if (new RegExp('id:\\s*"' + esc(s.id) + '"').test(txt)) fileOf[s.id] = sh.file;
  }
}

const grouped = {};
for (const m of missing) {
  const f = fileOf[m.to];
  if (!f) { console.log("找不到分片：" + m.to); continue; }
  (grouped[f] = grouped[f] || []).push(m);
}

let added = 0;
for (const [file, list] of Object.entries(grouped)) {
  const p = path.join(ROOT, "data", "styles", file);
  let text = fs.readFileSync(p, "utf8");
  // 同一目标条目可能被多条关系指向，按条目聚合后一次性插入
  const perTarget = {};
  for (const m of list) (perTarget[m.to] = perTarget[m.to] || []).push(m);
  for (const [targetId, items] of Object.entries(perTarget)) {
    const idIdx = text.search(new RegExp('id:\\s*"' + esc(targetId) + '"'));
    if (idIdx < 0) { console.log("MISS " + targetId); continue; }
    const relIdx = text.indexOf("relations:", idIdx);
    const endIdx = text.indexOf("],", relIdx);
    if (relIdx < 0 || endIdx < 0) { console.log("MISS rel " + targetId); continue; }
    const block = text.slice(relIdx, endIdx);
    const lines = items
      .filter((m, i, arr) => arr.findIndex((x) => x.from === m.from) === i)
      .map((m) => '    { target: "' + m.from + '", type: "' + m.add + '" },\n')
      .join("");
    // 保证原最后一条关系以逗号结尾，再追加新行
    let trimmed = block.replace(/\s*$/, "");
    const lastLine = trimmed.split("\n").pop();
    if (lastLine && lastLine.trim().startsWith("{" ) && !lastLine.trim().endsWith(",")) {
      trimmed += ",";
    }
    const next = trimmed + "\n" + lines + "  ";
    text = text.slice(0, relIdx) + next + text.slice(endIdx);
    added += lines.split("\n").length - 1;
  }
  fs.writeFileSync(p, text, "utf8");
}
console.log("已写入回链：" + added);
