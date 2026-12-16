/* 零依赖测试套件 —— `npm test`
   不需要浏览器、不需要 npm install，CI 里能直接跑。

   1. 数据校验（validate --strict）
   2. 全量 JS 语法
   3. CSS 括号配对
   4. index.html 脚本顺序与 data/manifest.js 一致
   5. 217 条变体指纹唯一
   6. 217 条图表数据签名唯一 */

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

const results = [];
function check(name, pass, detail) {
  results.push({ name, pass, detail });
  console.log((pass ? "  PASS  " : "  FAIL  ") + name + (detail ? "\n          " + detail : ""));
}

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

console.log("\n艺格 · 测试套件\n" + "─".repeat(56));

/* ---------- 1. 数据校验 ---------- */
{
  const r = spawnSync(process.execPath, [join(ROOT, "tools/validate.mjs"), "--strict"], { encoding: "utf8" });
  const out = (r.stdout || "") + (r.stderr || "");
  const tail = out.trim().split("\n").slice(-2).join(" / ");
  check("数据校验 validate --strict", r.status === 0, r.status === 0 ? tail : out.trim().split("\n").slice(-12).join("\n          "));
}

/* ---------- 2. JS 语法 ---------- */
{
  const files = [...walk(join(ROOT, "assets/js")), ...walk(join(ROOT, "data"))].filter((f) => f.endsWith(".js"));
  const bad = [];
  for (const f of files) {
    try {
      new vm.Script(readFileSync(f, "utf8"), { filename: f });
    } catch (e) {
      bad.push(relative(ROOT, f) + "：" + e.message);
    }
  }
  check("JS 语法（" + files.length + " 个脚本）", bad.length === 0, bad.join("\n          "));
}

/* ---------- 3. CSS 括号配对 ---------- */
{
  const dir = join(ROOT, "assets/css");
  const bad = [];
  let n = 0;
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".css"))) {
    n++;
    const s = readFileSync(join(dir, f), "utf8");
    let open = 0, close = 0;
    for (const c of s) { if (c === "{") open++; else if (c === "}") close++; }
    if (open !== close) bad.push(f + "：{ " + open + " 个，} " + close + " 个");
  }
  check("CSS 括号配对（" + n + " 个文件）", bad.length === 0, bad.join("\n          "));
}

/* ---------- 4. 脚本顺序 ---------- */
{
  const html = readFileSync(join(ROOT, "index.html"), "utf8");
  const inHtml = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const manifest = readFileSync(join(ROOT, "data/manifest.js"), "utf8");
  const inManifest = [...manifest.matchAll(/"(data\/[^"]+\.js)"/g)].map((m) => m[1]);
  const missing = inManifest.filter((s) => !inHtml.includes(s));
  const dup = inHtml.filter((s, i) => inHtml.indexOf(s) !== i);
  const notExist = inHtml.filter((s) => !existsSync(join(ROOT, s)));
  const ok = missing.length === 0 && dup.length === 0 && notExist.length === 0;
  const detail = [
    missing.length ? "manifest 里有但 index.html 没引入：" + missing.join(", ") : "",
    dup.length ? "重复引入：" + dup.join(", ") : "",
    notExist.length ? "文件不存在：" + notExist.join(", ") : ""
  ].filter(Boolean).join("\n          ");
  check("脚本顺序与 manifest 一致（" + inHtml.length + " 个）", ok, detail);
}

