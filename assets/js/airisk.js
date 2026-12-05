/* AI 生成友好度 / 返工风险评估
   回答调研里的第四个缺口：哪些风格适合交给 AI 起草，哪些必须手写核心视觉层。

   全部输入都是站内已有的可观察数据（视觉语法族、纹理、版式、色板、字体、动效配方），
   不新增数据字段、不依赖模型、确定性可复现。分数是「设计约束的可编码程度」，
   不是对任何模型能力的测量；返工区间是经验判断线，不是统计结果。 */

(function (global) {
  var A = global.ART_ATLAS;
  var WEIGHT = { grid: 0.28, ornament: 0.26, palette: 0.18, type: 0.14, motion: 0.14 };
  var DIM_LABEL = {
    grid: "版式可栅格化",
    ornament: "装饰可省略度",
    palette: "色彩可编码度",
    type: "排版常规度",
    motion: "动效可关闭度"
  };

  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }

  function sat(hex) {
    var c = A.a11y.hex2rgb(hex);
    var max = Math.max(c.r, c.g, c.b), min = Math.min(c.r, c.g, c.b);
    return max === 0 ? 0 : (max - min) / max;
  }

  function gridDim(style, g) {
    var base = {
      grid: 92, split: 88, center: 70, fullbleed: 58, offset: 46, vertical: 30
    }[g.layout] || 65;
    var tex = { none: 6, hairgrid: 6, grid: 4, lines: 2, rays: -4, waves: -5, weave: -5 }[g.texture] || 0;
    var frame = /rect/.test(g.frame) ? 4 : /scroll|arch|oval|notch|tilt/.test(g.frame) ? -5 : 0;
    var platform = style.ui ? 10 : 0;
    var score = clamp(base + tex + frame + platform);
    var why = "版式为「" + ({ grid: "几何分格", split: "均衡分栏", center: "居中对称", fullbleed: "满版叠字", offset: "错位叠层", vertical: "竖排" }[g.layout] || g.layout) + "」" +
      (g.layout === "vertical" ? "，非横向栅格，模型最容易在此丢结构" :
        g.layout === "offset" || g.layout === "fullbleed" ? "，叠层与出血边界需要人工定坐标" :
          "，可用常规栅格与弹性布局表达");
    return { key: "grid", label: DIM_LABEL.grid, score: score, weight: WEIGHT.grid, why: why };
  }

  function ornamentDim(style, g, L) {
    var texScore = {
      none: 92, hairgrid: 90, grid: 86, lines: 80, paper: 68, canvas: 64,
      dots: 60, hairgrid2: 88, concrete: 48, grain: 44, dots2: 60,
      waves: 40, scan: 42, checker: 46, weave: 38, glow: 34, foil: 30, rays: 30
    }[g.texture] || 60;
    var ruleScore = { hair: 90, heavy: 64, double: 50, ornament: 38 }[g.rule] || 70;
    var tags = (g.corner.match(/<(path|circle|rect|ellipse|polygon)\b/g) || []).length;
    var decor = L.skin.decor;
    var decorAdj = /numeral|gridmark|canvasmark|folio|type/.test(decor) ? 6 :
      /vine|rose|spiral|rays|halftone|scanbar|pixels|lozenge|perforation|hand|concrete|glowmark/.test(decor) ? -6 : 0;
    var score = clamp(texScore * 0.5 + ruleScore * 0.35 + Math.max(20, 100 - tags * 6) * 0.15 + decorAdj);
    var why = "背景纹理「" + g.texture + "」、分隔规则「" + g.rule + "」" +
      (score < 50 ? "：装饰由程序生成 SVG 承载，AI 无法凭截图反推，只能照抄素材" :
        score < 72 ? "：需要额外纹理层，但可用 CSS 背景近似" : "：装饰极简，纯色与细线即可还原");
    return { key: "ornament", label: DIM_LABEL.ornament, score: score, weight: WEIGHT.ornament, why: why };
  }

  function paletteDim(style, t) {
    var p = (style.palette && style.palette.length ? style.palette : []).slice(0, 6);
    var high = p.filter(function (c) { return sat(c) > 0.55; }).length;
    var lums = p.map(function (c) { return A.a11y.luminance(c); });
    var spread = lums.length ? Math.max.apply(null, lums) - Math.min.apply(null, lums) : 0;
    var score = clamp(94 - high * 9 - spread * 18 + (style.ui ? 8 : 0));
    var why = "色板 " + p.length + " 色，高饱和 " + high + " 个，明度跨度 " + spread.toFixed(2) +
      (style.ui ? "；条目自带真实平台令牌，可直接作为唯一事实源" :
        high >= 3 ? "；多色高对比需要逐色校准，最易出现「差一阶」" : "；色值可完整写进 token 表");
    return { key: "palette", label: DIM_LABEL.palette, score: score, weight: WEIGHT.palette, why: why };
  }

  function typeDim(style, t, g) {
    var serif = /Songti|STSong|SimSun|Georgia|serif/i.test(t.font);
    var vertical = g.layout === "vertical";
    var track = parseFloat(t.tracking) || 0;
    var score = clamp((vertical ? 30 : serif ? 62 : 88) - Math.max(0, Math.abs(track) - 0.03) * 120 - (g.layout === "offset" ? 8 : 0));
    var why = (vertical ? "竖排标题与右侧栏线" : serif ? "衬线字体与古典字距" : "常规横排无衬线") +
      "，字距 " + t.tracking +
      (vertical ? "；读写顺序与基线都不同于默认流式布局" : serif ? "；字体回退链需要显式声明" : "；系统字体栈即可覆盖");
    return { key: "type", label: DIM_LABEL.type, score: score, weight: WEIGHT.type, why: why };
  }

  function motionDim(L) {
    var m = L.motion;
    var loop = m.ambDur && m.ambDur !== "0s";
    var dur = parseFloat(m.dur) || 0;
    var score = clamp((loop ? 46 : 90) - (dur > 1 ? 8 : 0) - (/steps\(/.test(m.ease) ? 5 : 0));
    var why = "「" + m.label + "」" + (loop ? "含 " + m.ambDur + " 一轮的循环氛围动效" : "无循环动效") +
      (loop ? "；动效是风格识别的一部分，省略即失真，又难以用纯 CSS 精确复刻" : "；可整体关闭而不损伤识别度");
    return { key: "motion", label: DIM_LABEL.motion, score: score, weight: WEIGHT.motion, why: why };
  }

  var BANDS = [
    { min: 72, level: "适合 AI 起草", tone: "good", verdict: "AI 起草 + 人工定稿", rework: "约 10–25%", decision: "主体可以交给 AI，人工只做像素级收口与验收。" },
    { min: 52, level: "需要人工精修", tone: "ok", verdict: "AI 起草 + 人工精修", rework: "约 25–50%", decision: "让 AI 出骨架与布局，纹理、装饰与状态层由人工补齐。" },
    { min: 34, level: "建议只交骨架", tone: "warn", verdict: "AI 只做信息架构", rework: "约 50–70%", decision: "预计过半内容要改。按 METR 的经验判断线，改动超过 50% 时手写更划算。" },
    { min: 0, level: "建议手写视觉层", tone: "bad", verdict: "手写核心视觉层", rework: "70% 以上", decision: "风格识别几乎全在非标准结构里，AI 输出大概率是「看着像、其实不是」。" }
  ];

  function band(score) {
    for (var i = 0; i < BANDS.length; i++) if (score >= BANDS[i].min) return BANDS[i];
    return BANDS[BANDS.length - 1];
  }

  var cache = {};
  function forStyle(style) {
    if (!style) return null;
    if (cache[style.id]) return cache[style.id];
    var g = A.motif.resolve(style);
    var L = A.uiLang.resolve(style, false);
    var t = A.uiPreview.tokens(style, "auto");
    var dims = [gridDim(style, g), ornamentDim(style, g, L), paletteDim(style, t), typeDim(style, t, g), motionDim(L)];
    var score = clamp(dims.reduce(function (sum, d) { return sum + d.score * d.weight; }, 0));
    var b = band(score);
    var weakest = dims.slice().sort(function (a, c) { return a.score - c.score; }).slice(0, 2);
    var advice = [
      "先把本页「AI 规则包」粘进项目根目录，让模型引用 token 而不是自己猜色值。",
      "生成后把 CSS 贴回本页「回贴比对」，逐项核对色差与硬编码；AI 没有渲染反馈回路，这一步不能省。",
      "按「状态矩阵」补齐错误、空、加载、禁用与权限分支，AI 默认只给快乐路径。"
    ];
    if (score < 52) advice.push("核心装饰与页面仪式建议手写或用站内 SVG 素材，不要让模型用圆角卡片近似。");
    else advice.push("验收时重点看跨屏一致性：同一 token 在三个断点下必须取值相同。");
    var out = {
      id: style.id,
      score: score,
      level: b.level,
      tone: b.tone,
      verdict: b.verdict,
      rework: b.rework,
      decision: b.decision,
      dims: dims,
      weakest: weakest,
      reasons: weakest.map(function (d) { return d.label + "仅 " + d.score + " 分：" + d.why; }),
      advice: advice,
      disclaimer: "分数衡量的是「设计约束能否被机器表达」，不是模型能力评测；返工区间是经验判断线，非统计测量。",
      grammar: g.label,
      motion: L.motion.label
    };
    cache[style.id] = out;
    return out;
  }

  function summaryLine(style) {
    var r = forStyle(style);
    return r ? r.score + " 分 · " + r.verdict : "";
  }

  /* 全站分布：让单条分数有参照系，而不是一个孤立的数字 */
  var distCache = null;
  function distribution() {
    if (distCache) return distCache;
    var out = { total: A.data.all.length, bands: BANDS.map(function (b) {
      return { level: b.level, tone: b.tone, count: 0 };
    }) };
    A.data.all.forEach(function (s) {
      var r = forStyle(s);
      if (!r) return;
      for (var i = 0; i < BANDS.length; i++) {
        if (r.score >= BANDS[i].min) { out.bands[i].count++; break; }
      }
    });
    distCache = out;
    return out;
  }

  A.aiRisk = { forStyle: forStyle, summaryLine: summaryLine, distribution: distribution, bands: BANDS, weights: WEIGHT };
})(window);
