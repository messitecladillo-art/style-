/* 站点分析器 —— 理解用户的网站
   用浏览器原生 DOMParser + CSSOM 解析粘贴的 HTML / CSS（同步、不联网、file:// 可用）。
   产出三件事：结构（页面在干什么）、现有设计（它现在长什么样）、约束（哪些不能动）。

   这里的判断会直接影响适配策略：固定定位元素多就不该加装饰层，
   颜色角色猜错就会把强调色换到背景上，所以宁可保守。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});

  /* ---------- 解析 ---------- */

  function parseHTML(html) {
    try {
      return new DOMParser().parseFromString(String(html || ""), "text/html");
    } catch (e) {
      return null;
    }
  }

  function parseCSS(css) {
    var out = { rules: [], error: null };
    try {
      var sheet = new CSSStyleSheet();
      sheet.replaceSync(String(css || ""));
      out.rules = Array.prototype.slice.call(sheet.cssRules || []);
    } catch (e) {
      out.error = e.message;
      /* 退化：正则粗提，保证仍能给出部分信息 */
      out.fallback = true;
    }
    return out;
  }

  /* 把 HTML 里内联的 <style> 也并进来 */
  function inlineStyles(doc) {
    var out = [];
    var nodes = doc ? doc.querySelectorAll("style") : [];
    for (var i = 0; i < nodes.length; i++) out.push(nodes[i].textContent || "");
    return out.join("\n");
  }

  /* ---------- 颜色工具 ---------- */

  function normColor(v) {
    if (!v) return null;
    var s = String(v).trim().toLowerCase();
    if (s === "transparent" || s === "currentcolor" || s === "inherit" || s === "initial" || s === "unset") return null;
    /* 统一 rgb()/rgba() 为 #rrggbb，丢掉 alpha（角色判断只看色相与明度） */
    var m = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
    if (m) {
      if (m[4] !== undefined && Number(m[4]) < 0.5) return null; /* 太透明不算实体色 */
      return "#" + [m[1], m[2], m[3]].map(function (x) {
        return Math.max(0, Math.min(255, Math.round(Number(x)))).toString(16).padStart(2, "0");
      }).join("");
    }
    if (/^#[0-9a-f]{3}$/.test(s)) {
      return "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    }
    if (/^#[0-9a-f]{6}$/.test(s)) return s;
    if (/^#[0-9a-f]{8}$/.test(s)) return s.slice(0, 7);
    /* 命名色只认常见几个 */
    var named = {
      white: "#ffffff", black: "#000000", red: "#ff0000", blue: "#0000ff",
      green: "#008000", gray: "#808080", grey: "#808080", silver: "#c0c0c0",
      navy: "#000080", teal: "#008080", maroon: "#800000", yellow: "#ffff00"
    };
    return named[s] || null;
  }

  function hexToRgb(hex) {
    var h = String(hex).replace("#", "");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function lum(hex) {
    var c = hexToRgb(hex);
    var f = function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  function sat(hex) {
    var c = hexToRgb(hex);
    var mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b);
    return mx === 0 ? 0 : (mx - mn) / mx;
  }

  function contrast(a, b) {
    var la = lum(a), lb = lum(b);
    var hi = Math.max(la, lb), lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* ---------- 结构分析 ---------- */

  function analyzeStructure(doc) {
    if (!doc) return null;
    var count = function (sel) {
      try { return doc.querySelectorAll(sel).length; } catch (e) { return 0; }
    };

    var landmarks = {
      header: count("header"), nav: count("nav"), main: count("main"),
      article: count("article"), aside: count("aside"), footer: count("footer"),
      section: count("section")
    };
    var headings = { h1: count("h1"), h2: count("h2"), h3: count("h3"), h4: count("h4"), h5: count("h5"), h6: count("h6") };
    var interactive = {
      buttons: count("button, [role='button'], input[type='button'], input[type='submit']"),
      links: count("a[href]"),
      inputs: count("input:not([type='button']):not([type='submit']):not([type='hidden'])"),
      selects: count("select"),
      textareas: count("textarea"),
      forms: count("form"),
      tables: count("table"),
      images: count("img"),
      videos: count("video, iframe"),
      svgs: count("svg"),
      lists: count("ul, ol"),
      code: count("pre, code"),
      cards: count("article, .card, [class*='card']")
    };

    var text = doc.body ? (doc.body.textContent || "") : "";
    var textLength = text.replace(/\s+/g, " ").trim().length;
    var elementCount = count("*");

    return {
      landmarks: landmarks,
      headings: headings,
      interactive: interactive,
      textLength: textLength,
      elementCount: elementCount,
      density: elementCount ? Math.round(textLength / elementCount) : 0,
      pageType: inferPageType(landmarks, headings, interactive, textLength)
    };
  }

  /* 页面类型决定适配力度：内容型少装饰，应用型少动效，落地页可以放开 */
  function inferPageType(lm, hd, ia, textLen) {
    var scores = {
      landing: 0, docs: 0, app: 0, form: 0, blog: 0, gallery: 0
    };

    if (hd.h1 === 1) scores.landing += 2;
    if (ia.links >= 10) scores.landing += 2;
    if (ia.forms <= 1 && ia.inputs <= 2) scores.landing += 1;
    if (ia.buttons >= 2 && ia.buttons <= 6) scores.landing += 1;

    if (ia.code >= 2) scores.docs += 3;
    if (hd.h2 >= 4) scores.docs += 2;
    if (ia.lists >= 5) scores.docs += 1;
    if (lm.aside >= 1 || lm.nav >= 2) scores.docs += 1;

    if (ia.buttons >= 8) scores.app += 3;
    if (ia.tables >= 1) scores.app += 2;
    if (ia.inputs >= 6) scores.app += 2;
    if (ia.selects >= 2) scores.app += 1;

    /* 表单控件要把 select / textarea 一起算，否则只有三五个输入的申请页会被误判成落地页 */
    var formControls = ia.inputs + ia.selects + ia.textareas;
    if (formControls >= 4 && ia.buttons <= 3) scores.form += 4;
    if (ia.textareas >= 1 && ia.buttons <= 3) scores.form += 2;
    if (ia.forms >= 1 && ia.links <= 3) scores.form += 1;

    if (lm.article >= 1) scores.blog += 3;
    if (hd.h2 >= 2 && textLen > 1500) scores.blog += 2;
    if (ia.images >= 3) scores.blog += 1;

    if (ia.images >= 8 || ia.svgs >= 8) scores.gallery += 3;

    /* 落地页必须真的有很多链接，否则一个带 h1 的表单页会误判 */
    if (ia.links < 6) scores.landing = Math.max(0, scores.landing - 2);

    var best = "unknown", bestScore = 1;
    Object.keys(scores).forEach(function (k) {
      if (scores[k] > bestScore) { best = k; bestScore = scores[k]; }
    });
    return { type: best, score: bestScore, scores: scores };
  }

  /* ---------- 现有设计提取 ---------- */

  function analyzeDesign(rules, doc) {
    var colorUse = {};   /* 色值 → { bg, text, border, accent, count } */
    var fonts = {}, radii = {}, shadows = {}, spacing = {}, weights = {};
    var vars = {};
    var breakpoints = [];
    var hasGrid = false, hasFlex = false;
    var fixedSel = [], animatedSel = [];
    var keyframes = 0, transitions = 0, importantCount = 0;
    var hasDarkScheme = false, hasReducedMotion = false;
    var selectors = 0;
    var frameworkHits = {};

    function noteColor(val, role) {
      var c = normColor(val);
      if (!c) return;
      var e = colorUse[c] || (colorUse[c] = { hex: c, bg: 0, text: 0, border: 0, accent: 0, total: 0 });
      e[role] = (e[role] || 0) + 1;
      e.total++;
    }

    function resolveVar(val, depth) {
      if (!val || depth > 4) return val;
      var m = String(val).match(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)/);
      if (!m) return val;
      var name = m[1];
      if (!(name in vars)) return m[2] ? m[2].trim() : val;
      return String(val).replace(m[0], resolveVar(vars[name], depth + 1));
    }

    function looksAccent(sel) {
      return /\b(btn|button|cta|primary|action|link|badge|tag|chip)\b/i.test(sel);
    }

    function inspectStyle(sel, st) {
      selectors++;
      var get = function (p) { return st.getPropertyValue(p); };

      /* 自定义属性（设计令牌的常见载体）单独收集，同时统计 !important */
      for (var vi = 0; vi < st.length; vi++) {
        var vp = st[vi];
        if (vp && vp.indexOf("--") === 0) vars[vp] = get(vp).trim();
        if (st.getPropertyPriority(vp) === "important") importantCount++;
      }

      var each = function (prop, fn) {
        var raw = get(prop);
        if (raw) fn(resolveVar(raw, 0), prop);
      };

      each("color", function (v) { noteColor(v, looksAccent(sel) ? "accent" : "text"); });
      each("background-color", function (v) { noteColor(v, looksAccent(sel) ? "accent" : "bg"); });
      each("background", function (v) {
        /* background 简写里可能只有渐变，取出所有色值 */
        var parts = String(v).match(/#[0-9a-f]{3,8}|rgba?\([^)]+\)/gi) || [];
        parts.forEach(function (p) { noteColor(p, looksAccent(sel) ? "accent" : "bg"); });
      });
      each("border-color", function (v) { noteColor(v, "border"); });
      each("border", function (v) {
        var parts = String(v).match(/#[0-9a-f]{3,8}|rgba?\([^)]+\)/gi) || [];
        parts.forEach(function (p) { noteColor(p, "border"); });
      });
      each("border-top-color", function (v) { noteColor(v, "border"); });

      each("font-family", function (v) {
        var first = String(v).split(",")[0].replace(/["']/g, "").trim();
        if (first && first !== "inherit") fonts[first] = (fonts[first] || 0) + 1;
      });
      each("border-radius", function (v) {
        var s = String(v).trim();
        if (s && s !== "0") radii[s] = (radii[s] || 0) + 1;
      });
      each("box-shadow", function (v) {
        var s = String(v).trim();
        if (s && s !== "none") shadows[s] = (shadows[s] || 0) + 1;
      });
      each("font-weight", function (v) {
        var s = String(v).trim();
        if (s) weights[s] = (weights[s] || 0) + 1;
      });
      ["padding", "margin", "gap", "padding-top", "margin-bottom"].forEach(function (p) {
        each(p, function (v) {
          var s = String(v).trim();
          if (s && s !== "0" && s !== "auto") spacing[s] = (spacing[s] || 0) + 1;
        });
      });

      var disp = get("display");
      if (/grid/.test(disp)) hasGrid = true;
      if (/flex/.test(disp)) hasFlex = true;

      var pos = get("position");
      if (pos === "fixed" || pos === "sticky") fixedSel.push(sel);

      var tr = get("transition");
      if (tr && tr !== "none") { transitions++; if (animatedSel.indexOf(sel) < 0) animatedSel.push(sel); }
      var an = get("animation");
      if (an && an !== "none") { if (animatedSel.indexOf(sel) < 0) animatedSel.push(sel); }

      /* 框架指纹 */
      if (/--bs-|\.navbar-expand|\.col-md-/.test(sel)) frameworkHits.bootstrap = (frameworkHits.bootstrap || 0) + 1;
      if (/--tw-|\.text-\w+-\d{3}|\.bg-\w+-\d{3}/.test(sel)) frameworkHits.tailwind = (frameworkHits.tailwind || 0) + 1;
      if (/\.ant-|\.ant-btn/.test(sel)) frameworkHits.antd = (frameworkHits.antd || 0) + 1;
      if (/\.Mui|\.MuiButton/.test(sel)) frameworkHits.mui = (frameworkHits.mui || 0) + 1;
      if (/\.el-|\.el-button/.test(sel)) frameworkHits.element = (frameworkHits.element || 0) + 1;
      if (/\.v-btn|\.v-btn__content/.test(sel)) frameworkHits.vuetify = (frameworkHits.vuetify || 0) + 1;
    }

    function walk(list) {
      for (var i = 0; i < list.length; i++) {
        var r = list[i];
        if (!r) continue;
        if (r.type === CSSRule.STYLE_RULE) {
          inspectStyle(r.selectorText || "", r.style);
        } else if (r.type === CSSRule.MEDIA_RULE) {
          var mq = r.conditionText || (r.media && r.media.mediaText) || "";
          if (mq) breakpoints.push(mq);
          if (/prefers-color-scheme\s*:\s*dark/i.test(mq)) hasDarkScheme = true;
          if (/prefers-reduced-motion/i.test(mq)) hasReducedMotion = true;
          walk(r.cssRules || []);
        } else if (r.type === CSSRule.SUPPORTS_RULE) {
          walk(r.cssRules || []);
        } else if (r.type === CSSRule.KEYFRAMES_RULE) {
          keyframes++;
        }
      }
    }

    try { walk(rules); } catch (e) { /* CSSOM 遍历失败时保留已有数据 */ }

    /* 内联 style 属性里的颜色也要算（很多邮件模板/旧站点靠它） */
    if (doc) {
      var inlined = doc.querySelectorAll("[style]");
      for (var j = 0; j < inlined.length; j++) {
        var s = inlined[j].getAttribute("style") || "";
        (s.match(/#[0-9a-f]{3,8}|rgba?\([^)]+\)/gi) || []).forEach(function (p) {
          noteColor(p, /background/i.test(s) ? "bg" : "text");
        });
      }
    }

    return {
      colors: Object.keys(colorUse).map(function (k) { return colorUse[k]; })
        .sort(function (a, b) { return b.total - a.total; }),
      fonts: top(fonts, 6),
      radii: top(radii, 5),
      shadows: top(shadows, 4),
      spacing: top(spacing, 8),
      weights: top(weights, 5),
      vars: vars,
      breakpoints: unique(breakpoints),
      hasGrid: hasGrid,
      hasFlex: hasFlex,
      fixedSelectors: unique(fixedSel),
      animatedSelectors: unique(animatedSel),
      keyframes: keyframes,
      transitions: transitions,
      importantCount: importantCount,
      hasDarkScheme: hasDarkScheme,
      hasReducedMotion: hasReducedMotion,
      selectorCount: selectors,
      framework: top(frameworkHits, 3)
    };
  }

  function top(obj, n) {
    return Object.keys(obj)
      .sort(function (a, b) { return obj[b] - obj[a]; })
      .slice(0, n)
      .map(function (k) { return { value: k, count: obj[k] }; });
  }

  function unique(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  /* ---------- 语义角色推测 ----------
     用户网站里的每个颜色都在扮演角色。猜错了会把强调色换到背景上，
     所以这里只做「有把握」的推测，拿不准就留空让生成器走安全默认。 */

  function inferRoles(design) {
    var colors = design.colors;
    if (!colors.length) return { confident: false, reason: "没有找到任何颜色声明" };

    var bgs = colors.filter(function (c) { return c.bg > 0; });
    var texts = colors.filter(function (c) { return c.text > 0; });
    var accents = colors.filter(function (c) { return c.accent > 0; });
    var borders = colors.filter(function (c) { return c.border > 0; });

    /* 背景：声明为背景、且最亮的那批里出现最多的 */
    var bg = null;
    if (bgs.length) {
      var lightBgs = bgs.filter(function (c) { return lum(c.hex) > 0.5; });
      var pool = lightBgs.length ? lightBgs : bgs;
      bg = pool.slice().sort(function (a, b) { return b.bg - a.bg || lum(b.hex) - lum(a.hex); })[0].hex;
    }

    /* 文字：声明为文字、且最暗的 */
    var ink = null;
    if (texts.length) {
      var darkTexts = texts.filter(function (c) { return lum(c.hex) < 0.35; });
      var pool2 = darkTexts.length ? darkTexts : texts;
      ink = pool2.slice().sort(function (a, b) { return b.text - a.text || lum(a.hex) - lum(b.hex); })[0].hex;
    }

    /* 强调：声明在按钮类选择器上、最饱和的 */
    var accent = null;
    if (accents.length) {
      accent = accents.slice().sort(function (a, b) { return sat(b.hex) - sat(a.hex) || b.accent - a.accent; })[0].hex;
    } else {
      /* 没有明确的强调色时，从全部颜色里挑最饱和且与背景有足够对比的 */
      var cand = colors.filter(function (c) {
        if (bg && c.hex === bg) return false;
        if (ink && c.hex === ink) return false;
        return sat(c.hex) > 0.25;
      });
      if (cand.length) accent = cand.sort(function (a, b) { return sat(b.hex) - sat(a.hex); })[0].hex;
    }

    var line = null;
    if (borders.length) line = borders.slice().sort(function (a, b) { return b.border - a.border; })[0].hex;

    var ratio = bg && ink ? contrast(bg, ink) : null;

    return {
      confident: !!(bg && ink),
      bg: bg,
      ink: ink,
      accent: accent,
      line: line,
      isDark: bg ? lum(bg) < 0.2 : false,
      contrast: ratio ? Math.round(ratio * 100) / 100 : null,
      accentContrastOnBg: bg && accent ? Math.round(contrast(accent, bg) * 100) / 100 : null,
      reason: !bg ? "找不到背景色" : !ink ? "找不到文字色" : ""
    };
  }

  /* ---------- 约束：哪些不能动 ---------- */

  function analyzeConstraints(structure, design) {
    var c = [];
    var fixed = design.fixedSelectors.length;

    if (fixed > 0) {
      c.push({
        id: "fixed-elements",
        level: "high",
        title: fixed + " 处固定 / 粘性定位",
        detail: "装饰层与背景纹理可能遮挡它们。适配时装饰层默认关闭。",
        selectors: design.fixedSelectors.slice(0, 6)
      });
    }

    if (design.keyframes > 0 || design.transitions > 6) {
      c.push({
        id: "existing-motion",
        level: "medium",
        title: "已有动效（" + design.keyframes + " 个关键帧，" + design.transitions + " 处过渡）",
        detail: "叠加新动效容易打架或显得杂乱，适配时只加少量悬停反馈，不加入场编排。",
        selectors: design.animatedSelectors.slice(0, 6)
      });
    }

    if (design.importantCount > 8) {
      c.push({
        id: "important",
        level: "medium",
        title: design.importantCount + " 处 !important",
        detail: "说明现有样式有强约束，覆盖层只用类选择器与低特异性，避免互相压制。"
      });
    }

    var fw = Object.keys(design.framework);
    if (fw.length) {
      c.push({
        id: "framework",
        level: "medium",
        title: "疑似使用 " + fw.join(" / "),
        detail: "框架自带 reset 与工具类，覆盖层只改语义元素与明显的组件类，不碰框架的栅格与间距工具类。"
      });
    }

    if (structure && structure.interactive.tables > 0) {
      c.push({
        id: "tables",
        level: "low",
        title: structure.interactive.tables + " 个表格",
        detail: "数据表格要保持可扫读：只调边框与表头，不加斑马纹以外的装饰。"
      });
    }

    if (structure && structure.interactive.inputs > 3) {
      c.push({
        id: "forms",
        level: "low",
        title: structure.interactive.inputs + " 个输入控件",
        detail: "表单优先保证可用性：焦点环、错误态、禁用态都要保留。"
      });
    }

    if (!design.hasReducedMotion) {
      c.push({
        id: "no-reduced-motion",
        level: "low",
        title: "没有 prefers-reduced-motion 处理",
        detail: "覆盖层会自带降级分支，顺便补上这一项。"
      });
    }

    return c;
  }

  /* ---------- 入口 ---------- */

  function analyze(html, css) {
    var doc = parseHTML(html);
    var merged = (css || "") + "\n" + inlineStyles(doc);
    var parsed = parseCSS(merged);
    var structure = analyzeStructure(doc);
    var design = analyzeDesign(parsed.rules, doc);
    var roles = inferRoles(design);

    return {
      ok: !!doc,
      structure: structure,
      design: design,
      roles: roles,
      constraints: analyzeConstraints(structure, design),
      parseError: parsed.error,
      /* 摘要：给用户看的一句话，也给策略引擎当上下文 */
      summary: summarize(structure, design, roles)
    };
  }

  var PAGE_LABEL = {
    landing: "落地页 / 营销页", docs: "文档 / 知识库", app: "应用界面",
    form: "表单页", blog: "文章 / 博客", gallery: "图集 / 作品展示", unknown: "综合页面"
  };

  function summarize(st, d, roles) {
    if (!st) return "未能解析 HTML";
    var pt = st.pageType.type;
    var bits = [];
    bits.push(PAGE_LABEL[pt] || "综合页面");
    bits.push(st.elementCount + " 个元素");
    if (st.interactive.buttons) bits.push(st.interactive.buttons + " 个按钮");
    if (st.interactive.links) bits.push(st.interactive.links + " 个链接");
    if (st.interactive.inputs) bits.push(st.interactive.inputs + " 个输入");
    if (st.interactive.tables) bits.push(st.interactive.tables + " 个表格");
    var out = bits.join(" · ");
    if (roles.confident) {
      out += "；当前配色 " + (roles.isDark ? "深色" : "浅色") +
        "，正文对比度 " + roles.contrast + ":1" +
        (roles.contrast < 4.5 ? "（未达 AA）" : "");
    } else {
      out += "；" + (roles.reason || "未能确定配色角色");
    }
    return out;
  }

  A.adaptAnalyze = {
    analyze: analyze,
    parseHTML: parseHTML,
    parseCSS: parseCSS,
    inferRoles: inferRoles,
    normColor: normColor,
    lum: lum,
    sat: sat,
    contrast: contrast,
    PAGE_LABEL: PAGE_LABEL
  };
})(window);