/* ---------- 5 & 6. 变体与图表唯一性（在 vm 沙箱里跑真实脚本） ---------- */
{
  const noop = () => {};
  const mkEl = () => ({
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: noop,
    removeEventListener: noop,
    classList: { add: noop, remove: noop, contains: () => false, toggle: noop },
    style: { setProperty: noop, removeProperty: noop },
    setAttribute: noop,
    removeAttribute: noop,
    getAttribute: () => null,
    appendChild: noop,
    removeChild: noop,
    insertAdjacentHTML: noop,
    closest: () => null,
    contains: () => false,
    focus: noop,
    scrollIntoView: noop,
    getBoundingClientRect: () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 }),
    dataset: {},
    children: [],
    innerHTML: "",
    textContent: ""
  });
  const doc = {
    documentElement: mkEl(),
    body: mkEl(),
    head: mkEl(),
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    createElement: () => mkEl(),
    createDocumentFragment: () => mkEl(),
    addEventListener: noop,
    removeEventListener: noop,
    readyState: "complete"
  };
  const sandbox = {
    console,
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: noop,
    cancelAnimationFrame: noop,
    addEventListener: noop,
    removeEventListener: noop,
    dispatchEvent: noop,
    location: { hash: "", href: "file:///", search: "", pathname: "/" },
    history: { replaceState: noop, pushState: noop },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }),
    IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    MutationObserver: class { observe() {} disconnect() {} },
    getComputedStyle: () => ({ getPropertyValue: () => "", setProperty: noop }),
    navigator: { clipboard: { writeText: () => Promise.resolve() }, userAgent: "node" },
    document: doc,
    URLSearchParams,
    fetch: () => Promise.reject(new Error("本项目不应发起 fetch"))
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  /* 只加载到 uidna.js 为止 —— 视图脚本会做 DOM 操作，这里不需要 */
  const html = readFileSync(join(ROOT, "index.html"), "utf8");
  const all = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const stopAt = all.indexOf("assets/js/uidna.js");
  const scripts = stopAt === -1 ? all : all.slice(0, stopAt + 1);

  let loadErr = null;
  for (const s of scripts) {
    const p = join(ROOT, s);
    if (!existsSync(p)) continue;
    try {
      vm.runInContext(readFileSync(p, "utf8"), sandbox, { filename: s });
    } catch (e) {
      loadErr = s + "：" + e.message;
      break;
    }
  }

  if (loadErr) {
    check("变体指纹唯一（217 条）", false, "脚本加载失败：" + loadErr);
    check("图表数据唯一（217 条）", false, "脚本加载失败");
  } else {
    const A = sandbox.ART_ATLAS;
    const U = A.uiLang;
    const list = A.data && A.data.all ? A.data.all : [];
    const fp = new Map(), chart = new Map();
    const dimDist = {};

    for (const s of list) {
      const L = U.resolve(s, false);
      const key = L.variant.key;
      fp.set(key, (fp.get(key) || 0) + 1);
      const html2 = U.chart(s, [42, 66, 38, 78, 54, 88, 62], L);
      const heights = (html2.match(/height:(\d+)%/g) || []).join(",");
      const ck = L.variant.bars + "|" + heights;
      chart.set(ck, (chart.get(ck) || 0) + 1);
      for (const k of U.VARIANT_KEYS) {
        dimDist[k] = dimDist[k] || {};
        dimDist[k][L.variant[k]] = (dimDist[k][L.variant[k]] || 0) + 1;
      }
    }

    const dupFp = [...fp.entries()].filter(([, n]) => n > 1);
    check("变体指纹唯一（" + list.length + " 条）", list.length > 0 && dupFp.length === 0,
      dupFp.length ? "重复指纹 " + dupFp.length + " 组：" + dupFp.slice(0, 3).map(([k, n]) => k + " ×" + n).join("; ") : "");

    const dupChart = [...chart.entries()].filter(([, n]) => n > 1);
    check("图表数据唯一（" + list.length + " 条）", dupChart.length === 0,
      dupChart.length ? "重复 " + dupChart.length + " 组，涉及 " + dupChart.reduce((a, [, n]) => a + n, 0) + " 条" : "");

    /* 维度分布健康度：任何取值都不应完全缺失（哈希偏斜的信号） */
    const starved = [];
    for (const k of U.VARIANT_KEYS) {
      const allowed = U.VARIANTS[k];
      const got = Object.keys(dimDist[k] || {});
      const miss = allowed.filter((v) => !got.includes(v));
      if (miss.length) starved.push(k + " 缺 " + miss.join("/"));
    }
    check("变体维度分布无缺失取值", starved.length === 0, starved.join("\n          "));

    /* ---------- 风格签名（data-dna-*）：每条风格从自身特征提炼的个性处理 ---------- */
    if (!A.uiDna) {
      check("风格签名（217 条）", false, "未加载 uidna.js");
    } else {
      const D = A.uiDna;
      const dimKeys = D.DIMS.map((d) => d.key);
      const dimValues = {};
      D.DIMS.forEach((d) => { dimValues[d.key] = Object.keys(d.values); });
      const dnaDist = {}, dnaSrc = {};
      const dnaProblems = [];
      dimKeys.forEach((k) => { dnaDist[k] = {}; dnaSrc[k] = { keyword: 0, fallback: 0, tiebreak: 0 }; });
      const dnaKeyOwners = {};
      for (const s of list) {
        const d = D.extract(s);
        if (!d || !d.key) { dnaProblems.push(s.id + " 无 DNA"); continue; }
        (dnaKeyOwners[d.key] = dnaKeyOwners[d.key] || []).push(s.id);
        for (const k of dimKeys) {
          if (!d[k]) dnaProblems.push(s.id + " 缺 " + k);
          if (dimValues[k] && !dimValues[k].includes(d[k])) dnaProblems.push(s.id + " " + k + " 取值非法");
          if (d.source && d.source[k] === "keyword" && !d.evidence[k]) dnaProblems.push(s.id + " " + k + " 有结论无依据");
          if (d.source && d.source[k] === "tiebreak" && d.evidence[k]) dnaProblems.push(s.id + " " + k + " 消解值不应带依据");
          dnaDist[k][d[k]] = (dnaDist[k][d[k]] || 0) + 1;
          if (d.source && d.source[k]) dnaSrc[k][d.source[k]]++;
        }
        if (!d.chips || d.chips.length !== dimKeys.length) dnaProblems.push(s.id + " 签名卡数量不对");
        if (d.chips && d.chips.some((c) => c.value !== d[c.key])) dnaProblems.push(s.id + " 签名卡与取值不一致");
      }
      /* 类别先验池只能引用本维度真实存在的取值，否则兜底会产出空值 */
      const poolProblems = [];
      for (const cat of Object.keys(D.CAT_POOL || {})) {
        for (const k of dimKeys) {
          const vals = D.CAT_POOL[cat][k] || [];
          for (const v of vals) if (!dimValues[k].includes(v)) poolProblems.push(cat + "." + k + "=" + v);
        }
      }
      const lowCoverage = [], tooDominant = [];
      for (const k of dimKeys) {
        const total = list.length || 1;
        if (dnaSrc[k].keyword / total < 0.45) lowCoverage.push(k + " " + Math.round((dnaSrc[k].keyword / total) * 100) + "%");
        const vals = Object.values(dnaDist[k]);
        if (vals.length < 4) tooDominant.push(k + " 只出现 " + vals.length + " 种");
        const maxShare = Math.max(...vals) / total;
        if (maxShare > 0.6) tooDominant.push(k + " 单一取值占 " + Math.round(maxShare * 100) + "%");
      }
      const shared = Object.entries(dnaKeyOwners).filter(([, ids]) => ids.length > 1);
      check("风格签名完整一致（" + list.length + " 条 × " + dimKeys.length + " 维）",
        dnaProblems.length === 0, dnaProblems.slice(0, 6).join("；"));
      check("类别先验池取值均合法", poolProblems.length === 0, poolProblems.slice(0, 5).join("、"));
      check("风格签名关键词覆盖（不靠回退）", lowCoverage.length === 0,
        lowCoverage.join("、") || dimKeys.map((k) => k + " " + Math.round(dnaSrc[k].keyword / (list.length || 1) * 100) + "%").join(" · "));
      check("风格签名分布不过度集中", tooDominant.length === 0,
        tooDominant.join("、") || "DNA 键 " + Object.keys(dnaKeyOwners).length + " / " + list.length);
      /* 不要求 217 条强行不重 —— 消解只在「有词依据的次选或类别池」里换值，绝不为了凑唯一性
         把某个维度换成没依据的值；确实相近的条目允许共用，最多 2 组。 */
      check("风格签名重复不超过 2 组", shared.length <= 2,
        shared.map(([k, ids]) => k + " ← " + ids.join("/")).join("；") || "无重复（" + Object.keys(dnaKeyOwners).length + " 种）");
    }

    /* ---------- 案例数据（独立于 217 条，但 styleRefs 必须指向真实存在的风格） ---------- */
    const cases = sandbox.ART_ATLAS_CASES || [];
    const problems = [];
    const seenCase = new Set();
    const validRegion = ["cn", "global"];
    const validCat = ["developer", "design", "consumer", "content", "commerce", "fintech", "productivity", "system"];
    for (const c of cases) {
      if (!c || !c.id) { problems.push("缺 id"); continue; }
      if (seenCase.has(c.id)) problems.push("重复 id：" + c.id);
      seenCase.add(c.id);
      if (!validRegion.includes(c.region)) problems.push(c.id + " 地区非法：" + c.region);
      if (!validCat.includes(c.category)) problems.push(c.id + " 分类非法：" + c.category);
      if (!Array.isArray(c.palette) || c.palette.length !== 5) problems.push(c.id + " 色板不是 5 色");
      for (const h of c.palette || []) if (!/^#[0-9a-f]{6}$/.test(h)) problems.push(c.id + " 色值非法：" + h);
      if (!Array.isArray(c.styleRefs) || !c.styleRefs.length) problems.push(c.id + " 缺 styleRefs");
      for (const sid of c.styleRefs || []) if (!A.data.byId[sid]) problems.push(c.id + " 引用了不存在的风格：" + sid);
      if (!c.tagline || !String(c.tagline).trim()) problems.push(c.id + " 缺 tagline");
      const d = c.design || {};
      for (const k of ["color", "type", "layout", "motion", "signature"]) {
        if (!d[k] || !String(d[k]).trim()) problems.push(c.id + " 缺 design." + k);
      }
      if (!Array.isArray(c.lessons) || c.lessons.length !== 3) problems.push(c.id + " lessons 不是 3 条");
    }
    const cnN = cases.filter((c) => c.region === "cn").length;
    const glN = cases.filter((c) => c.region === "global").length;
    check("案例数据（" + cases.length + " 条：国内 " + cnN + " / 国外 " + glN + "）",
      cases.length >= 12 && cnN >= 6 && glN >= 6 && problems.length === 0,
      problems.length ? problems.slice(0, 8).join("；") : "");
  }
}

/* ---------- 汇总 ---------- */
const failed = results.filter((r) => !r.pass);
console.log("─".repeat(56));
console.log((failed.length ? "失败 " + failed.length + " / " : "全部通过 ") + results.length + " 项\n");
process.exit(failed.length ? 1 : 0);
