/* 匹配引擎 —— 理解风格如何与「这个」网站匹配

   同一套风格用在落地页和后台界面上，落地方式完全不同：
   落地页可以放开装饰与动效，后台界面只能改配色和密度。
   所以这里不做「风格有什么就上什么」，而是逐项判断：
   这一手能不能落到这个网站上，落到什么程度，依据是什么。

   每条决策都带 evidence —— 引用分析器在用户网站里查到的具体东西。
   没有依据的判断等于没理解。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});

  /* 页面类型决定适配力度：内容型重可读，应用型重效率，营销页可以放开 */
  var INTENSITY = {
    landing: { v: 1.0, label: "充分", why: "营销页的装饰与动效是表达的一部分，可以放手用" },
    gallery: { v: 0.85, label: "较充分", why: "作品展示页允许氛围，但动效要克制以免抢戏" },
    blog: { v: 0.7, label: "适度", why: "文章页以阅读为先，装饰只放在不干扰文字的位置" },
    docs: { v: 0.5, label: "克制", why: "文档站的价值是查得快，装饰与动效都会拖慢扫读" },
    app: { v: 0.4, label: "高度克制", why: "应用界面每天要看几十次，任何额外装饰都是负担" },
    form: { v: 0.4, label: "高度克制", why: "表单页要降低填写阻力，装饰与动效都应让位" },
    unknown: { v: 0.6, label: "适度", why: "无法判断页面类型，取保守的中间值" }
  };

  function hasConstraint(analysis, id) {
    return (analysis.constraints || []).filter(function (c) { return c.id === id; })[0] || null;
  }

  function pt(analysis) {
    return analysis && analysis.structure ? analysis.structure.pageType.type : "unknown";
  }

  /* ---------- 风格精神：从数据里提炼，不是复制 CSS ---------- */

  function essence(style) {
    var g = A.motif ? A.motif.resolve(style) : null;
    var L = A.uiLang ? A.uiLang.resolve(style, false) : null;
    var out = [];

    /* 1. 最能代表它的可观察特征（前两条 traits） */
    var traits = style.traits || [];
    if (traits.length) {
      out.push({
        title: "可观察特征",
        text: traits.slice(0, 2).join("；"),
        realize: "先在你的网站上找到这两点对应的元素（通常是标题、卡片、按钮），把它们的视觉特征对齐过去。"
      });
    }

    /* 2. 视觉语法的底层规则 */
    if (g && g.note) {
      out.push({
        title: "视觉语法 · " + (g.label || g.key),
        text: g.note,
        realize: "这是它的底层规则，不是具体样式。适配时优先满足规则，再考虑具体数值。"
      });
    }

    /* 3. 组件层面的手法（按钮 / 卡片 / 输入 / 数据） */
    if (L && L.skin && L.skin.rules && L.skin.rules.length) {
      out.push({
        title: "组件手法",
        text: L.skin.rules.slice(0, 2).join("；"),
        realize: "只改你网站上真实存在的组件类型；没有的组件不用硬造。"
      });
    }

    /* 4. 配色性格 */
    var p = style.palette || [];
    if (p.length >= 5) {
      out.push({
        title: "配色性格",
        text: describePalette(p),
        realize: "按角色映射（背景 / 文字 / 强调 / 线条），不是按色值替换。"
      });
    }

    return out;
  }

  function describePalette(p) {
    var lum = A.adaptAnalyze.lum, sat = A.adaptAnalyze.sat;
    var sorted = p.slice().sort(function (a, b) { return lum(a) - lum(b); });
    var darkest = sorted[0], lightest = sorted[sorted.length - 1];
    var vivid = p.slice().sort(function (a, b) { return sat(b) - sat(a); })[0];
    var bits = [];
    bits.push("明暗跨度 " + (lum(lightest) > 0.6 && lum(darkest) < 0.15 ? "很大，适合做正文与背景的强对比" : "中等，适合柔和的层次"));
    bits.push("最饱和的 " + vivid + " 是天然的强调色");
    bits.push("低饱和色 " + sorted[1] + " / " + sorted[sorted.length - 2] + " 适合做次要文字与分隔");
    return bits.join("；");
  }

  /* ---------- 逐项决策 ---------- */

  function decide(style, analysis, opts) {
    opts = opts || {};
    var type = pt(analysis);
    var inten = INTENSITY[type] || INTENSITY.unknown;
    var d = analysis.design, roles = analysis.roles;
    var st = analysis.structure;
    var fixedC = hasConstraint(analysis, "fixed-elements");
    var motionC = hasConstraint(analysis, "existing-motion");
    var fwC = hasConstraint(analysis, "framework");
    var impC = hasConstraint(analysis, "important");
    var out = [];

    /* 1. 配色 —— 必用 */
    out.push({
      id: "color",
      category: "配色",
      verdict: "apply",
      what: "按语义角色映射配色",
      how: roles && roles.confident
        ? "你的背景 " + roles.bg + " / 文字 " + roles.ink + " / 强调 " + (roles.accent || "未定") +
          " 会被替换成风格色板里扮演相同角色的颜色，而不是整体贴上去。"
        : "没能确定你现有配色的角色，会用风格色板直接建立一套安全的角色（背景 / 文字 / 强调 / 线条）。",
      why: "配色是风格最直接的表达，也是最不影响功能的一层。",
      risk: "low",
      evidence: roles && roles.confident
        ? "识别到正文对比度 " + roles.contrast + ":1" + (roles.contrast < 4.5 ? "（未达 AA，适配时会一并修正）" : "")
        : (roles && roles.reason) || "未找到颜色声明"
    });

    /* 2. 对比度守恒 —— 必用 */
    out.push({
      id: "contrast",
      category: "可访问性",
      verdict: "apply",
      what: "强制 WCAG AA 对比度",
      how: "映射后的正文对背景至少 4.5:1，控件边界至少 3:1；不达标会自动沿 OKLab 调整亮度，直到达标为止。",
      why: "风格再好看也不能牺牲可读性。这是硬约束，不提供关闭选项。",
      risk: "none",
      evidence: roles && roles.contrast
        ? "你当前的正文对比度是 " + roles.contrast + ":1"
        : "当前对比度未知，按最严格的方式校验"
    });

    /* 3. 字体 —— 必用，但检测图标字体 */
    var iconFont = detectIconFont(d);
    out.push({
      id: "font",
      category: "排版",
      verdict: iconFont ? "consider" : "apply",
      what: "替换字体栈",
      how: iconFont
        ? "你的样式表里有图标字体（" + iconFont + "）。覆盖层只会改文字元素的 font-family，不动图标类，避免图标变成方块。"
        : "正文与标题换成风格的字体栈；你原有的字体如果有品牌或授权要求，可以在导出时选择保留。",
      why: "字体是风格气质的一半，但换错会破坏图标与品牌识别。",
      risk: iconFont ? "medium" : "low",
      evidence: iconFont ? "检测到 " + iconFont : "未发现图标字体"
    });

    /* 4. 圆角与边框 —— 必用，但注意盒模型 */
    out.push({
      id: "shape",
      category: "形态",
      verdict: "apply",
      what: "统一圆角与边框语言",
      how: "按钮、卡片、输入框的圆角与边框粗细对齐风格。只改圆角与颜色，不改边框宽度 —— 改宽度会改变盒模型、让布局跳动。",
      why: "形状语言是风格辨识度的重要来源，且不影响布局。",
      risk: "low",
      evidence: d && d.radii && d.radii.length
        ? "你现有的圆角有 " + d.radii.slice(0, 3).map(function (x) { return x.value; }).join(" / ")
        : "未声明圆角，会统一建立"
    });

    /* 5. 阴影层次 —— 选用 */
    out.push({
      id: "shadow",
      category: "层次",
      verdict: "consider",
      what: "重建阴影与层次",
      how: d && d.shadows && d.shadows.length
        ? "你已有 " + d.shadows.length + " 种阴影。覆盖层只在卡片类元素上统一，其余保持原样。"
        : "卡片类元素会获得风格统一的阴影。",
      why: "阴影影响层次感，但强改会压掉你原本的层级设计。",
      risk: "low",
      evidence: d && d.shadows && d.shadows.length
        ? "现有阴影 " + d.shadows.slice(0, 2).map(function (x) { return x.value.slice(0, 40); }).join(" | ")
        : "未声明阴影"
    });

    /* 6. 间距节奏 —— 选用，只调不影响布局的部分 */
    out.push({
      id: "rhythm",
      category: "节奏",
      verdict: "consider",
      what: "调整行高与标题间距",
      how: "只调行高、标题上下间距与列表项间距；不动容器 padding 与栅格 gap，避免布局整体位移。",
      why: "间距是风格的呼吸感所在，但它和布局耦合最深，所以只碰安全的那部分。",
      risk: "medium",
      evidence: "页面共 " + (st ? st.elementCount : 0) + " 个元素、约 " + (st ? st.textLength : 0) + " 字，" +
        (st && st.density > 12 ? "文字密度较高，行高调整会明显影响阅读节奏" : "文字密度不高，调整空间较大")
    });

    /* 7. 装饰母题 —— 依据页面类型与约束 */
    var decor = decideDecor(style, analysis, type, fixedC, inten);
    out.push(decor);

    /* 8. 动效 —— 依据现有动效与页面类型 */
    out.push(decideMotion(style, analysis, type, motionC, inten));

    /* 9. 框架 —— 有框架时降级 */
    if (fwC) {
      out.push({
        id: "framework",
        category: "兼容",
        verdict: "restrain",
        what: "不覆盖框架的栅格与工具类",
        how: "覆盖层只用语义元素与明显的组件类（.btn / .card / .btn-primary），不改框架的 spacing / display / grid 工具类。",
        why: "框架的工具类被大量依赖，改动会波及全站。",
        risk: "high",
        evidence: fwC.title
      });
    }

    /* 10. !important 保护 */
    if (impC) {
      out.push({
        id: "important",
        category: "兼容",
        verdict: "restrain",
        what: "覆盖层不使用 !important",
        how: "所有规则用低特异性（单类或元素选择器），让你原有的 !important 仍然生效。",
        why: "你的样式里有 " + impC.title.replace(/[^\d]/g, "") + " 处 !important，说明有必须保留的强约束。",
        risk: "medium",
        evidence: impC.title
      });
    }

    return out;
  }

  function detectIconFont(design) {
    if (!design || !design.fonts) return null;
    var hits = design.fonts.filter(function (f) {
      return /icon|awesome|glyphicon|material.?icons|feather|remixicon|iconfont/i.test(f.value);
    });
    return hits.length ? hits[0].value : null;
  }

  function decideDecor(style, analysis, type, fixedC, inten) {
    var d = analysis.design;
    var heavy = ["docs", "app", "form"].indexOf(type) >= 0;

    /* 内容型页面 + 固定定位：两条理由叠加，直接关掉 */
    if (fixedC && heavy) {
      return {
        id: "decor",
        category: "装饰",
        verdict: "restrain",
        what: "装饰母题默认关闭",
        how: "装饰层不输出。",
        why: "这是" + (A.adaptAnalyze.PAGE_LABEL[type] || type) + "，装饰会干扰扫读；而且你有 " +
          fixedC.title.replace(/[^\d]/g, "") + " 固定定位，装饰层容易和它们重叠。",
        risk: "high",
        evidence: (fixedC.selectors || []).join(" / ")
      };
    }

    /* 有固定定位但页面允许氛围：可选开启，位置避开固定元素 */
    if (fixedC) {
      return {
        id: "decor",
        category: "装饰",
        verdict: "consider",
        what: "装饰母题可选开启，且已避开固定定位元素",
        how: "装饰只加在文档流的边角与章节分隔处，z-index 低于固定定位元素。默认注释掉，你确认后再启用。",
        why: "你有 " + fixedC.title.replace(/[^\d]/g, "") + " 固定定位，所以装饰位置需要让路；但这类页面本身允许氛围表达。",
        risk: "medium",
        evidence: (fixedC.selectors || []).join(" / ")
      };
    }

    if (heavy) {
      return {
        id: "decor",
        category: "装饰",
        verdict: "restrain",
        what: "装饰母题只作用于分隔线",
        how: "只在 <hr> 与章节分隔处使用风格的线型，不加背景纹理与角饰。",
        why: INTENSITY[type].why,
        risk: "medium",
        evidence: "页面类型判定为 " + (A.adaptAnalyze.PAGE_LABEL[type] || type) + "，元素数 " + (analysis.structure ? analysis.structure.elementCount : 0)
      };
    }

    return {
      id: "decor",
      category: "装饰",
      verdict: "consider",
      what: "装饰母题可选开启",
      how: "会加在页面边角与章节分隔处，透明度控制在不干扰文字的范围内。默认注释掉，你确认后再启用。",
      why: "这类页面允许氛围表达，但装饰是否合适取决于你的品牌调性，不该由工具替你决定。",
      risk: "medium",
      evidence: "页面类型 " + (A.adaptAnalyze.PAGE_LABEL[type] || type) + "，没有固定定位元素遮挡风险"
    };
  }

  function decideMotion(style, analysis, type, motionC, inten) {
    var d = analysis.design;
    var minimal = ["app", "form", "docs"].indexOf(type) >= 0;

    if (motionC) {
      return {
        id: "motion",
        category: "动效",
        verdict: "restrain",
        what: "只加悬停反馈，不加入场编排",
        how: "覆盖层只给按钮与链接加一个简短的悬停位移与颜色过渡，时长与缓动对齐风格；不动你已有的动画。",
        why: "你的样式里已有 " + (d ? d.keyframes : 0) + " 个关键帧与 " + (d ? d.transitions : 0) + " 处过渡，叠加入场编排会打架。",
        risk: "medium",
        evidence: (motionC.selectors || []).slice(0, 4).join(" / ")
      };
    }

    if (minimal) {
      return {
        id: "motion",
        category: "动效",
        verdict: "consider",
        what: "只有悬停与聚焦反馈",
        how: "不加滚动入场与氛围动效。",
        why: INTENSITY[type].why,
        risk: "low",
        evidence: "页面类型 " + (A.adaptAnalyze.PAGE_LABEL[type] || type)
      };
    }

    return {
      id: "motion",
      category: "动效",
      verdict: "consider",
      what: "悬停反馈 + 可选入场编排",
      how: "悬停反馈默认开启；滚动入场编排默认注释掉，它需要 IntersectionObserver 脚本配合，单靠 CSS 做不到。",
      why: "动效是风格的呼吸方式，但入场编排会改变内容出现的节奏，应该由你决定要不要。",
      risk: "medium",
      evidence: "你的样式里没有现有动效，不会冲突"
    };
  }

  /* ---------- 明确不动的部分 ---------- */

  function preserve(analysis) {
    var d = analysis.design;
    var out = [
      { what: "布局结构", why: "栅格、定位、尺寸、display 全部不动 —— 适配只改视觉语言，不改你的信息架构。" },
      { what: "交互行为", why: "不动 JS、不动表单提交、不动链接与事件。" },
      { what: "响应式断点", why: d && d.breakpoints && d.breakpoints.length
          ? "你现有的 " + d.breakpoints.length + " 个断点保持原样，覆盖层不新增也不修改媒体查询。"
          : "覆盖层不新增媒体查询。" }
    ];
    if (d && d.vars && Object.keys(d.vars).length) {
      out.push({
        what: "你现有的 CSS 变量",
        why: "你有 " + Object.keys(d.vars).length + " 个自定义属性（" + Object.keys(d.vars).slice(0, 4).join(", ") +
          "）。覆盖层用独立的 --yige-* 命名空间，不覆盖它们。"
      });
    }
    return out;
  }

  /* ---------- 入口 ---------- */

  function match(style, analysis, opts) {
    var type = pt(analysis);
    var inten = INTENSITY[type] || INTENSITY.unknown;
    var decisions = decide(style, analysis, opts);

    var apply = decisions.filter(function (x) { return x.verdict === "apply"; });
    var consider = decisions.filter(function (x) { return x.verdict === "consider"; });
    var restrain = decisions.filter(function (x) { return x.verdict === "restrain"; });

    var headline = "以「" + style.name.zh + "」适配你的" + (A.adaptAnalyze.PAGE_LABEL[type] || "页面") +
      "：" + apply.length + " 项直接应用，" + consider.length + " 项由你决定，" + restrain.length + " 项建议克制。";

    return {
      style: { id: style.id, zh: style.name.zh, en: style.name.en },
      pageType: type,
      intensity: inten,
      essence: essence(style),
      decisions: decisions,
      apply: apply,
      consider: consider,
      restrain: restrain,
      preserve: preserve(analysis),
      headline: headline
    };
  }

  A.adaptMatch = {
    match: match,
    essence: essence,
    INTENSITY: INTENSITY
  };
})(window);
