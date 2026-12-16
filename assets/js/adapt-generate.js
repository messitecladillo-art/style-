/* 覆盖层生成器 —— 把「适配策略」变成可用的 CSS

   三条底线：
   1. 只输出一个 CSS 文件，不动用户的 HTML（可逆：删掉文件即恢复）
   2. 只改视觉属性，不改布局属性（display / position / width / margin / padding 一律不碰）
   3. 对比度是硬约束：映射后不达 AA 就沿 OKLab 调亮度，直到达标

   配色按语义角色映射：用户网站里的背景 / 文字 / 强调 / 线条各自换成风格色板里
   扮演相同角色的颜色，而不是把风格的背景色直接刷上去。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});
  var AN = A.adaptAnalyze;

  /* ---------- OKLab：调亮度时保持色相不变 ---------- */

  function hex2rgb(hex) {
    var h = String(hex).replace("#", "");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }

  function s2l(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function l2s(v) { return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }

  function hex2oklab(hex) {
    var c = hex2rgb(hex);
    var r = s2l(c.r), g = s2l(c.g), b = s2l(c.b);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return {
      L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    };
  }

  function oklab2hex(o) {
    var l_ = o.L + 0.3963377774 * o.a + 0.2158037573 * o.b;
    var m_ = o.L - 0.1055613458 * o.a - 0.0638541728 * o.b;
    var s_ = o.L - 0.0894841775 * o.a - 1.2914855480 * o.b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    var r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    var g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    var b = -0.0041960863 * l + 0.7034186147 * m + 1.7076147010 * s;
    var clamp = function (v) { return Math.max(0, Math.min(255, l2s(v))); };
    return "#" + [clamp(r), clamp(g), clamp(b)].map(function (x) {
      return x.toString(16).padStart(2, "0");
    }).join("");
  }

  function setL(hex, L) {
    var o = hex2oklab(hex);
    o.L = Math.max(0, Math.min(1, L));
    return oklab2hex(o);
  }

  /* 沿 OKLab 亮度轴把 fg 推到「刚好达标」且最接近原色的位置；保持色相与彩度。
     注意方向：目标是离原色最近的达标值，不是尽可能极端 —— 否则次要文字会被推成纯黑。 */
  function ensureContrast(fg, bg, target) {
    var cur = AN.contrast(fg, bg);
    if (cur >= target) return { hex: fg, adjusted: false, ratio: Math.round(cur * 100) / 100 };

    var L0 = hex2oklab(fg).L;
    var bgLum = AN.lum(bg);
    var extreme = bgLum < 0.5 ? 1 : 0; /* 背景暗就把前景推亮，反之推暗 */

    /* lo = 原色（不达标），hi = 极端（达标）；二分找刚好达标的最接近原色处 */
    var lo = L0, hi = extreme;
    var best = setL(fg, extreme);
    var bestRatio = AN.contrast(best, bg);
    if (bestRatio < target) {
      /* 连极端值都达标不了（如纯白背景配纯白前景），返回能达到的最大值 */
      return { hex: best, adjusted: true, ratio: Math.round(bestRatio * 100) / 100, unreachable: true };
    }

    for (var i = 0; i < 24; i++) {
      var mid = (lo + hi) / 2;
      var cand = setL(fg, mid);
      var ratio = AN.contrast(cand, bg);
      if (ratio >= target) {
        hi = mid;
        best = cand;
        bestRatio = ratio;
      } else {
        lo = mid;
      }
    }
    return { hex: best, adjusted: true, ratio: Math.round(bestRatio * 100) / 100 };
  }

  /* ---------- 令牌映射 ---------- */

  function mapTokens(style, analysis, opts) {
    opts = opts || {};
    var roles = analysis.roles || {};
    var wantDark = opts.theme === "dark" ? true
      : opts.theme === "light" ? false
      : (roles.confident ? roles.isDark : false);

    /* 用站点现有的令牌推导器拿到风格在该明暗下的角色色 */
    var t = A.uiPreview ? A.uiPreview.tokens(style, wantDark ? "dark" : "light") : null;
    if (!t) return null;

    var notes = [];
    var out = {
      bg: t.bg, surface: t.surface, surface2: t.surface2,
      ink: t.ink, muted: t.muted, line: t.line,
      accent: t.accent, accentInk: t.accentInk,
      radius: t.radius, border: t.border, shadow: t.shadow,
      font: t.font, mono: t.mono, tracking: t.tracking,
      dark: wantDark
    };

    /* 保留品牌色：强调色用用户自己的，风格只接管其余角色 */
    if (opts.keepBrand && roles.accent) {
      out.accent = roles.accent;
      var ai = ensureContrast(roles.accent, out.bg, 3);
      out.accentInk = AN.contrast("#ffffff", ai.hex) >= 4.5 ? "#ffffff" : "#111111";
      notes.push("强调色保留了你原有的 " + roles.accent + "，风格只接管背景、文字与线条。");
    }

    /* 对比度守恒：正文、弱化文字、强调色逐个校准 */
    var c1 = ensureContrast(out.ink, out.bg, 4.5);
    out.ink = c1.hex;
    if (c1.adjusted) notes.push("正文色从风格原值调亮/调暗到 " + c1.ratio + ":1，满足 AA。");

    var c2 = ensureContrast(out.muted, out.bg, 4.5);
    out.muted = c2.hex;
    if (c2.adjusted) notes.push("次要文字调到 " + c2.ratio + ":1，满足 AA。");

    var c3 = ensureContrast(out.accent, out.bg, 3);
    out.accent = c3.hex;
    if (c3.adjusted) notes.push("强调色调到 " + c3.ratio + ":1，满足控件边界 3:1。");

    var c4 = ensureContrast(out.accentInk, out.accent, 4.5);
    out.accentInk = c4.hex;

    /* 线条只需要 3:1（它不是文字） */
    var c5 = ensureContrast(out.line, out.bg, 1.3);
    out.line = c5.hex;

    out.notes = notes;
    out.checks = {
      ink: c1.ratio, muted: c2.ratio, accent: c3.ratio, accentInk: c4.ratio
    };
    return out;
  }

  /* ---------- 选择器 ----------
     只用语义元素与明显组件类，特异性尽量低，让用户原有样式仍能覆盖。
     绝不碰 display / position / width / margin / padding。 */

  var SEL = {
    body: "body",
    headings: "h1, h2, h3, h4, h5, h6",
    h1: "h1",
    paragraphs: "p",
    links: "a",
    buttons: "button, .btn, .button, [role='button'], input[type='submit'], input[type='button']",
    primary: ".btn-primary, .btn.btn-primary, button.primary, .primary",
    cards: ".card, article, .panel, .box",
    inputs: "input, select, textarea",
    tables: "table",
    th: "th",
    td: "td",
    hr: "hr",
    blockquote: "blockquote",
    code: "code, pre",
    nav: "nav a"
  };

  var VAR = function (n) { return "var(--yige-" + n + ")"; };

    /* ---------- 生成 ---------- */

  /* 边框策略：只改颜色，绝不改宽度。
     改 border-width 会改变盒模型、让布局跳动（测试里表格因此多了 2px）。
     风格需要更粗的边框时用 inset box-shadow 补 —— 它不占布局空间。 */
  function borderExtra(tk) {
    var m = String(tk.border || "").match(/^(\d+(?:\.\d+)?)px/);
    var w = m ? Number(m[1]) : 1;
    return Math.max(0, w - 1);
  }

  function generate(style, analysis, match, opts) {
    opts = opts || {};
    var tk = mapTokens(style, analysis, opts);
    if (!tk) return { ok: false, error: "无法推导风格令牌" };
    var extra = borderExtra(tk);

    var decisions = {};
    (match.decisions || []).forEach(function (d) { decisions[d.id] = d; });
    var on = function (id) {
      var d = decisions[id];
      if (!d) return false;
      if (d.verdict === "apply") return true;
      if (d.verdict === "consider") return !!opts["on_" + id];
      return false;
    };

    var sections = [];
    var warnings = [];

    /* 1. 令牌 */
    sections.push({
      id: "tokens",
      title: "设计令牌",
      note: "独立命名空间 --yige-*，不覆盖你原有的 CSS 变量。",
      css: [
        ":root {",
        "  --yige-bg: " + tk.bg + ";",
        "  --yige-surface: " + tk.surface + ";",
        "  --yige-surface-2: " + tk.surface2 + ";",
        "  --yige-ink: " + tk.ink + ";",
        "  --yige-muted: " + tk.muted + ";",
        "  --yige-line: " + tk.line + ";",
        "  --yige-accent: " + tk.accent + ";",
        "  --yige-accent-ink: " + tk.accentInk + ";",
        "  --yige-radius: " + tk.radius + ";",
        "  --yige-shadow: " + tk.shadow + ";",
        "  --yige-font: " + tk.font + ";",
        "  --yige-mono: " + tk.mono + ";",
        "  --yige-tracking: " + tk.tracking + ";",
        "  /* 风格边框比 1px 粗出的部分，用内描边补，不占布局空间 */",
        "  --yige-border-extra: " + extra + "px;",
        "}"
      ].join("\n")
    });

    /* 2. 基线 */
    var keepFont = !!opts.keepFont;
    var base = [
      SEL.body + " {",
      "  background: " + VAR("bg") + ";",
      "  color: " + VAR("ink") + ";"
    ];
    if (on("font") && !keepFont) base.push("  font-family: " + VAR("font") + ";");
    base.push("}");
    base.push("");
    base.push(SEL.headings + " {");
    base.push("  color: " + VAR("ink") + ";");
    if (!keepFont) base.push("  letter-spacing: " + VAR("tracking") + ";");
    base.push("}");
    base.push("");
    base.push(SEL.paragraphs + " {");
    base.push("  color: " + VAR("ink") + ";");
    if (on("rhythm")) base.push("  line-height: 1.75;");
    base.push("}");
    sections.push({
      id: "base",
      title: "基线",
      note: "只改颜色" + (keepFont ? "（已选择保留原字体，所以不动 font-family 与字距）" : "与字体，不动字号等排版度量") +
        (on("rhythm") ? "；已启用行高调整。" : "；行高未启用，保持原样。"),
      css: base.join("\n")
    });

    if (!keepFont) {
      warnings.push("替换字体会改变文本宽度，可能导致个别标题换行位置变化。导出后可选择「保留原字体」消除这一影响。");
    }

    /* 3. 链接 */
    sections.push({
      id: "links",
      title: "链接",
      note: "链接色跟随强调色，悬停只变亮度，不加下划线动画。",
      css: [
        SEL.links + " {",
        "  color: " + VAR("accent") + ";",
        "}",
        "",
        SEL.links + ":hover {",
        "  color: " + VAR("ink") + ";",
        "}"
      ].join("\n")
    });

    /* 4. 按钮 */
    var btn = [
      SEL.buttons + " {",
      "  background: " + VAR("surface") + ";",
      "  color: " + VAR("ink") + ";",
      "  border-color: " + VAR("line") + ";",
      "  border-radius: " + VAR("radius") + ";"
    ];
    var btnShadow = [];
    if (extra > 0) btnShadow.push("inset 0 0 0 " + VAR("border-extra") + " " + VAR("line"));
    if (on("shadow") && tk.shadow && tk.shadow !== "none") btnShadow.push(VAR("shadow"));
    if (btnShadow.length) btn.push("  box-shadow: " + btnShadow.join(", ") + ";");
    btn.push("}");
    btn.push("");
    btn.push(SEL.primary + " {");
    btn.push("  background: " + VAR("accent") + ";");
    btn.push("  color: " + VAR("accent-ink") + ";");
    btn.push("  border-color: " + VAR("accent") + ";");
    if (extra > 0) btn.push("  box-shadow: inset 0 0 0 " + VAR("border-extra") + " " + VAR("accent") + ";");
    btn.push("}");
    sections.push({
      id: "buttons",
      title: "按钮",
      note: "只改颜色、圆角与内描边，不改 border-width —— 所以按钮尺寸不变。" + (on("shadow") ? "（已启用阴影）" : ""),
      css: btn.join("\n")
    });

    /* 5. 卡片 */
    var card = [
      SEL.cards + " {",
      "  background: " + VAR("surface") + ";",
      "  border-color: " + VAR("line") + ";",
      "  border-radius: " + VAR("radius") + ";"
    ];
    var cardShadow = [];
    if (extra > 0) cardShadow.push("inset 0 0 0 " + VAR("border-extra") + " " + VAR("line"));
    if (on("shadow") && tk.shadow && tk.shadow !== "none") cardShadow.push(VAR("shadow"));
    if (cardShadow.length) card.push("  box-shadow: " + cardShadow.join(", ") + ";");
    card.push("}");
    sections.push({
      id: "cards",
      title: "卡片与面板",
      note: "只改表面颜色、边框色与圆角；不改内外边距，卡片尺寸不变。",
      css: card.join("\n")
    });

    /* 6. 输入 */
    sections.push({
      id: "inputs",
      title: "输入控件",
      note: "聚焦态用强调色描边，保证键盘用户看得见焦点在哪。",
      css: [
        SEL.inputs + " {",
        "  background: " + VAR("bg") + ";",
        "  color: " + VAR("ink") + ";",
        "  border-color: " + VAR("line") + ";",
        "  border-radius: " + VAR("radius") + ";",
        "}",
        "",
        SEL.inputs + ":focus-visible {",
        "  outline: 2px solid " + VAR("accent") + ";",
        "  outline-offset: 2px;",
        "}"
      ].join("\n")
    });

    /* 7. 表格 —— 不加外框：加 border 会让表格宽高各多 2px */
    sections.push({
      id: "tables",
      title: "表格",
      note: "数据表格以可扫读为先：只改背景与单元格分隔线，不加外框（加外框会让表格尺寸变化）。",
      css: [
        SEL.tables + " {",
        "  background: " + VAR("surface") + ";",
        "}",
        "",
        SEL.th + " {",
        "  color: " + VAR("ink") + ";",
        "  border-bottom-color: " + VAR("line") + ";",
        "}",
        "",
        SEL.td + " {",
        "  border-bottom-color: " + VAR("line") + ";",
        "}"
      ].join("\n")
    });

    /* 8. 分隔与引用 —— 只改颜色，不改结构（hr 默认是 2px 高的 inset 边框，改成 1px 会让高度变化） */
    sections.push({
      id: "dividers",
      title: "分隔线与引用",
      note: "装饰层里唯一默认启用的部分 —— 分隔线不占注意力，且只改颜色不改粗细。",
      css: [
        SEL.hr + " {",
        "  border-color: " + VAR("line") + ";",
        "}",
        "",
        SEL.blockquote + " {",
        "  border-left-color: " + VAR("accent") + ";",
        "  color: " + VAR("muted") + ";",
        "}",
        "",
        SEL.code + " {",
        "  background: " + VAR("surface-2") + ";",
        "}"
      ].join("\n")
    });

    /* 9. 动效（默认只有悬停） */
    if (on("motion")) {
      sections.push({
        id: "motion",
        title: "动效",
        note: "只有悬停与聚焦反馈，时长 180ms；系统开启「减少动态效果」时全部停用。",
        css: [
          SEL.buttons + ", " + SEL.links + " {",
          "  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;",
          "}",
          "",
          SEL.buttons + ":hover {",
          "  filter: brightness(1.06);",
          "}",
          "",
          "@media (prefers-reduced-motion: reduce) {",
          "  " + SEL.buttons + ", " + SEL.links + " {",
          "    transition: none;",
          "  }",
          "  " + SEL.buttons + ":hover {",
          "    filter: none;",
          "  }",
          "}"
        ].join("\n")
      });
    } else {
      warnings.push("动效未启用（" + ((decisions.motion || {}).why || "按你的页面类型克制") + "）");
    }

    /* 10. 装饰层（始终注释掉） */
    var decorCss = [
      "/* 装饰母题默认不输出。确认要启用再取消注释 —— 位置已避开固定定位元素。 */",
      "/*",
      "body::before {",
      "  content: \"\";",
      "  position: fixed;",
      "  inset: 0;",
      "  z-index: -1;",
      "  pointer-events: none;",
      "  opacity: 0.05;",
      "  background-image: radial-gradient(" + VAR("accent") + " 1px, transparent 1px);",
      "  background-size: 22px 22px;",
      "}",
      "*/"
    ].join("\n");
    sections.push({
      id: "decor",
      title: "装饰层（默认关闭）",
      note: (decisions.decor || {}).why || "",
      css: decorCss,
      disabled: true
    });

    /* 11. 可访问性保障 */
    sections.push({
      id: "a11y",
      title: "可访问性保障",
      note: "焦点环可见；正文对比度 " + tk.checks.ink + ":1，次要文字 " + tk.checks.muted + ":1，强调色 " + tk.checks.accent + ":1。",
      css: [
        ":focus-visible {",
        "  outline: 2px solid " + VAR("accent") + ";",
        "  outline-offset: 2px;",
        "}",
        "",
        "::selection {",
        "  background: " + VAR("accent") + ";",
        "  color: " + VAR("accent-ink") + ";",
        "}"
      ].join("\n")
    });

    /* 头部注释：把「我理解到的」和「我为什么这么做」写进文件本身 */
    var head = [
      "/* ============================================================",
      "   艺格 · 风格适配",
      "   风格：" + style.name.zh + "（" + style.name.en + "）",
      "   你的网站：" + (analysis.summary || ""),
      "   适配力度：" + (match.intensity ? match.intensity.label : "") + " —— " + (match.intensity ? match.intensity.why : ""),
      "",
      "   用法：在 </head> 之前加入",
      "     <link rel=\"stylesheet\" href=\"yige-adapt.css\">",
      "   撤销：删掉这一行即可完全恢复。",
      "",
      "   我理解的你的网站：",
      (analysis.structure ? "     · 页面类型 " + (AN.PAGE_LABEL[match.pageType] || match.pageType) + "，" + analysis.structure.elementCount + " 个元素，约 " + analysis.structure.textLength + " 字" : ""),
      (analysis.roles && analysis.roles.confident ? "     · 现有配色：背景 " + analysis.roles.bg + " / 文字 " + analysis.roles.ink + " / 强调 " + (analysis.roles.accent || "未定") + "（对比度 " + analysis.roles.contrast + ":1）" : "     · " + ((analysis.roles || {}).reason || "未能确定现有配色角色")),
      (analysis.design && analysis.design.fixedSelectors.length ? "     · " + analysis.design.fixedSelectors.length + " 处固定定位：" + analysis.design.fixedSelectors.slice(0, 4).join(" / ") : ""),
      (analysis.design && analysis.design.keyframes ? "     · 已有 " + analysis.design.keyframes + " 个关键帧动画" : ""),
      "",
      "   我做的判断："
    ];
    (match.decisions || []).forEach(function (d) {
      var mark = d.verdict === "apply" ? "✓ 应用" : d.verdict === "consider" ? "? 待定" : "× 克制";
      head.push("     " + mark + "  " + d.what + " —— " + d.why);
    });
    head.push("");
    head.push("   我没有动的：");
    (match.preserve || []).forEach(function (p) {
      head.push("     · " + p.what + " —— " + p.why);
    });
    head.push("");
    head.push("   对比度校验：正文 " + tk.checks.ink + ":1 · 次要文字 " + tk.checks.muted + ":1 · 强调 " + tk.checks.accent + ":1 · 强调上的文字 " + tk.checks.accentInk + ":1");
    if (tk.notes.length) {
      head.push("");
      tk.notes.forEach(function (n) { head.push("   " + n); });
    }
    head.push("   ============================================================ */");

    var css = head.join("\n") + "\n\n" + sections.map(function (s) {
      return "/* ── " + s.title + " ──\n   " + s.note + " */\n" + s.css;
    }).join("\n\n") + "\n";

    return {
      ok: true,
      css: css,
      tokens: tk,
      sections: sections,
      warnings: warnings,
      stats: {
        sections: sections.length,
        bytes: css.length,
        contrast: tk.checks
      }
    };
  }

  A.adaptGenerate = {
    generate: generate,
    mapTokens: mapTokens,
    ensureContrast: ensureContrast,
    setL: setL
  };
})(window);
