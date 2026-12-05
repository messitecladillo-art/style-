/* 艺格 · 运行时核心
   经典脚本，无模块、无 fetch，确保 file:// 直开可用。 */

(function (global) {
  var A = (global.ART_ATLAS = global.ART_ATLAS || { styles: [] });

  var util = {
    qs: function (sel, root) { return (root || document).querySelector(sel); },
    qsa: function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); },

    esc: function (str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    debounce: function (fn, wait) {
      var t;
      return function () {
        var args = arguments, self = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(self, args); }, wait);
      };
    },

    clamp: function (n, min, max) { return Math.max(min, Math.min(max, n)); },

    pad: function (n, len) {
      var s = String(n);
      while (s.length < len) s = "0" + s;
      return s;
    },

    slug: function (s) {
      return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    },

    formatYear: function (year, precision) {
      if (year === null || year === undefined || year === "") return "至今";
      var n = Number(year);
      if (!isFinite(n)) return String(year);
      var text = n < 0 ? "前" + Math.abs(n) : String(n);
      if (precision === "circa") text = "约" + text;
      return text;
    },

    periodText: function (period) {
      if (!period) return "";
      var p = period.precision;
      var start = util.formatYear(period.start, p === "circa" ? "circa" : null);
      if (period.end === null || period.end === undefined) return start + "—今";
      if (period.end === period.start) return start;
      return start + "—" + util.formatYear(period.end, null);
    },

    periodShort: function (period) {
      if (!period) return "";
      var start = util.formatYear(period.start, null);
      if (period.end === null || period.end === undefined) return start + "—今";
      if (period.end - period.start <= 1) return start;
      return start + "—" + util.formatYear(period.end, null);
    },

    cssVar: function (name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    },

    setHash: function (hash, replace) {
      if (replace && global.location.replace) {
        global.location.replace(hash);
      } else {
        global.location.hash = hash;
      }
    },

    icon: function (name) {
      var paths = {
        star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
        close: '<path d="M5 5l14 14M19 5L5 19"/>',
        arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
        external: '<path d="M8 16L16 8M9 8h7v7"/>',
        book: '<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 5.5v15"/>'
      };
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || "") + "</svg>";
    },

    toast: function (message) {
      var node = util.qs("#toast");
      if (!node) return;
      node.textContent = message;
      node.classList.add("is-open");
      clearTimeout(util._toastTimer);
      util._toastTimer = setTimeout(function () { node.classList.remove("is-open"); }, 2400);
    }
  };

  A.util = util;

  A.state = {
    view: "atlas",
    query: "",
    filters: { category: [], era: [], region: [], medium: [], theme: [] },
    sort: "chrono-asc",
    onlyImage: false,
    onlySaved: false,
    selectedId: null,
    compare: [],
    range: "modern",
    diffOnly: false
  };

  A.resetFilters = function () {
    A.state.query = "";
    A.state.filters = { category: [], era: [], region: [], medium: [], theme: [] };
    A.state.onlyImage = false;
    A.state.onlySaved = false;
  };

  A.activeFilterCount = function () {
    var f = A.state.filters;
    return f.category.length + f.era.length + f.region.length + f.medium.length + f.theme.length +
      (A.state.onlyImage ? 1 : 0) + (A.state.onlySaved ? 1 : 0);
  };

  /* 类别色与关系色跟随主题：
     catVar 给 inline style / SVG（写成 var(--c-id)），catHex 给 canvas（读计算值）。 */
  A.catVar = function (id) {
    return "var(--c-" + id + ")";
  };

  A.relVar = function (id) {
    return "var(--r-" + id + ")";
  };

  A.catHex = function (id, fallback) {
    if (!global.getComputedStyle) return fallback || "#888";
    var v = global.getComputedStyle(document.documentElement).getPropertyValue("--c-" + id);
    return (v && v.trim()) || fallback || "#888";
  };

  A.relHex = function (id, fallback) {
    if (!global.getComputedStyle) return fallback || "#888";
    var v = global.getComputedStyle(document.documentElement).getPropertyValue("--r-" + id);
    return (v && v.trim()) || fallback || "#888";
  };
})(window);
