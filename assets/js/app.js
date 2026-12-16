/* 应用编排：路由、视图切换、抽屉、收藏、对比托盘 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;

  var VIEWS = ["atlas", "timeline", "graph", "ui", "adapt", "cases", "saved", "about", "review", "compare"];
  var TITLES = {
    atlas: "图谱",
    timeline: "时间轴",
    graph: "谱系",
    saved: "收藏与笔记",
    about: "关于",
    review: "校订表",
    compare: "并排对比",
    ui: "界面演示"
  };
  var lastView = null;
  var rendering = false;

  function hideAll() {
    VIEWS.forEach(function (v) {
      var node = u.qs("#view-" + v);
      if (node) node.hidden = v !== A.state.view;
    });
  }

  function updateNav() {
    u.qsa("[data-nav]").forEach(function (a) {
      var active = a.getAttribute("data-nav") === A.state.view;
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function renderCurrent() {
    rendering = true;
    hideAll();
    updateNav();

    var view = A.state.view;
    if (A.views[view] && A.views[view].render) A.views[view].render();

    if (A.state.selectedId && view === "atlas") {
      A.views.detail.open(A.state.selectedId);
    } else if (A.views.detail) {
      A.views.detail.close(true);
    }

    if (A.views.compare) A.views.compare.renderTray();
    renderSavedCount();

    document.title = (TITLES[view] || "图谱") + " · 艺格 · 世界艺术风格图谱";
    document.body.setAttribute("data-view", view);

    if (lastView !== view) {
      var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
      global.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      lastView = view;
    }

    /* 视图渲染完成后统一扫描待揭示元素 */
    if (A.reveal) A.reveal.scan();

    rendering = false;
  }

  function update(opts) {
    opts = opts || {};
    if (A.state.view !== "atlas" && A.state.selectedId) A.state.selectedId = null;
    renderCurrent();
    if (opts.hash !== false) A.router.write(opts.replace !== false);
  }

  function showView(view) {
    if (VIEWS.indexOf(view) === -1) view = "atlas";
    if (view !== "atlas") A.state.selectedId = null;
    A.state.view = view;
    if (view === "compare") A.state.compare = A.store.compare();
    update({ replace: false });
  }

  function openStyle(id) {
    var style = A.data.byId[id];
    if (!style) return;
    A.state.selectedId = id;
    A.state.view = "atlas";
    renderCurrent();
    A.router.write(true);
    if (A.views.atlas && A.views.atlas.closeFilters) A.views.atlas.closeFilters();
  }

  function closeStyle() {
    A.state.selectedId = null;
    A.router.write(true);
  }

  function toggleSaved(id) {
    var saved = A.store.toggleSaved(id);
    var btn = u.qs('[data-fav="' + id + '"]');
    if (btn) {
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      btn.setAttribute("aria-label", (saved ? "取消收藏 " : "收藏 ") + (A.data.byId[id] ? A.data.byId[id].name.zh : ""));
    }
    if (A.views.detail) A.views.detail.refreshActions();
    if (A.state.view === "saved" && A.views.saved) A.views.saved.render();
    renderSavedCount();
    u.toast(saved ? "已收藏" : "已取消收藏");
  }

  function toggleCompare(id) {
    var list = A.store.compare();
    var i = list.indexOf(id);
    if (i === -1) {
      if (list.length >= 4) {
        u.toast("最多同时对比 4 条");
        return;
      }
      list.push(id);
      u.toast("已加入对比");
    } else {
      list.splice(i, 1);
      u.toast("已移出对比");
    }
    A.state.compare = A.store.setCompare(list);
    if (A.views.compare) A.views.compare.renderTray();
    if (A.views.detail) A.views.detail.refreshActions();
    var card = u.qs('[data-compare="' + id + '"]');
    if (card) {
      var added = A.state.compare.indexOf(id) !== -1;
      card.classList.toggle("is-added", added);
      card.textContent = added ? "已加入对比" : "+ 对比";
    }
    if (A.state.view === "compare" && A.views.compare) A.views.compare.render();
    A.router.write(true);
  }

  function clearCompare() {
    A.state.compare = A.store.setCompare([]);
    if (A.views.compare) {
      A.views.compare.renderTray();
      if (A.state.view === "compare") A.views.compare.render();
    }
    if (A.views.detail) A.views.detail.refreshActions();
    u.toast("对比已清空");
    A.router.write(true);
  }

  function renderSavedCount() {
    var n = A.store.saved().length;
    var el = u.qs("#saved-count");
    if (el) el.textContent = n + " 条";
    var notes = A.store.notes();
    var nc = u.qs("#notes-count");
    if (nc) {
      nc.textContent = Object.keys(notes).filter(function (k) { return notes[k] && notes[k].trim(); }).length + " 条";
    }
  }

  function bindKeys() {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        var input = u.qs("#search-input");
        if (input) {
          if (A.state.view !== "atlas") showView("atlas");
          setTimeout(function () { input.focus(); input.select(); }, 40);
        }
        return;
      }
      if (typing) return;
      var current = A.state.selectedId || (A.views.detail && A.views.detail.current());
      if (!current) return;
      if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        toggleSaved(current);
      }
      if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        toggleCompare(current);
      }
    });
  }

  function init() {
    A.router.read();
    var metaCount = document.getElementById("meta-count");
    if (metaCount) metaCount.textContent = A.data.all.length;
    var footCount = document.getElementById("footer-count");
    if (footCount) footCount.textContent = A.data.all.length;
    A.state.compare = A.store.compare();

    if (A.views.atlas) A.views.atlas.init();
    if (A.views.saved) A.views.saved.init();
    if (A.views.review) A.views.review.init();
    if (A.views.compare) A.views.compare.init();
    if (A.views.timeline) A.views.timeline.init();
    if (A.views.ui) A.views.ui.init();
    if (A.views.graph) A.views.graph.init();
    if (A.views.about) A.views.about.init();
    if (A.views.adapt) A.views.adapt.init();
    if (A.views.cases) A.views.cases.init();

    bindKeys();

    /* 首屏滚动引导 */
    var scrollBtn = u.qs("[data-scroll-grid]");
    if (scrollBtn) {
      scrollBtn.addEventListener("click", function () {
        var grid = u.qs("#card-grid");
        if (!grid) return;
        var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
        grid.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    }

    A.router.onChange(function () {
      A.router.read();
      renderCurrent();
    });

    if (!global.location.hash) {
      A.router.write(true);
    }
    renderCurrent();

    // 首次进入图片较多的视图时，给懒加载一点时间
    if (A.state.view === "atlas" && A.state.selectedId) {
      A.views.detail.open(A.state.selectedId);
    }
  }

  A.app = {
    init: init,
    update: update,
    renderCurrent: renderCurrent,
    showView: showView,
    openStyle: openStyle,
    closeStyle: closeStyle,
    toggleSaved: toggleSaved,
    toggleCompare: toggleCompare,
    clearCompare: clearCompare,
    renderTray: function () { if (A.views.compare) A.views.compare.renderTray(); },
    renderSavedCount: renderSavedCount
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
