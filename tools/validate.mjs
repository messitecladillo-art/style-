#!/usr/bin/env node
/* 数据校验器
   直接执行真实数据分片（node:vm），不维护 JSON 副本。
   用法：node tools/validate.mjs [--strict]
   --strict：把“待抓取图片 / 缺来源 / 关系未回链”等警告也视为失败。 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { RECIPE_NAMES, WEB_RECIPE_NAMES } from "./recipe-names.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const strict = process.argv.includes("--strict");

const sandbox = { window: {}, console };
vm.createContext(sandbox);

function run(rel) {
  const file = path.join(ROOT, rel);
  const code = fs.readFileSync(file, "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

const manifestCode = fs.readFileSync(path.join(ROOT, "data", "manifest.js"), "utf8");
vm.runInContext(manifestCode, sandbox, { filename: "data/manifest.js" });
const manifest = sandbox.window.ART_ATLAS_MANIFEST;

run("data/taxonomy.js");
run("data/version.js");
run("data/images.js");
for (const shard of manifest.shards) {
  run("data/styles/" + shard.file);
}

const T = sandbox.window.ART_ATLAS_TAXONOMY;
const styles = sandbox.window.ART_ATLAS.styles || [];
const images = sandbox.window.ART_ATLAS_IMAGES || {};
const version = sandbox.window.ART_ATLAS_VERSION;

const errors = [];
const warnings = [];
const fileCache = {};

function sourceOf(id) {
  for (const shard of manifest.shards) {
    const rel = "data/styles/" + shard.file;
    if (!fileCache[rel]) fileCache[rel] = fs.readFileSync(path.join(ROOT, rel), "utf8").split(/\r?\n/);
    const idx = fileCache[rel].findIndex((line) => line.includes('id: "' + id + '"'));
    if (idx !== -1) return rel + ":" + (idx + 1);
  }
  return "data/styles/?";
}

function err(id, msg) {
  errors.push(sourceOf(id) + "  [" + id + "] " + msg);
}

function warn(id, msg) {
  warnings.push(sourceOf(id) + "  [" + id + "] " + msg);
}

const catIds = new Set(T.categories.map((x) => x.id));
const regionIds = new Set(T.regions.map((x) => x.id));
const mediaIds = new Set(T.media.map((x) => x.id));
const themeIds = new Set(T.themes.map((x) => x.id));
const relIds = new Set(T.relationTypes.map((x) => x.id));
const precisionIds = new Set(T.precision);
const recipeIds = new Set(RECIPE_NAMES);
const webRecipeIds = new Set(WEB_RECIPE_NAMES);

const seen = new Map();
const names = new Map();

for (const s of styles) {
  const id = s.id;
  const at = (m) => err(id, m);

  if (seen.has(id)) at("id 重复");
  seen.set(id, s);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id || "")) at("id 必须是小写 ASCII slug");
  if (!s.name || !s.name.zh || !s.name.en) at("缺少中英文名");

  const display = s.name && s.name.zh;
  if (display) {
    if (names.has(display)) at("中文名与 " + names.get(display) + " 重复");
    names.set(display, id);
  }

  if (!catIds.has(s.category)) at("未知类别：" + s.category);
  if (!s.period || !Number.isInteger(s.period.start)) at("period.start 必须是整数");
  if (s.period && s.period.end !== null && !Number.isInteger(s.period.end)) at("period.end 必须是整数或 null");
  if (s.period && s.period.end !== null && s.period.end < s.period.start) at("period.end 早于 start");
  if (s.period && !precisionIds.has(s.period.precision)) at("precision 非法：" + s.period.precision);

  if (!Array.isArray(s.regions) || !s.regions.length) at("至少一个地区");
  (s.regions || []).forEach((r) => { if (!regionIds.has(r)) at("未知地区：" + r); });
  if (!Array.isArray(s.media) || !s.media.length) at("至少一个媒介");
  (s.media || []).forEach((m) => { if (!mediaIds.has(m)) at("未知媒介：" + m); });
  if (!Array.isArray(s.themes) || !s.themes.length) at("至少一个题材");
  (s.themes || []).forEach((m) => { if (!themeIds.has(m)) at("未知题材：" + m); });

  if (!s.summary) at("缺少 summary");
  if (s.summary && [...s.summary].length > 42) at("summary 超过 42 字（" + [...s.summary].length + "）");
  if (!s.description) at("缺少 description");
  if (s.description && [...s.description].length < 85) warn(id, "description 偏短（" + [...s.description].length + " 字）");

  if (!Array.isArray(s.traits) || s.traits.length < 4) at("traits 至少 4 条");
  if (s.traits && s.traits.length > 6) at("traits 不超过 6 条");

  if (!Array.isArray(s.palette) || s.palette.length !== 5) at("palette 必须恰好 5 色");
  (s.palette || []).forEach((c) => { if (!/^#[0-9a-f]{6}$/.test(c)) at("色值非法：" + c); });

  if (!Array.isArray(s.relations) || s.relations.length < 2) at("relations 至少 2 条");
  if (s.relations && s.relations.length > 16) warn(id, "relations 超过 16 条");
  (s.relations || []).forEach((r) => {
    if (!r || !r.target) at("关系缺少 target");
    if (r && r.target === id) at("关系不能指向自身");
    if (r && !relIds.has(r.type)) at("关系类型非法：" + r.type);
  });

  if (!s.preview || !["image", "svg", "web"].includes(s.preview.kind)) at("preview.kind 非法");
  if (s.preview) {
    if (s.preview.kind === "image") {
      if (!s.preview.src) at("image 模式缺少 src");
      if (s.preview.src && !/\.(jpg|jpeg|png|webp)$/i.test(s.preview.src)) at("图片扩展名不合法");
      if (s.preview.src) {
        const abs = path.join(ROOT, s.preview.src);
        if (!fs.existsSync(abs)) at("图片文件不存在：" + s.preview.src);
        if (!images[id]) warn(id, "images.js 中没有元数据，需运行 fetch-images");
        const effectiveCredit = (images[id] && images[id].credit) || s.preview.credit;
        if (!effectiveCredit || effectiveCredit === "待抓取") warn(id, "图片署名待抓取");
      }
      if (s.preview.license && !/^(public domain|pd|cc0|cc by)/i.test(s.preview.license)) {
        at("许可不在白名单：" + s.preview.license);
      }
    } else {
      if (s.preview.kind === "web") {
        if (!webRecipeIds.has(s.preview.recipe)) at("未知网页样张配方：" + s.preview.recipe);
      } else if (!recipeIds.has(s.preview.recipe)) {
        at("未知样张配方：" + s.preview.recipe);
      }
    }
  }

  // 可选的真实设计令牌（平台生态条目），用于界面演示覆盖
  if (s.ui !== undefined && s.ui !== null) {
    const UI_KEYS = new Set([
      "bg", "surface", "surface2", "ink", "muted", "line", "accent", "accentInk",
      "radius", "font", "tracking", "shadow", "border", "upper", "glow", "pattern"
    ]);
    const UI_COLORS = ["bg", "surface", "surface2", "ink", "muted", "line", "accent", "accentInk"];
    if (typeof s.ui !== "object" || Array.isArray(s.ui)) {
      at("ui 必须是对象");
    } else {
      for (const key of Object.keys(s.ui)) {
        if (!UI_KEYS.has(key)) at("ui 字段不在白名单：" + key);
      }
      for (const key of UI_COLORS) {
        const v = s.ui[key];
        if (v !== undefined && !/^#[0-9a-fA-F]{6}$/.test(String(v))) {
          at(`ui.${key} 必须是 #rrggbb（透明派生交给 CSS，不写 rgba）：${v}`);
        }
      }
      for (const key of ["radius", "tracking"]) {
        const v = s.ui[key];
        if (v !== undefined && !/^-?[\d.]+(px|em|rem|%)$/.test(String(v))) {
          at(`ui.${key} 必须带单位：${v}`);
        }
      }
      for (const key of ["upper", "glow"]) {
        const v = s.ui[key];
        if (v !== undefined && typeof v !== "boolean") at(`ui.${key} 必须是布尔值`);
      }
      for (const [key, v] of Object.entries(s.ui)) {
        if (typeof v === "string" && /[;{}<>]/.test(v)) {
          at(`ui.${key} 含禁止字符（会破坏行内样式）：${v}`);
        }
      }
    }
  }

  // 可选的视觉语法族覆盖（与 assets/js/motif.js 的 FAMILIES 保持同步）
  if (s.grammar !== undefined && s.grammar !== null) {
    const GRAMMAR_KEYS = new Set([
      "sacred", "classical", "eastasian", "organic", "deco", "construct",
      "swiss", "brutal", "pop", "psychedelic", "neon", "pixel",
      "textile", "collage", "cinema", "type", "glass", "platform", "primal"
    ]);
    if (typeof s.grammar !== "string" || !GRAMMAR_KEYS.has(s.grammar)) {
      at("grammar 不是已知的视觉语法族：" + s.grammar);
    }
  }

  if (!Array.isArray(s.sources) || !s.sources.length) at("至少 1 条来源");
  (s.sources || []).forEach((src) => {
    if (!src || !/^https?:\/\//.test(src.url || "")) at("来源链接不合法：" + (src && src.url));
  });

  if (!Array.isArray(s.keywords) || !s.keywords.length) at("至少 1 个关键词");
}

// 关系目标必须存在
for (const s of styles) {
  (s.relations || []).forEach((r) => {
    if (r && r.target && !seen.has(r.target)) {
      err(s.id, "关系目标不存在：" + r.target);
    }
  });
}

// 关系回链提示（不强制类型，只要求对方至少提到本条目）
for (const s of styles) {
  (s.relations || []).forEach((r) => {
    const other = seen.get(r.target);
    if (!other) return;
    const back = (other.relations || []).some((x) => x.target === s.id);
    if (!back) warn(s.id, "→ " + r.target + " 没有回链");
  });
}

// 计数
const expected = version.total;
if (styles.length !== expected) errors.push("总条数 " + styles.length + "，应为 " + expected);

for (const shard of manifest.shards) {
  const n = styles.filter((s) => s.category === shard.category).length;
  if (n !== shard.expected) {
    errors.push("类别 " + shard.category + " 有 " + n + " 条，manifest 期望 " + shard.expected);
  }
}

// 图片目录精确大小写比对
const imgDir = path.join(ROOT, "assets", "img", "styles");
if (fs.existsSync(imgDir)) {
  const actual = new Set(fs.readdirSync(imgDir));
  for (const s of styles) {
    if (s.preview && s.preview.kind === "image" && s.preview.src) {
      const base = path.basename(s.preview.src);
      if (!actual.has(base)) err(s.id, "图片文件名大小写或名称不匹配：" + base);
    }
  }
}

// 输出
const byCat = T.categories.map((c) => {
  const n = styles.filter((s) => s.category === c.id).length;
  return c.index + " " + c.label + " " + n;
}).join(" · ");

console.log("艺格数据校验");
console.log("条目：" + styles.length + " / " + expected);
console.log("分类：" + byCat);
console.log("图片：" + styles.filter((s) => s.preview && s.preview.kind === "image").length + " 条 · 样张：" + styles.filter((s) => s.preview && s.preview.kind !== "image").length + " 条");
console.log("错误：" + errors.length + " · 警告：" + warnings.length);

if (warnings.length) {
  console.log("\n警告（前 40 条）：");
  warnings.slice(0, 40).forEach((w) => console.log("  ! " + w));
  if (warnings.length > 40) console.log("  … 另有 " + (warnings.length - 40) + " 条");
}

if (errors.length) {
  console.log("\n错误：");
  errors.forEach((e) => console.log("  × " + e));
  process.exit(1);
}

if (strict && warnings.length) {
  console.log("\n--strict：警告视为失败");
  process.exit(1);
}

console.log("\n通过。");
