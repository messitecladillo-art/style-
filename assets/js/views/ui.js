/* 界面演示视图
   五个标签共用左侧风格选择：预览 / 规格与导出 / 组件画廊 / 并排对比 / AI 交接。 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  var DEVICES = {
    desktop: { label: "桌面", width: 1180, height: 780 },
    tablet: { label: "平板", width: 834, height: 780 },
    phone: { label: "手机", width: 390, height: 780 }
  };
  var LAYOUT_LABEL = { landing: "落地页", dashboard: "仪表盘", form: "表单" };
  var THEME_LABEL = { auto: "随风格", light: "浅色", dark: "深色" };
  var TABS = ["preview", "spec", "gallery", "compare", "handoff"];
  var DIFF_ROWS = [
    { label: "背景", key: "bg", color: true },
    { label: "卡片表面", key: "surface", color: true },
    { label: "正文", key: "ink", color: true },
    { label: "弱化文字", key: "muted", color: true },
    { label: "描边", key: "line", color: true },
    { label: "强调色", key: "accent", color: true },
    { label: "按钮文字", key: "accentInk", color: true },
    { label: "圆角", key: "radius" },
    { label: "字体", key: "font" },
    { label: "字距", key: "tracking" },
    { label: "边框", key: "border" },
    { label: "阴影", key: "shadow" }
  ];

  var TEXTURE_LABEL = {
    foil: "金箔颗粒", canvas: "画布织纹", paper: "纸纤维", rays: "放射线",
    grid: "方格网", hairgrid: "细网格", concrete: "混凝土颗粒", grain: "粗颗粒",
    dots: "印刷网点", waves: "同心波纹", scan: "扫描线", checker: "棋盘格",
    weave: "编织斜纹", lines: "栏线", glow: "柔光晕", none: "无"
  };
  var LAYOUT_NAME = {
    split: "均衡分栏", center: "居中对称", vertical: "竖排",
    fullbleed: "满版叠字", grid: "几何分格", offset: "错位叠层"
  };
  var FRAME_LABEL = {
    arch: "尖拱", oval: "椭圆", circle: "圆形", frame: "双层画框",
    notch: "斜切角", tilt: "斜置", scroll: "卷轴", letterbox: "遮幅", rect: "直矩形"
  };

  var els = {};
  var listQuery = "";
  var listCategory = "";
  var onlyDiff = false;
  var exportKey = "css";
  var handoffFormat = "claude";
  var handoffKey = "";
  var driftCSS = "";
  var lastDrift = null;

  function currentStyle() {
    var id = A.state.ui && A.state.ui.styleId;
    var s = id ? A.data.byId[id] : null;
    if (s) return s;
    return A.data.byId["swiss-style"] || A.data.all[0];
  }

  function uiState() {
    A.state.ui = A.state.ui || { styleId: null, layout: "landing", theme: "auto", device: "desktop", tab: "preview", motif: true, motion: true };
    if (TABS.indexOf(A.state.ui.tab) < 0) A.state.ui.tab = "preview";
    if (A.state.ui.motif === undefined) A.state.ui.motif = true;
    if (A.state.ui.motion === undefined) A.state.ui.motion = true;
    return A.state.ui;
  }

  function tab() { return uiState().tab; }

  /* ---------- 侧栏 ---------- */
  function renderList() {
    if (!els.list) return;
    var base = A.data.all;
    var q = listQuery.trim();
    if (q) base = A.search.filter(base, q);
    if (listCategory) base = base.filter(function (s) { return s.category === listCategory; });
    var activeId = currentStyle().id;
    var rows = base.map(function (s) {
      return '<button class="uipick' + (s.id === activeId ? " is-active" : "") + '" type="button" data-pick="' + s.id + '">' +
        '<span class="uipick-sw">' + s.palette.map(function (c) {
          return '<i style="background:' + c + '"></i>';
        }).join("") + '</span>' +
        '<span class="uipick-name">' + u.esc(s.name.zh) + '</span>' +
        '<span class="uipick-cat">' + u.esc(s.categoryIndex) + '</span>' +
      '</button>';
    }).join("");
    els.list.innerHTML = rows || '<p class="uipick-empty">没有匹配的风格</p>';
    var active = els.list.querySelector(".uipick.is-active");
    if (active) active.scrollIntoView({ block: "nearest" });
    if (els.listCount) els.listCount.textContent = base.length + " 条";
  }

  /* ---------- 通用缩放 ---------- */
  function fitScaled(inner, stage, width) {
    if (!inner || !stage) return;
    var avail = stage.clientWidth - 44;
    if (avail <= 0) return;
    var scale = Math.min(1, avail / width);
    inner.style.width = width + "px";
    inner.style.transform = "scale(" + scale + ")";
    var apply = function () {
      var h = inner.scrollHeight || DEVICES.desktop.height;
      stage.style.height = Math.round(h * scale + 44) + "px";
    };
    apply();
    if (global.requestAnimationFrame) global.requestAnimationFrame(apply);
  }

  /* ---------- 标签与工具栏 ---------- */
  function renderTabs() {
    var cur = tab();
    TABS.forEach(function (name) {
      var panel = u.qs("#ui-panel-" + name);
      if (panel) panel.hidden = name !== cur;
    });
    u.qsa("[data-ui-tab]").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-ui-tab") === cur));
    });
    if (els.toolbar) els.toolbar.setAttribute("data-tab", cur);
  }

  function renderToolbar() {
    var st = uiState();
    u.qsa("[data-ui-layout]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ui-layout") === st.layout));
    });
    u.qsa("[data-ui-device]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ui-device") === st.device));
    });
    u.qsa("[data-ui-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ui-theme") === st.theme));
    });
    u.qsa("[data-ui-motif]").forEach(function (b) {
      var on = st.motif !== false;
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "风格语法 · 开" : "风格语法 · 关";
    });
    u.qsa("[data-ui-motion]").forEach(function (b) {
      var on = st.motion !== false && st.motif !== false;
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "动效 · 开" : "动效 · 关";
      b.disabled = st.motif === false;
    });
    u.qsa("[data-ui-replay]").forEach(function (b) {
      b.disabled = st.motif === false || st.motion === false;
    });
    if (els.jump) els.jump.textContent = currentStyle().name.zh;
  }

  /* ---------- 标签一：预览 ---------- */
  function renderStage() {
    if (!els.inner) return;
    var s = currentStyle(), st = uiState();
    var width = DEVICES[st.device].width;
    els.inner.innerHTML = A.uiPreview.render(s, { layout: st.layout, theme: st.theme, width: width, motif: st.motif !== false, motion: st.motion !== false });
    els.stage.setAttribute("data-device", st.device);
    fitScaled(els.inner, els.stage, width);
    renderTokens(s);
    if (els.stageTitle) els.stageTitle.textContent = s.name.zh + " · " + (LAYOUT_LABEL[st.layout] || "界面");
    if (els.stageSub) {
      els.stageSub.textContent = s.name.en + " / " + (THEME_LABEL[st.theme] || "") + " / " + DEVICES[st.device].label;
    }
  }

  function renderTokens(style) {
    if (!els.tokens) return;
    var t = A.uiPreview.tokens(style, uiState().theme);
    var keys = [
      ["背景", t.bg], ["表面", t.surface], ["文字", t.ink], ["弱化", t.muted],
      ["描边", t.line], ["强调", t.accent]
    ];
    els.tokens.innerHTML = keys.map(function (k) {
      return '<div class="uitoken"><i style="background:' + k[1] + '"></i><span>' + k[0] + '</span><code>' + k[1] + '</code></div>';
    }).join("") +
      '<div class="uitoken uitoken-text"><span>圆角</span><code>' + u.esc(t.radius) + '</code></div>' +
      '<div class="uitoken uitoken-text"><span>字体</span><code>' + u.esc(t.font.split(",")[0].replace(/"/g, "")) + '</code></div>';
    if (els.css) els.css.textContent = A.uiPreview.cssVars(style, uiState().theme);
  }

  /* ---------- 视觉语法 + 设计语言说明 ---------- */
  function activeView() {
    return tab() === "gallery" ? "gallery" : (uiState().layout || "landing");
  }

  function renderGrammar() {
    if (!els.grammar) return;
    var st = uiState(), s = currentStyle();
    if (st.motif === false) {
      els.grammar.innerHTML = '<div class="uigrammar-off"><b>纯令牌模式</b>' +
        '<span>已关闭视觉语法与设计语言：只保留颜色、圆角、字体与阴影，四个页面完全同构、界面静止，便于逐项比对令牌差异。点工具栏「风格语法」可恢复。</span></div>';
      return;
    }
    var g = A.uiPreview.grammar(s);
    var kind = s.preview && s.preview.kind;
    var source = kind === "image" ? "馆藏原作" : kind === "web" ? "语法母题" : "程序样张";
    var L = A.uiLang.resolve(s, false);
    var d = A.uiLang.describe(s, activeView(), L);
    var chips = [
      ["纹理", TEXTURE_LABEL[g.texture] || g.texture],
      ["版式", LAYOUT_NAME[g.layout] || g.layout],
      ["框形", FRAME_LABEL[g.frame] || g.frame],
      ["主视觉", source],
      ["当前页面", d.viewLabel],
      ["动效", d.motion.label + (st.motion === false ? "（关）" : "")]
    ].map(function (x) {
      return '<span><i>' + u.esc(x[0]) + '</i>' + u.esc(x[1]) + '</span>';
    }).join("");
    var rules = (g.evidence || []).map(function (x) {
      return '<code>' + u.esc(x) + '</code>';
    }).join("");
    var ruleList = d.rules.map(function (r) {
      return '<div class="uigrammar-rule"><b>' + u.esc(r.name) + '</b><span>' + u.esc(r.text) + '</span></div>';
    }).join("");
    /* 风格签名：这条风格从自身 traits / 关键词里提炼的个性处理 */
    var dna = A.uiDna ? A.uiDna.extract(s) : null;
    var dnaBlock = "";
    if (dna) {
      var dnaChips = dna.chips.map(function (c) {
        return '<span><i>' + u.esc(c.label) + '</i>' + u.esc(c.text) +
          (c.evidence ? '<em>「' + u.esc(c.evidence) + '」</em>' : '') + '</span>';
      }).join("");
      dnaBlock = '<div class="uigrammar-dna"><b>风格签名 · 这条风格自己的处理</b>' +
        '<p>从这条风格的描述与可观察特征里提炼，而不是套用族的通用皮肤：标题字族、母题符号、线条气质、表面质感与节奏都按它自己的意思来。</p>' +
        '<div class="uigrammar-dna-chips">' + dnaChips + '</div></div>';
    }
    els.grammar.innerHTML =
      '<div class="uigrammar-head"><b>视觉语法 · ' + u.esc(g.label) + '</b>' +
        '<span>' + u.esc(g.basis) + ' · 由数据推断，可用条目的 grammar 字段覆盖</span></div>' +
      '<p>' + u.esc(g.note) + '</p>' +
      '<div class="uigrammar-chips">' + chips + '</div>' +
      (rules ? '<div class="uigrammar-rules"><span>依据的可观察规则</span>' + rules + '</div>' : '') +
      '<div class="uigrammar-lang">' +
        '<div class="uigrammar-head"><b>设计语言 · ' + u.esc(d.label) + ' / ' + u.esc(d.viewLabel) + '</b>' +
          '<span>条目种子 ' + u.esc(d.seedText) + ' · 同族不同条目的装饰数量与角度也不同</span></div>' +
        '<p class="uigrammar-ritual"><i>页面仪式</i>' + u.esc(d.ritual) + '</p>' +
        '<div class="uigrammar-rulelist">' + ruleList + '</div>' +
        '<div class="uigrammar-motion"><b>' + u.esc(d.motion.label) +
          (st.motion === false ? ' · 已关闭' : '') + '</b><span>' + u.esc(d.motion.note) + '</span></div>' +
      '</div>' + dnaBlock;
  }

  /* ---------- 标签二：规格与导出 ---------- */
  function specTable(sp) {
    var sum = A.a11y.summary(sp.audit);
    var rows = sp.audit.map(function (r) {
      var fixHtml = "—";
      if (r.fix) {
        fixHtml = '<div class="spec-fix"><i style="background:' + r.fg + '"></i><span>→</span>' +
          '<i style="background:' + r.fix.color + '"></i><code>' + r.fix.color + '</code>' +
          '<em>' + r.fix.name + '后 ' + r.fix.ratio.toFixed(2) + ':1</em></div>';
      } else if (!r.pass) {
        fixHtml = '<span class="spec-nofix">无可达解，请换背景组合</span>';
      }
      return '<tr class="spec-row spec-row--' + r.tone + '">' +
        '<td>' + u.esc(r.label) + '</td>' +
        '<td><span class="spec-dot" style="background:' + r.fg + '"></span><code>' + r.fg + '</code></td>' +
        '<td><span class="spec-dot" style="background:' + r.bg + '"></span><code>' + r.bg + '</code></td>' +
        '<td><b>' + r.ratio.toFixed(2) + ':1</b><small> / ' + r.target + '</small></td>' +
        '<td><span class="spec-badge spec-badge--' + r.tone + '">' + r.level + '</span></td>' +
        '<td>' + fixHtml + '</td>' +
      '</tr>';
    }).join("");
    return '<div class="spec-head"><h2>可访问性检查 <small>WCAG 2.1 对比度</small></h2>' +
      '<span class="spec-summary ' + (sum.fail ? "is-warn" : "is-ok") + '">' + sum.pass + " / " + sum.total +
      ' 项达标 · ' + sum.aaa + ' 项 AAA</span></div>' +
      '<p class="spec-note">正文与辅助文字按 4.5:1（AA）审计，控件边界按 3:1；7:1 记为 AAA。修正建议只做<strong>最小幅度的加深或提亮</strong>，不会改动原始令牌，深色模式同样审计。</p>' +
      '<div class="spec-scroll"><table class="spec-table"><thead><tr><th>组合</th><th>前景</th><th>背景</th><th>比率 / 目标</th><th>等级</th><th>最小改动建议</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table></div>';
  }

  function specScale(sp) {
    var cells = Object.keys(sp.scale).map(function (k) {
      var c = sp.scale[k];
      return '<div class="spec-swatch"><i style="background:' + c + '"></i><b>' + k + '</b><code>' + c + '</code></div>';
    }).join("");
    return '<h2>强调色梯度 <small>50 → 900，500 为原色</small></h2>' +
      '<p class="spec-note">在 OKLab 空间保持色相拉伸亮度，再以 WCAG 相对亮度复核单调性。可直接作为状态色、层级底色与图表序列。</p>' +
      '<div class="spec-scale">' + cells + '</div>';
  }

  function specLadders(sp) {
    var block = function (title, obj, fmt) {
      return '<div class="spec-ladder"><h3>' + title + '</h3><table><tbody>' +
        Object.keys(obj).map(function (k) {
          return '<tr><th>' + u.esc(k) + '</th><td>' + fmt(obj[k], k) + '</td></tr>';
        }).join("") + '</tbody></table></div>';
    };
    var ty = function (v) { return v.size + ' <span>/ ' + v.lineHeight + ' / ' + v.weight + '</span>'; };
    return '<h2>规格阶梯</h2>' +
      '<div class="spec-ladders">' +
        block("排版", sp.typography, ty) +
        block("间距", sp.spacing, function (v) { return '<code>' + v + '</code>'; }) +
        block("圆角", sp.radii, function (v) { return '<code>' + v + '</code>'; }) +
        block("投影", sp.shadows, function (v) { return '<code>' + u.esc(v) + '</code>'; }) +
      '</div>';
  }

  function renderSpec() {
    if (!els.spec) return;
    var s = currentStyle(), st = uiState();
    var sp = A.uiPreview.spec(s, st.theme);
    els.spec.innerHTML = specTable(sp) + specScale(sp) + specLadders(sp) +
      '<h2>主题导出</h2>' +
      '<p class="spec-note">四种格式都由同一份规格生成，可直接粘进项目；「下载主题包」会一次保存四个文件。</p>' +
      '<div class="spec-export-bar">' +
        '<div class="uitoolbar-group" role="group" aria-label="导出格式">' +
          '<button type="button" data-export="css" aria-pressed="true">CSS 变量</button>' +
          '<button type="button" data-export="scss" aria-pressed="false">SCSS map</button>' +
          '<button type="button" data-export="tailwind" aria-pressed="false">Tailwind</button>' +
          '<button type="button" data-export="w3c" aria-pressed="false">W3C Tokens</button>' +
        '</div>' +
        '<button class="btn btn-sm" type="button" data-download-one>下载当前格式</button>' +
        '<button class="btn btn-sm" type="button" data-download-all>下载主题包</button>' +
      '</div>' +
      '<pre class="uicss uicss--tall" id="ui-export-code"></pre>';
    updateExportCode();
  }

  function formats() {
    return A.uiPreview.themeFormats(currentStyle(), uiState().theme);
  }

  function updateExportCode() {
    var code = u.qs("#ui-export-code");
    if (!code) return;
    var list = formats();
    var hit = list.filter(function (f) { return f.key === exportKey; })[0] || list[0];
    exportKey = hit.key;
    code.textContent = hit.text;
    u.qsa("[data-export]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-export") === exportKey));
    });
  }

  /* ---------- 标签三：组件画廊 ---------- */
  function renderGallery() {
    if (!els.galleryInner) return;
    var s = currentStyle(), st = uiState();
    var fixed = st.device === "phone" ? 390 : st.device === "tablet" ? 834 : 0;
    var band = st.device === "phone" ? "phone" : st.device === "tablet" ? "tablet" : "desktop";
    var width = fixed || Math.max(320, els.galleryStage.clientWidth - 44);
    els.galleryInner.style.width = fixed ? fixed + "px" : "100%";
    els.galleryInner.style.transform = "none";
    els.galleryStage.style.height = "auto";
    els.galleryInner.innerHTML = A.uiPreview.gallery(s, { theme: st.theme, width: width, band: band, motif: st.motif !== false, motion: st.motion !== false });
    els.galleryStage.setAttribute("data-device", st.device);
    if (els.galleryTitle) els.galleryTitle.textContent = s.name.zh + " · 组件画廊";
  }

  function closeModal() {
    var m = u.qs("#uip-gallery-modal");
    if (m) m.hidden = true;
  }

  /* ---------- 标签四：并排对比 ---------- */
  function compareStyles() {
    return (A.state.compare || []).slice(0, 4).map(function (id) { return A.data.byId[id]; }).filter(Boolean);
  }

  function renderCompareChips(list) {
    if (!els.compareChips) return;
    els.compareChips.innerHTML = list.length
      ? list.map(function (s) {
          return '<span class="uicmp-chip">' + u.esc(s.name.zh) +
            '<button type="button" data-compare-remove="' + s.id + '" aria-label="移出 ' + u.esc(s.name.zh) + '">×</button></span>';
        }).join("")
      : '<span class="uicmp-empty">还没有勾选条目</span>';
    if (els.compareHint) {
      els.compareHint.textContent = list.length ? list.length + " / 4 条 · 可在图谱页勾选或点右侧按钮补齐" : "";
    }
  }

  function renderCompare() {
    if (!els.compareGrid) return;
    var list = compareStyles();
    renderCompareChips(list);
    if (list.length < 2) {
      els.compareGrid.innerHTML = '<div class="uicmp-placeholder">请至少选择 2 条风格。<br>点「用当前风格补齐」可立即生成一组同类对照，也可以在图谱页的卡片上勾选对比。</div>';
      els.compareStage.style.height = "auto";
      if (els.compareDiff) els.compareDiff.innerHTML = "";
      return;
    }
    var st = uiState();
    var width = DEVICES.desktop.width;
    var gap = 14;
    var stageW = Math.max(320, els.compareStage.clientWidth - 44);
    var colW = Math.max(250, Math.floor((stageW - gap * (list.length - 1)) / list.length));
    var scale = colW / width;

    els.compareGrid.style.gridTemplateColumns = "repeat(" + list.length + ", " + colW + "px)";
    els.compareGrid.style.minWidth = (colW * list.length + gap * (list.length - 1)) + "px";
    els.compareGrid.innerHTML = list.map(function (s) {
      var glabel = st.motif !== false ? A.uiPreview.grammar(s).label : "";
      return '<div class="uicmp-col">' +
        '<div class="uicmp-col-head"><b>' + u.esc(s.name.zh) + '</b><span>' + u.esc(s.name.en) +
          (glabel ? " · " + u.esc(glabel) : "") + '</span>' +
          '<button type="button" data-compare-zoom="' + s.id + '">放大 →</button></div>' +
        '<div class="uicmp-canvas"><div class="uicmp-inner" style="width:' + width + 'px;transform:scale(' + scale + ')">' +
          A.uiPreview.render(s, { layout: st.layout, theme: st.theme, width: width, motif: st.motif !== false, motion: st.motion !== false }) +
        '</div></div>' +
      '</div>';
    }).join("");

    if (global.requestAnimationFrame) {
      global.requestAnimationFrame(function () {
        var h = 0;
        u.qsa(".uicmp-inner", els.compareGrid).forEach(function (el) { h = Math.max(h, el.scrollHeight); });
        var px = Math.round(Math.max(h, 760) * scale) + "px";
        u.qsa(".uicmp-canvas", els.compareGrid).forEach(function (el) { el.style.height = px; });
        els.compareStage.style.height = Math.round(Math.max(h, 760) * scale + 96) + "px";
      });
    }
    renderDiff(list);
  }

  function renderDiff(list) {
    if (!els.compareDiff) return;
    var toks = list.map(function (s) { return A.uiPreview.tokens(s, uiState().theme); });
    var rows = DIFF_ROWS.filter(function (r) {
      if (!onlyDiff) return true;
      var seen = {};
      return toks.some(function (t, i) {
        var v = String(t[r.key]);
        if (i === 0) { seen[v] = true; return false; }
        var diff = !seen[v];
        seen[v] = true;
        return diff;
      });
    });
    var rowCount = DIFF_ROWS.length + (uiState().motif !== false ? 1 : 0);
    var head = '<div class="uicmp-diff-head"><b>视觉语法与令牌差异</b><span>' + (onlyDiff ? "仅显示不同项" : "全部 " + rowCount + " 项") + '</span></div>';
    var grammarRow = uiState().motif !== false
      ? '<tr><th>视觉语法</th>' + list.map(function (s) {
          return '<td><code>' + u.esc(A.uiPreview.grammar(s).label) + '</code></td>';
        }).join("") + '</tr>'
      : "";
    els.compareDiff.innerHTML = head +
      '<div class="spec-scroll"><table class="uicmp-diff-table"><thead><tr><th>令牌</th>' +
      list.map(function (s) { return '<th>' + u.esc(s.name.zh) + '</th>'; }).join("") +
      '</tr></thead><tbody>' + grammarRow +
      rows.map(function (r) {
        return '<tr><th>' + u.esc(r.label) + '</th>' + toks.map(function (t) {
          var v = String(t[r.key]);
          var short = v.length > 34 ? v.slice(0, 32) + "…" : v;
          return '<td>' + (r.color ? '<i style="background:' + v + '"></i>' : '') +
            '<code>' + u.esc(short) + '</code></td>';
        }).join("") + '</tr>';
      }).join("") + '</tbody></table></div>';
  }

  /* ---------- 标签五：AI 交接 ---------- */
  function handoffPack() { return A.aiHandoff.pack(currentStyle(), uiState().theme); }

  function loadChecks(id) {
    try { return JSON.parse(global.localStorage.getItem("art-atlas-checklist-" + id) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveChecks(id, obj) {
    try { global.localStorage.setItem("art-atlas-checklist-" + id, JSON.stringify(obj)); } catch (e) {}
  }

  function updateHandoffCode() {
    var code = u.qs("#aih-code");
    if (!code) return;
    var list = handoffPack();
    var hit = list.filter(function (f) { return f.key === handoffFormat; })[0] || list[0];
    handoffFormat = hit.key;
    code.textContent = hit.text;
    var name = u.qs("#aih-file-name");
    if (name) name.textContent = hit.name;
    u.qsa("[data-aih-format]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-aih-format") === handoffFormat));
    });
  }

  function driftHTML(r) {
    var rows = r.rows.map(function (x) {
      var tone = { ok: "通过", warn: "轻微", bad: "漂移" }[x.tone];
      return '<tr class="aih-row--' + x.tone + '"><td><code>' + u.esc(x.key) + '</code></td>' +
        '<td>' + u.esc(x.label) + '</td>' +
        '<td><code>' + u.esc(x.expected.length > 30 ? x.expected.slice(0, 28) + "…" : x.expected) + '</code></td>' +
        '<td><code>' + u.esc(x.actual.length > 30 ? x.actual.slice(0, 28) + "…" : x.actual) + '</code></td>' +
        '<td>' + u.esc(x.delta) + '</td>' +
        '<td><span class="aih-tone aih-tone--' + x.tone + '">' + tone + '</span></td></tr>';
    }).join("");
    var flags = r.flags.map(function (f) {
      return '<li class="aih-flag aih-flag--' + f.tone + '"><b>' + u.esc(f.label) + '</b><span>' + u.esc(f.detail) + '</span></li>';
    }).join("");
    return '<div class="aih-verdict aih-verdict--' + r.tone + '">' +
        '<b>' + u.esc(r.verdict) + '</b><span>一致性 ' + r.score + '/100 · ' + r.bad + ' 项需修 · ' + r.warn + ' 项注意</span></div>' +
      '<div class="aih-drift-grid">' +
        '<div class="spec-scroll"><table class="spec-table aih-table"><thead><tr>' +
          '<th>变量</th><th>含义</th><th>期望</th><th>实际</th><th>偏差</th><th>判定</th>' +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<ul class="aih-flags">' + flags + '</ul>' +
      '</div>' +
      '<p class="spec-note">色差用 OKLab ΔE 计算（&lt;2 通过 / 2–6 轻微 / &gt;6 漂移），尺寸按 ±1px 容差。' +
        '这是令牌级静态比对，不替代浏览器截图叠图——AI 没有渲染反馈回路，视觉层仍需实跑确认。</p>' +
      '<button class="btn btn-sm" type="button" data-aih-report>下载比对报告</button>';
  }

  function renderHandoff() {
    if (!els.handoff) return;
    var s = currentStyle(), st = uiState();
    var key = s.id + "|" + st.theme;
    if (handoffKey !== key) { handoffKey = key; driftCSS = ""; lastDrift = null; }

    var it = A.aiHandoff.intent(s);
    var risk = A.aiRisk.forStyle(s);
    var states = A.aiHandoff.stateMatrix(s);
    var checks = loadChecks(s.id);
    var done = states.filter(function (x) { return checks[x.key]; }).length;
    var list = handoffPack();

    var evidence = A.aiHandoff.evidence.map(function (e) {
      return '<div class="aih-ev"><b>' + u.esc(e.n) + '</b><span>' + u.esc(e.text) + '</span>' +
        '<i>' + u.esc(e.src) + '</i><em>→ ' + u.esc(e.hit) + '</em></div>';
    }).join("");

    var dist = A.aiRisk.distribution();
    var bandIndex = 0;
    A.aiRisk.bands.forEach(function (b, i) { if (b.level === risk.level) bandIndex = i; });
    var distText = dist.bands.map(function (b) {
      return '<b class="aih-dist-n aih-dist-n--' + b.tone + '">' + b.count + '</b> 条「' + u.esc(b.level) + '」';
    }).join(" · ");

    var dims = risk.dims.map(function (d) {
      return '<div class="aih-dim"><div class="aih-dim-head"><b>' + u.esc(d.label) + '</b>' +
        '<span>' + d.score + ' <i>/ 权重 ' + Math.round(d.weight * 100) + '%</i></span></div>' +
        '<div class="aih-bar"><i style="width:' + d.score + '%"></i></div>' +
        '<p>' + u.esc(d.why) + '</p></div>';
    }).join("");

    var stateCards = states.map(function (x) {
      return '<label class="aih-state' + (checks[x.key] ? " is-done" : "") + '">' +
        '<input type="checkbox" data-aih-state="' + x.key + '"' + (checks[x.key] ? " checked" : "") + '>' +
        '<span class="aih-state-head"><b>' + u.esc(x.label) + '</b><i>' + u.esc(x.key) + '</i></span>' +
        '<span class="aih-state-req">' + u.esc(x.req) + '</span>' +
        '<span class="aih-state-a11y">' + u.esc(x.a11y) + '</span>' +
        '<span class="aih-state-note">' + u.esc(x.note) + '</span>' +
      '</label>';
    }).join("");

    var formatBtns = list.map(function (f) {
      return '<button type="button" data-aih-format="' + f.key + '" aria-pressed="false">' + u.esc(f.label) + '</button>';
    }).join("");

    var bans = it.ban.map(function (b) { return '<li>' + u.esc(b) + '</li>'; }).join("");

    els.handoff.innerHTML =
      '<div class="aih-intro"><h2>AI 交接 <small>把风格编译成模型能引用的约束</small></h2>' +
        '<p class="spec-note">AI 写前端的瓶颈已不在「生成」，而在「定义与验收」。下面五块分别对应：意图与单一事实源、反同质化禁令、状态与异常前置、可直接投喂的规则包、以及补上渲染反馈闭环的回贴比对。' +
        '所有内容由「' + u.esc(it.grammar) + ' / ' + u.esc(it.language) + '」确定性生成，随风格切换而变。</p></div>' +

      '<div class="aih-evidence">' + evidence + '</div>' +

      '<div class="aih-card aih-risk aih-risk--' + risk.tone + '">' +
        '<div class="aih-card-head"><h3>AI 生成友好度</h3><span>判断这一条该不该交给 AI</span></div>' +
        '<div class="aih-risk-main"><div class="aih-score"><b>' + risk.score + '</b><i>/ 100</i></div>' +
          '<div class="aih-risk-text"><b>' + u.esc(risk.level) + ' · ' + u.esc(risk.verdict) + '</b>' +
          '<p>' + u.esc(risk.decision) + '</p>' +
          '<p class="aih-rework">经验返工 ' + u.esc(risk.rework) + '　·　' + u.esc(risk.grammar) + ' / ' + u.esc(risk.motion) + '</p></div></div>' +
        '<p class="aih-dist">全站 ' + dist.total + ' 条分布：' + distText +
          '。本条在第 ' + (bandIndex + 1) + ' 档，最弱维度「' + u.esc(risk.weakest.length ? risk.weakest[0].label : "—") + '」。</p>' +
        '<div class="aih-dims">' + dims + '</div>' +
        '<div class="aih-advice"><b>建议做法</b><ol>' + risk.advice.map(function (a) { return '<li>' + u.esc(a) + '</li>'; }).join("") + '</ol>' +
          '<p>' + u.esc(risk.disclaimer) + '</p></div>' +
      '</div>' +

      '<div class="aih-two">' +
        '<div class="aih-card"><div class="aih-card-head"><h3>Design intent</h3><span>形容词会触发中位数审美</span></div>' +
          '<div class="aih-intent-row"><i>Feels like</i><b>' + u.esc(it.feels.join(" · ")) + '</b></div>' +
          '<div class="aih-intent-row"><i>Never feels like</i><b>' + u.esc(it.never.join(" · ")) + '</b></div>' +
          '<div class="aih-intent-block"><i>一个只有这条风格会做的细节</i><p>' + u.esc(it.signature) + '</p></div>' +
          '<div class="aih-intent-block"><i>页面仪式</i><p>' + u.esc(it.ritual) + '</p></div>' +
          '<p class="aih-source">' + u.esc(it.sourceNote) + '</p>' +
        '</div>' +
        '<div class="aih-card"><div class="aih-card-head"><h3>反同质化禁令</h3><span>' + it.ban.length + ' 条 · 前 3 条为本族特有</span></div>' +
          '<ol class="aih-bans">' + bans + '</ol>' +
        '</div>' +
      '</div>' +

      '<div class="aih-card"><div class="aih-card-head"><h3>状态矩阵</h3>' +
        '<span>AI 默认只给第 1 类 · <b id="aih-progress">' + done + ' / ' + states.length + '</b> 已确认</span></div>' +
        '<p class="spec-note">勾选状态保存在本机浏览器，按条目独立记录。导出的验收清单会逐条列出这些项。</p>' +
        '<div class="aih-states">' + stateCards + '</div>' +
      '</div>' +

      '<div class="aih-card"><div class="aih-card-head"><h3>规则包</h3><span>7 个文件 · 由同一份规格生成</span></div>' +
        '<p class="spec-note">先放 tokens.css，再放规则文件，最后让模型开始写页面。' +
          '「下载完整包」会依次保存全部文件；Cursor 规则的文件名已包含 .cursor/rules/ 路径。</p>' +
        '<div class="spec-export-bar aih-export-bar">' +
          '<div class="uitoolbar-group" role="group" aria-label="规则包格式">' + formatBtns + '</div>' +
          '<button class="btn btn-sm" type="button" data-aih-copy>复制当前文件</button>' +
          '<button class="btn btn-sm" type="button" data-aih-download-one>下载当前文件</button>' +
          '<button class="btn btn-sm" type="button" data-aih-download-all>下载完整包</button>' +
        '</div>' +
        '<div class="aih-file"><span>目标文件</span><code id="aih-file-name"></code>' +
          '<span class="aih-file-hint">同一基线还可在「规格与导出」拿到 SCSS / Tailwind / W3C Tokens</span></div>' +
        '<pre class="uicss uicss--tall" id="aih-code"></pre>' +
      '</div>' +

      '<div class="aih-card"><div class="aih-card-head"><h3>CSS 回贴比对</h3><span>补上缺失的渲染反馈闭环</span></div>' +
        '<p class="spec-note">把 AI 生成的 CSS 贴进来，检查期望令牌与实际取值的色差 / 数值偏差、硬编码色值、' +
          '<code>!important</code>、跨断点令牌漂移与焦点 / 减少动效声明。' +
          '「填入正确基线」与「填入漂移示例」可立即看到两种结果。</p>' +
        '<textarea id="aih-css-input" class="aih-textarea" spellcheck="false" aria-label="粘贴 AI 生成的 CSS" ' +
          'placeholder="把 AI 生成的 CSS 粘贴到这里，例如 :root { --bg: #fff; ... }">' + u.esc(driftCSS) + '</textarea>' +
        '<div class="spec-export-bar aih-export-bar">' +
          '<button class="btn btn-sm" type="button" data-aih-baseline>填入正确基线</button>' +
          '<button class="btn btn-sm" type="button" data-aih-sample>填入漂移示例</button>' +
          '<button class="btn btn-sm" type="button" data-aih-check>运行检查</button>' +
        '</div>' +
        '<div id="aih-drift-result">' + (lastDrift ? driftHTML(lastDrift) :
          '<p class="aih-empty">还没有比对结果。粘贴 CSS 后点「运行检查」，或直接点「填入漂移示例」看检查器能抓到什么。</p>') + '</div>' +
      '</div>';

    updateHandoffCode();
  }

  function runDrift() {
    var input = u.qs("#aih-css-input");
    var out = u.qs("#aih-drift-result");
    if (!input || !out) return;
    driftCSS = input.value;
    if (!driftCSS.trim()) { out.innerHTML = '<p class="aih-empty">请先粘贴 CSS。</p>'; lastDrift = null; return; }
    lastDrift = A.aiHandoff.driftCheck(currentStyle(), uiState().theme, driftCSS);
    out.innerHTML = driftHTML(lastDrift);
  }

  /* ---------- 工具 ---------- */
  function setState(patch, silent) {
    var st = uiState();
    Object.keys(patch).forEach(function (k) { st[k] = patch[k]; });
    if (!silent) A.router.write(true);
    renderCurrent();
  }

  function copy(text, label) {
    var done = function () { u.toast(label + "已复制"); };
    var fail = function () { u.toast("复制失败，请手动选择"); };
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fail);
      return;
    }
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (e) { fail(); }
  }

  function download(filename, text, type) {
    try {
      var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      return true;
    } catch (e) { return false; }
  }

  function baseName() {
    return "art-atlas-" + currentStyle().id + "-" + uiState().theme;
  }

  /* ---------- 分发 ---------- */
  function renderCurrent() {
    renderTabs();
    renderToolbar();
    renderList();
    renderGrammar();
    var cur = tab();
    if (cur === "preview") renderStage();
    else if (cur === "spec") renderSpec();
    else if (cur === "gallery") renderGallery();
    else if (cur === "handoff") renderHandoff();
    else renderCompare();
  }

  function resizeCurrent() {
    var st = uiState(), cur = tab();
    if (cur === "preview") fitScaled(els.inner, els.stage, DEVICES[st.device].width);
    else if (cur === "gallery") renderGallery();
    else if (cur === "compare") renderCompare();
  }

  /* ---------- 交互 ---------- */
  function bind() {
    if (els.list) {
      els.list.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-pick]");
        if (!btn) return;
        setState({ styleId: btn.getAttribute("data-pick") });
        if (els.stage) els.stage.scrollTop = 0;
      });
    }

    if (els.search) {
      els.search.addEventListener("input", u.debounce(function () {
        listQuery = els.search.value;
        renderList();
      }, 140));
    }

    if (els.cats) {
      els.cats.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-cat]");
        if (!chip) return;
        var id = chip.getAttribute("data-cat");
        listCategory = listCategory === id ? "" : id;
        u.qsa("[data-cat]", els.cats).forEach(function (c) {
          c.classList.toggle("is-on", c.getAttribute("data-cat") === listCategory);
        });
        renderList();
      });
    }

    if (els.handoff) {
      els.handoff.addEventListener("change", function (e) {
        var cb = e.target.closest("[data-aih-state]");
        if (!cb) return;
        var id = currentStyle().id;
        var checks = loadChecks(id);
        checks[cb.getAttribute("data-aih-state")] = !!cb.checked;
        saveChecks(id, checks);
        cb.closest(".aih-state").classList.toggle("is-done", !!cb.checked);
        var total = A.aiHandoff.stateMatrix(currentStyle()).length;
        var done = Object.keys(checks).filter(function (k) { return checks[k]; }).length;
        var bar = u.qs("#aih-progress");
        if (bar) bar.textContent = done + " / " + total;
      });
      els.handoff.addEventListener("input", function (e) {
        if (e.target.id === "aih-css-input") driftCSS = e.target.value;
      });
    }

    if (els.onlyDiff) {
      els.onlyDiff.addEventListener("change", function () {
        onlyDiff = !!els.onlyDiff.checked;
        renderDiff(compareStyles());
      });
    }

    var view = u.qs("#view-ui");
    if (view) {
      view.addEventListener("click", function (e) {
        var t;
        if ((t = e.target.closest("[data-ui-tab]"))) { setState({ tab: t.getAttribute("data-ui-tab") }); return; }
        if ((t = e.target.closest("[data-ui-layout]"))) { setState({ layout: t.getAttribute("data-ui-layout") }); return; }
        if ((t = e.target.closest("[data-ui-device]"))) { setState({ device: t.getAttribute("data-ui-device") }); return; }
        if ((t = e.target.closest("[data-ui-theme]"))) { setState({ theme: t.getAttribute("data-ui-theme") }); return; }
        if (e.target.closest("[data-ui-motif]")) { setState({ motif: uiState().motif === false }); return; }
        if (e.target.closest("[data-ui-motion]")) { setState({ motion: uiState().motion === false }); return; }
        if (e.target.closest("[data-ui-replay]")) {
          setState({ tab: "preview", motion: true });
          u.toast("已重放「" + currentStyle().name.zh + "」的设计语言动效");
          return;
        }

        if (e.target.closest("[data-random]")) {
          var pool = A.data.all;
          setState({ styleId: pool[Math.floor(Math.random() * pool.length)].id });
          return;
        }
        if (e.target.closest("[data-copy-css]")) {
          copy(A.uiPreview.cssVars(currentStyle(), uiState().theme), "CSS 变量"); return;
        }
        if (e.target.closest("[data-copy-json]")) {
          copy(A.uiPreview.jsonTokens(currentStyle(), uiState().theme), "令牌 JSON"); return;
        }
        if (e.target.closest("[data-open-detail]")) {
          A.router.go("#/atlas/s/" + encodeURIComponent(currentStyle().id)); return;
        }

        if ((t = e.target.closest("[data-export]"))) {
          exportKey = t.getAttribute("data-export");
          updateExportCode(); return;
        }
        if (e.target.closest("[data-download-one]")) {
          var f = formats().filter(function (x) { return x.key === exportKey; })[0];
          if (f && download(baseName() + "." + f.ext, f.text, f.type)) u.toast(f.label + " 已下载");
          else u.toast("下载失败，请直接复制代码");
          return;
        }
        if (e.target.closest("[data-download-all]")) {
          var all = formats();
          all.forEach(function (f, i) {
            setTimeout(function () { download(baseName() + "." + f.ext, f.text, f.type); }, i * 180);
          });
          u.toast("正在保存 4 个主题文件"); return;
        }

        if (e.target.closest("[data-uip-open]")) {
          var m = u.qs("#uip-gallery-modal");
          if (m) m.hidden = false;
          return;
        }
        if (e.target.closest("[data-uip-close]")) { closeModal(); return; }

        if ((t = e.target.closest("[data-aih-format]"))) {
          handoffFormat = t.getAttribute("data-aih-format");
          updateHandoffCode(); return;
        }
        if (e.target.closest("[data-aih-copy]")) {
          var hf = handoffPack().filter(function (x) { return x.key === handoffFormat; })[0];
          if (hf) copy(hf.text, hf.label); return;
        }
        if (e.target.closest("[data-aih-download-one]")) {
          var hf1 = handoffPack().filter(function (x) { return x.key === handoffFormat; })[0];
          if (hf1 && download(hf1.name.replace(/\//g, "__"), hf1.text, hf1.type)) u.toast(hf1.label + " 已下载");
          return;
        }
        if (e.target.closest("[data-aih-download-all]")) {
          var hp = handoffPack();
          hp.forEach(function (f, i) {
            setTimeout(function () { download(f.name.replace(/\//g, "__"), f.text, f.type); }, i * 180);
          });
          u.toast("正在保存 " + hp.length + " 个交接文件"); return;
        }
        if (e.target.closest("[data-aih-baseline]")) {
          var bi = u.qs("#aih-css-input");
          if (bi) { bi.value = A.aiHandoff.baselineCSS(currentStyle(), uiState().theme); runDrift(); }
          return;
        }
        if (e.target.closest("[data-aih-sample]")) {
          var si = u.qs("#aih-css-input");
          if (si) { si.value = A.aiHandoff.sampleCSS(currentStyle(), uiState().theme); runDrift(); }
          return;
        }
        if (e.target.closest("[data-aih-check]")) { runDrift(); return; }
        if (e.target.closest("[data-aih-report]")) {
          if (!lastDrift) { u.toast("请先运行检查"); return; }
          var rp = A.aiHandoff.driftReport(currentStyle(), uiState().theme, lastDrift);
          if (download(baseName() + "-drift-report.md", rp, "text/markdown;charset=utf-8")) u.toast("比对报告已下载");
          return;
        }

        if (e.target.closest("[data-compare-fill]")) {
          var cur = currentStyle();
          var ids = (A.state.compare || []).slice();
          if (ids.indexOf(cur.id) < 0) ids.unshift(cur.id);
          var pool2 = A.data.all.filter(function (x) { return x.category === cur.category && x.id !== cur.id; });
          pool2 = pool2.concat(A.data.all.filter(function (x) { return x.category !== cur.category && x.id !== cur.id; }));
          for (var i = 0; i < pool2.length && ids.length < 3; i++) {
            if (ids.indexOf(pool2[i].id) < 0) ids.push(pool2[i].id);
          }
          A.state.compare = A.store.setCompare(ids.slice(0, 4));
          if (A.views.compare && A.views.compare.renderTray) A.views.compare.renderTray();
          renderCompare();
          u.toast("已补齐 " + A.state.compare.length + " 条");
          return;
        }
        if ((t = e.target.closest("[data-compare-remove]"))) {
          var id = t.getAttribute("data-compare-remove");
          A.state.compare = A.store.setCompare((A.state.compare || []).filter(function (x) { return x !== id; }));
          if (A.views.compare && A.views.compare.renderTray) A.views.compare.renderTray();
          renderCompare(); return;
        }
        if ((t = e.target.closest("[data-compare-zoom]"))) {
          setState({ styleId: t.getAttribute("data-compare-zoom"), tab: "preview" }); return;
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var m = u.qs("#uip-gallery-modal");
      if (m && !m.hidden) { m.hidden = true; }
    });

    global.addEventListener("resize", u.debounce(resizeCurrent, 160));
  }

  function init() {
    els.stage = u.qs("#ui-stage");
    els.inner = u.qs("#ui-stage-inner");
    els.list = u.qs("#ui-picker-list");
    els.listCount = u.qs("#ui-picker-count");
    els.search = u.qs("#ui-search");
    els.cats = u.qs("#ui-cats");
    els.tokens = u.qs("#ui-tokens");
    els.css = u.qs("#ui-css");
    els.grammar = u.qs("#ui-grammar");
    els.toolbar = u.qs("#ui-toolbar");
    els.stageTitle = u.qs("#ui-stage-title");
    els.stageSub = u.qs("#ui-stage-sub");
    els.jump = u.qs("#ui-current-name");
    els.spec = u.qs("#ui-spec-body");
    els.galleryStage = u.qs("#ui-gallery-stage");
    els.galleryInner = u.qs("#ui-gallery-inner");
    els.galleryTitle = u.qs("#ui-gallery-title");
    els.compareStage = u.qs("#ui-compare-stage");
    els.compareGrid = u.qs("#ui-compare-grid");
    els.compareDiff = u.qs("#ui-compare-diff");
    els.compareChips = u.qs("#ui-compare-chips");
    els.compareHint = u.qs("#ui-compare-hint");
    els.onlyDiff = u.qs("#ui-only-diff");
    els.handoff = u.qs("#ui-handoff-body");
    if (!els.stage) return;

    if (els.cats) {
      els.cats.innerHTML = T.categories.map(function (c) {
        return '<button type="button" class="uicat" data-cat="' + c.id + '">' + c.index + " " + c.label + '</button>';
      }).join("");
    }
    bind();
  }

  function render() {
    if (!els.stage) return;
    if (!uiState().styleId) uiState().styleId = currentStyle().id;
    renderCurrent();
  }

  A.views = A.views || {};
  A.views.ui = { init: init, render: render, rerender: renderCurrent };
})(window);
