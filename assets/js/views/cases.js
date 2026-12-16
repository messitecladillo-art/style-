/* 案例视图：国内外网站前端设计拆解
   卡片看目录，点开 dialog 看五个维度的完整分析，关联风格可跳回图谱。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});
  var u = A.util;

  var CASES = global.ART_ATLAS_CASES || [];

  var state = { region: "all", category: "all" };

  /* ---------- 数据索引 ---------- */

  function byId(id) {
    for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i];
    return null;
  }

  function styleName(id) {
    var s = A.data && A.data.byId ? A.data.byId[id] : null;
    return s ? s.name.zh : id;
  }

  /* 反向索引：某条风格在哪些案例里被用到（给图谱详情抽屉用） */
  function casesForStyle(styleId) {
    return CASES.filter(function (c) { return (c.styleRefs || []).indexOf(styleId) >= 0; });
  }

  /* ---------- 渲染 ---------- */

  function filtered() {
    return CASES.filter(function (c) {
      if (state.region !== "all" && c.region !== state.region) return false;
      if (state.category !== "all" && c.category !== state.category) return false;
      return true;
    });
  }

  function swatches(c) {
    return '<span class="case-sw" aria-hidden="true">' +
      (c.palette || []).map(function (hex) {
        return '<i style="background:' + u.esc(hex) + '"></i>';
      }).join("") + '</span>';
  }

  function card(c) {
    var refs = (c.styleRefs || []).map(function (id) {
      return '<span class="case-ref">' + u.esc(styleName(id)) + '</span>';
    }).join("");
    return '<article class="case-card" data-case="' + u.esc(c.id) + '" tabindex="0" role="button" aria-label="' +
        u.esc(c.name + "，查看前端设计分析") + '">' +
      '<div class="case-card-top">' + swatches(c) +
        '<span class="case-region case-region--' + u.esc(c.region) + '">' + u.esc(c.regionLabel) + '</span>' +
      '</div>' +
      '<h3 class="case-name">' + u.esc(c.name) + '</h3>' +
      '<p class="case-tagline">' + u.esc(c.tagline) + '</p>' +
      '<div class="case-meta"><span class="case-cat">' + u.esc(c.categoryLabel) + '</span>' +
        (refs ? '<span class="case-refs">' + refs + '</span>' : '') + '</div>' +
    '</article>';
  }

  function renderFilters() {
    var box = u.qs("#cases-filters");
    if (!box) return;
    var regions = [{ k: "all", l: "全部" }, { k: "cn", l: "国内" }, { k: "global", l: "国外" }];
    var cats = [{ k: "all", l: "全部分类" }];
    CASES.forEach(function (c) {
      if (!cats.some(function (x) { return x.k === c.category; })) cats.push({ k: c.category, l: c.categoryLabel });
    });
    var group = function (attr, items, current) {
      return '<div class="cases-seg" role="group" aria-label="' + (attr === "region" ? "地区" : "分类") + '">' +
        items.map(function (it) {
          return '<button type="button" class="cases-seg-btn' + (it.k === current ? " is-active" : "") +
            '" data-filter-' + attr + '="' + u.esc(it.k) + '" aria-pressed="' + (it.k === current) + '">' +
            u.esc(it.l) + '</button>';
        }).join("") + '</div>';
    };
    box.innerHTML = group("region", regions, state.region) + group("category", cats, state.category);
  }

  function renderGrid() {
    var box = u.qs("#cases-grid");
    if (!box) return;
    var list = filtered();
    if (!list.length) {
      box.innerHTML = '<p class="cases-empty">这个筛选下暂时没有案例。换一个地区或分类试试。</p>';
      return;
    }
    box.innerHTML = list.map(card).join("");
  }

  /* ---------- 详情 dialog ---------- */

  function renderDialog(c) {
    var title = u.qs("#case-title");
    var body = u.qs("#case-body");
    if (!title || !body) return;
    title.textContent = c.name + (c.company && c.company !== c.name ? " · " + c.company : "");

    var d = c.design || {};
    var rows = [
      ["色彩", d.color],
      ["排版", d.type],
      ["布局", d.layout],
      ["动效", d.motion],
      ["标志性细节", d.signature]
    ];
    var refs = (c.styleRefs || []).map(function (id) {
      var s = A.data && A.data.byId ? A.data.byId[id] : null;
      if (!s) return '';
      return '<a class="case-style-link" href="#/atlas/s/' + u.esc(id) + '">' + u.esc(s.name.zh) +
        '<span>' + u.esc(s.categoryLabel) + '</span></a>';
    }).join("");

    body.innerHTML =
      '<p class="case-dialog-tagline">' + u.esc(c.tagline) + '</p>' +
      '<div class="case-dialog-meta">' +
        swatches(c) +
        '<span class="case-region case-region--' + u.esc(c.region) + '">' + u.esc(c.regionLabel) + '</span>' +
        '<span class="case-cat">' + u.esc(c.categoryLabel) + '</span>' +
        '<span class="case-url">' + u.esc(c.url) + '</span>' +
      '</div>' +
      '<dl class="case-dims">' +
        rows.filter(function (r) { return r[1]; }).map(function (r) {
          return '<div class="case-dim"><dt>' + u.esc(r[0]) + '</dt><dd>' + u.esc(r[1]) + '</dd></div>';
        }).join("") +
      '</dl>' +
      '<div class="case-lessons"><h3>可借鉴的三件事</h3><ul>' +
        (c.lessons || []).map(function (x) { return '<li>' + u.esc(x) + '</li>'; }).join("") +
      '</ul></div>' +
      (refs ? '<div class="case-dialog-refs"><h3>关联的风格条目</h3><div class="case-style-links">' + refs + '</div></div>' : '') +
      '<p class="case-note">' + u.esc(c.note || "") + '</p>';
  }

  function openCase(id) {
    var c = byId(id);
    if (!c) return;
    var dlg = u.qs("#case-dialog");
    if (!dlg) return;
    renderDialog(c);
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    }
  }

  /* ---------- 事件 ---------- */

  function init() {
    var root = u.qs("#view-cases");
    if (!root) return;

    root.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var f = t.closest("[data-filter-region]");
      if (f) { state.region = f.getAttribute("data-filter-region"); renderFilters(); renderGrid(); return; }

      var f2 = t.closest("[data-filter-category]");
      if (f2) { state.category = f2.getAttribute("data-filter-category"); renderFilters(); renderGrid(); return; }

      var cardEl = t.closest("[data-case]");
      if (cardEl) { openCase(cardEl.getAttribute("data-case")); return; }
    });

    root.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var cardEl = e.target && e.target.closest ? e.target.closest("[data-case]") : null;
      if (cardEl) { e.preventDefault(); openCase(cardEl.getAttribute("data-case")); }
    });

    /* 关联风格链接：先关 dialog 再跳转 */
    var dlg = u.qs("#case-dialog");
    if (dlg) {
      dlg.addEventListener("click", function (e) {
        var a = e.target && e.target.closest ? e.target.closest(".case-style-link") : null;
        if (a) {
          if (typeof dlg.close === "function") dlg.close();
        }
      });
      dlg.addEventListener("click", function (e) {
        if (e.target === dlg) dlg.close();
      });
    }
  }

  function render() {
    renderFilters();
    renderGrid();
    /* #/cases?case=<id> 直接打开对应案例（从图谱详情抽屉的「真实案例」跳过来） */
    var hash = (global.location.hash || "").split("?")[1] || "";
    var cid = new URLSearchParams(hash).get("case");
    if (cid && byId(cid)) {
      global.setTimeout(function () { openCase(cid); }, 80);
    }
  }

  A.views.cases = { init: init, render: render };
  A.cases = { all: CASES, byId: byId, casesForStyle: casesForStyle };
})(window);
