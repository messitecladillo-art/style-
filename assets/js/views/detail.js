/* 详情抽屉 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;
  var root, drawer, backdrop, lastFocus, scrollY = 0, currentId = null;

  function buildShell() {
    if (drawer) return;
    root = u.qs("#drawer-root");
    root.innerHTML =
      '<div class="drawer-backdrop" id="drawer-backdrop"></div>' +
      '<aside class="drawer" id="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabindex="-1">' +
        '<div class="drawer-bar">' +
          '<span class="idx" id="drawer-index"></span>' +
          '<span class="spacer"></span>' +
          '<button class="icon-btn" type="button" id="drawer-close" aria-label="关闭详情">' + u.icon("close") + '</button>' +
        '</div>' +
        '<div id="drawer-content"></div>' +
      '</aside>';
    drawer = u.qs("#detail-drawer");
    backdrop = u.qs("#drawer-backdrop");
    backdrop.addEventListener("click", close);
    u.qs("#drawer-close").addEventListener("click", close);
    drawer.addEventListener("keydown", onKeydown);
    drawer.addEventListener("click", onClick);
    drawer.addEventListener("input", onInput);

    /* 兜底：焦点不在抽屉里时 Esc 也能关闭。
       正常情况下焦点会被锁在抽屉内，但屏幕阅读器、焦点元素被隐藏（打印、切换视图）时
       keydown 不会冒泡到 drawer，这时由这里接手。
       原生 <dialog> 打开时不抢 Esc —— 它自己会处理。 */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!drawer || !drawer.classList.contains("is-open")) return;
      if (drawer.contains(document.activeElement)) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      close();
    });
  }

  function relationLabel(type) {
    var t = T.index.relation[type];
    return t ? t.label : type;
  }

  function licenseText(style) {
    var p = style.preview || {};
    if (p.kind === "image") {
      return [p.credit, p.license].filter(Boolean).join(" · ") || "图片来源待补";
    }
    return "程序生成样张 · 非历史原作。用于无可授权历史图像的近现代、当代与数字风格，不作为史料依据。";
  }

  function contentHTML(style, index, total) {
    var p = style.preview || {};
    var saved = A.store.isSaved(style.id);
    var inCompare = A.state.compare.indexOf(style.id) !== -1;
    var credit = p.kind === "image"
      ? '<div class="credit">' + u.esc(p.alt || style.name.zh) + ' · ' + u.esc(p.credit || "") + '</div>'
      : "";

    var relations = style.relations
      .map(function (r) {
        var target = A.data.byId[r.target];
        if (!target) return "";
        return '<div class="relation-item">' +
          '<span class="type">' + u.esc(relationLabel(r.type)) + '</span>' +
          '<a class="target" href="#/atlas/s/' + encodeURIComponent(target.id) + '" data-goto="' + target.id + '">' + u.esc(target.name.zh) + '</a>' +
          '<span class="arrow">→</span>' +
        '</div>';
      })
      .join("");

    var works = style.works.length
      ? style.works.map(function (w) {
          return '<div class="work-item"><span>' + u.esc(w.title) + '</span><span class="year">' + u.esc(w.year || "") + '</span></div>';
        }).join("")
      : '<div class="work-item muted">待补</div>';

    var artists = style.artists.length
      ? '<ul class="artist-list">' + style.artists.map(function (a) { return '<li>' + u.esc(a) + '</li>'; }).join("") + '</ul>'
      : '<p class="muted" style="font-size:12px">待补</p>';

    var sources = style.sources.length
      ? style.sources.map(function (s) {
          return '<a href="' + u.esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + u.esc(s.label) + '</a>';
        }).join("")
      : '<span class="muted">待补</span>';

    var note = A.store.getNote(style.id);
    var risk = A.aiRisk && A.aiRisk.forStyle ? A.aiRisk.forStyle(style) : null;
    var riskBox = risk
      ? '<a class="drawer-risk drawer-risk--' + risk.tone + '" href="#/ui?s=' + encodeURIComponent(style.id) + '&tab=handoff">' +
          '<span class="drawer-risk-kicker">AI 生成友好度</span>' +
          '<b>' + risk.score + '</b><i>/ 100</i>' +
          '<span class="drawer-risk-text">' + u.esc(risk.verdict) + ' · 经验返工 ' + u.esc(risk.rework) + '</span>' +
          '<span class="drawer-risk-link">查看规则包与验收清单 →</span>' +
        '</a>'
      : '';

    return '<div class="drawer-hero">' + A.specimen.render(style, { eager: true }) + credit + '</div>' +
      '<div class="drawer-body">' +
        '<div class="drawer-cat"><span class="dot" style="background:' + A.catVar(style.category) + '"></span>' +
          style.categoryIndex + ' / ' + u.esc(style.categoryLabel) +
          '<span style="margin-left:auto;color:var(--ink-3)">' + (index + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '<h2 class="drawer-title" id="drawer-title">' + u.esc(style.name.zh) + '</h2>' +
        '<div class="drawer-en">' + u.esc(style.name.en) + '</div>' +
        (style.name.aliases && style.name.aliases.length ? '<div class="drawer-alias">又称：' + u.esc(style.name.aliases.join("、")) + '</div>' : "") +
        '<p class="drawer-summary">' + u.esc(style.summary) + '</p>' +

        '<dl class="meta-grid">' +
          '<div class="meta-item"><dt>时期</dt><dd>' + u.esc(style.periodText) + (style.period.label ? ' · ' + u.esc(style.period.label) : '') + '</dd></div>' +
          '<div class="meta-item"><dt>地区</dt><dd>' + u.esc(style.origin || style.regionLabels.join("、")) + '</dd></div>' +
          '<div class="meta-item"><dt>媒介</dt><dd>' + u.esc(style.mediaLabels.join("、")) + '</dd></div>' +
          '<div class="meta-item"><dt>题材</dt><dd>' + u.esc(style.themeLabels.join("、")) + '</dd></div>' +
        '</dl>' +
        riskBox +

        '<section class="drawer-section">' +
          '<h3>说明</h3>' +
          '<p class="drawer-desc">' + u.esc(style.description) + '</p>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<h3>视觉特征</h3>' +
          '<ol class="trait-list">' + style.traits.map(function (t) { return '<li>' + u.esc(t) + '</li>'; }).join("") + '</ol>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<h3>典型色板</h3>' +
          '<div class="palette">' + style.palette.map(function (c) {
            return '<div class="palette-swatch"><i style="background:' + u.esc(c) + '"></i><span>' + u.esc(c) + '</span></div>';
          }).join("") + '</div>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<div class="drawer-head-row"><h3>界面预览</h3>' +
            '<a class="drawer-inline-link" href="#/ui?s=' + encodeURIComponent(style.id) + '">完整演示 →</a>' +
          '</div>' +
          '<div class="drawer-ui" id="drawer-ui"></div>' +
          '<p class="drawer-ui-note">按该风格的色板、年代与视觉特征推导出的设计令牌，用同一套组件骨架渲染。</p>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<h3>代表作品</h3>' +
          '<div class="work-list">' + works + '</div>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<h3>代表艺术家</h3>' +
          artists +
        '</section>' +

        (relations ? '<section class="drawer-section"><h3>谱系关系</h3><div class="relation-list">' + relations + '</div></section>' : "") +

        '<section class="drawer-section">' +
          '<h3>我的笔记</h3>' +
          '<div class="note-box">' +
            '<textarea id="note-input" placeholder="记下你的观察、比较或待查资料…" aria-label="给这个风格写笔记">' + u.esc(note) + '</textarea>' +
            '<div class="note-meta"><span>自动保存在本机</span><span id="note-status">' + (note ? "已保存" : "") + '</span></div>' +
          '</div>' +
          '<div class="drawer-actions">' +
            '<button class="btn btn-sm ' + (saved ? "btn-accent" : "") + '" type="button" id="drawer-save" aria-pressed="' + saved + '">' + (saved ? "已收藏" : "收藏") + '</button>' +
            '<button class="btn btn-sm" type="button" id="drawer-compare">' + (inCompare ? "移出对比" : "加入对比") + '</button>' +
            '<button class="btn btn-sm" type="button" data-share="条目链接" title="复制这条风格的链接">复制链接</button>' +
            '<a class="btn btn-sm" href="#/adapt?s=' + encodeURIComponent(style.id) + '" data-adapt-link="' + u.esc(style.id) + '" title="到风格适配：用这条风格改造我的网站">一键改造我的网站</a>' +
            '<a class="btn btn-sm" href="' + u.esc((style.sources[0] || {}).url || "#") + '" target="_blank" rel="noopener noreferrer">查看来源</a>' +
          '</div>' +
        '</section>' +

        '<section class="drawer-section">' +
          '<h3>延伸阅读</h3>' +
          '<div class="source-list">' + sources + '</div>' +
        '</section>' +

        (function () {
          /* 这个风格在真实网站里的案例 —— 按需取 A.cases，避免脚本顺序依赖 */
          if (!A.cases || !A.cases.casesForStyle) return "";
          var list = A.cases.casesForStyle(style.id);
          if (!list.length) return "";
          return '<section class="drawer-section drawer-cases">' +
            '<h3>真实案例</h3>' +
            '<div class="drawer-case-list">' +
            list.map(function (c) {
              return '<a class="drawer-case" href="#/cases?case=' + encodeURIComponent(c.id) + '" data-case-link="' + u.esc(c.id) + '">' +
                '<span class="drawer-case-sw">' + (c.palette || []).slice(0, 5).map(function (hex) {
                  return '<i style="background:' + u.esc(hex) + '"></i>';
                }).join("") + '</span>' +
                '<span class="drawer-case-text"><b>' + u.esc(c.name) + '</b><em>' + u.esc(c.tagline) + '</em></span>' +
              '</a>';
            }).join("") +
            '</div></section>';
        })() +

        '<div class="drawer-license">' + u.esc(licenseText(style)) +
          (p.sourceUrl ? '<br><a href="' + u.esc(p.sourceUrl) + '" target="_blank" rel="noopener noreferrer">原始文件页</a>' : "") +
        '</div>' +
      '</div>';
  }

  function render(id) {
    var style = A.data.byId[id];
    if (!style) return;
    currentId = id;
    var list = A.data.sort(A.data.visible(A.state), A.state.sort, A.state._seed);
    var index = list.findIndex(function (s) { return s.id === id; });
    if (index === -1) { list = [style]; index = 0; }
    var content = u.qs("#drawer-content");
    content.innerHTML = contentHTML(style, index, list.length);
    var idx = u.qs("#drawer-index");
    if (idx) idx.textContent = "NO. " + u.pad(A.data.all.indexOf(style) + 1, 3) + " / " + style.categoryLabel;
    drawer.scrollTop = 0;
    mountUIPreview(style);
  }

  function mountUIPreview(style) {
    var host = u.qs("#drawer-ui");
    if (!host || !A.uiPreview) return;
    var base = 1180;
    host.innerHTML = '<div class="drawer-ui-inner" id="drawer-ui-inner">' +
      A.uiPreview.render(style, { layout: "landing", theme: "auto", width: base, motion: false }) + '</div>';
    var inner = u.qs("#drawer-ui-inner");
    if (!inner) return;
    var fit = function () {
      var avail = host.clientWidth;
      if (!avail) return;
      var scale = avail / base;
      inner.style.width = base + "px";
      inner.style.transform = "scale(" + scale + ")";
      host.style.height = Math.round(inner.scrollHeight * scale) + "px";
    };
    fit();
    if (global.requestAnimationFrame) global.requestAnimationFrame(fit);
  }

  function open(id) {
    buildShell();
    var style = A.data.byId[id];
    if (!style) return;
    if (currentId === id && drawer.classList.contains("is-open")) return;
    lastFocus = document.activeElement;
    render(id);
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    scrollY = global.scrollY || global.pageYOffset || 0;
    document.body.style.position = "fixed";
    document.body.style.top = "-" + scrollY + "px";
    document.body.style.width = "100%";
    document.body.classList.add("is-locked");
    setTimeout(function () {
      var closeBtn = u.qs("#drawer-close");
      if (closeBtn) closeBtn.focus();
    }, 60);
  }

  function close(fromApp) {
    var fromHost = fromApp === true;
    if (!drawer || !drawer.classList.contains("is-open")) {
      if (!fromHost && A.app) A.app.closeStyle();
      return;
    }
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    document.body.classList.remove("is-locked");
    global.scrollTo(0, scrollY);
    currentId = null;
    if (A.views.atlas && A.views.atlas.closeFilters) A.views.atlas.closeFilters();
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
    if (!fromHost && A.app) A.app.closeStyle();
  }

  function onKeydown(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      var list = A.data.sort(A.data.visible(A.state), A.state.sort, A.state._seed);
      var i = list.findIndex(function (s) { return s.id === currentId; });
      if (i === -1) return;
      var next = e.key === "ArrowRight" ? i + 1 : i - 1;
      if (next < 0 || next >= list.length) return;
      e.preventDefault();
      A.app.openStyle(list[next].id);
      return;
    }
    if (e.key === "Tab") {
      var focusables = u.qsa("a[href], button:not([disabled]), textarea, input, select", drawer)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    }
  }

  function onClick(e) {
    var goto = e.target.closest("[data-goto]");
    if (goto) {
      e.preventDefault();
      A.app.openStyle(goto.getAttribute("data-goto"));
      return;
    }
    if (e.target.closest("#drawer-save")) {
      A.app.toggleSaved(currentId);
      refreshActions();
      return;
    }
    if (e.target.closest("#drawer-compare")) {
      A.app.toggleCompare(currentId);
      refreshActions();
    }
  }

  function onInput(e) {
    if (e.target && e.target.id === "note-input") {
      var value = e.target.value;
      var status = u.qs("#note-status");
      if (status) status.textContent = "保存中…";
      clearTimeout(onInput._t);
      onInput._t = setTimeout(function () {
        A.store.setNote(currentId, value);
        if (status) status.textContent = "已保存";
        A.app.renderSavedCount();
      }, 300);
    }
  }

  function refreshActions() {
    if (!currentId) return;
    var style = A.data.byId[currentId];
    if (!style) return;
    var saved = A.store.isSaved(currentId);
    var inCompare = A.state.compare.indexOf(currentId) !== -1;
    var saveBtn = u.qs("#drawer-save");
    var cmpBtn = u.qs("#drawer-compare");
    if (saveBtn) {
      saveBtn.textContent = saved ? "已收藏" : "收藏";
      saveBtn.classList.toggle("btn-accent", saved);
      saveBtn.setAttribute("aria-pressed", String(saved));
    }
    if (cmpBtn) cmpBtn.textContent = inCompare ? "移出对比" : "加入对比";
    var cardFav = u.qs('[data-fav="' + currentId + '"]');
    if (cardFav) {
      cardFav.classList.toggle("is-saved", saved);
      cardFav.setAttribute("aria-pressed", String(saved));
    }
    var cardCmp = u.qs('[data-compare="' + currentId + '"]');
    if (cardCmp) {
      cardCmp.classList.toggle("is-added", inCompare);
      cardCmp.textContent = inCompare ? "已加入对比" : "+ 对比";
    }
  }

  A.views = A.views || {};
  A.views.detail = {
    open: open,
    close: close,
    render: render,
    refreshActions: refreshActions,
    isOpen: function () { return drawer && drawer.classList.contains("is-open"); },
    current: function () { return currentId; }
  };
})(window);
