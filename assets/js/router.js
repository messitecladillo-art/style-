/* hash 路由与状态同步
   格式：#/atlas?q=bauhaus&cat=modern&era=early20
        #/atlas/s/ukiyo-e
        #/compare?ids=a,b,c
        #/timeline?range=all */

(function (global) {
  var A = global.ART_ATLAS;
  var T = global.ART_ATLAS_TAXONOMY;
  var suppress = false;

  function splitHash() {
    var raw = (global.location.hash || "").replace(/^#\/?/, "");
    var qIndex = raw.indexOf("?");
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var qs = qIndex === -1 ? "" : raw.slice(qIndex + 1);
    return { path: path, params: new URLSearchParams(qs) };
  }

  function listParam(params, name, allowed) {
    var raw = params.get(name);
    if (!raw) return [];
    return raw.split(",").map(function (s) { return s.trim(); }).filter(function (s) {
      return s && (!allowed || allowed[s]);
    });
  }

  function read() {
    var parts = splitHash();
    var seg = parts.path.split("/").filter(Boolean);
    var view = seg[0] || "atlas";
    var valid = ["atlas", "timeline", "graph", "saved", "about", "review", "compare", "ui", "adapt", "cases"];
    if (valid.indexOf(view) === -1) view = "atlas";

    var filters = { category: [], era: [], region: [], medium: [], theme: [] };
    filters.category = listParam(parts.params, "cat", T.index.category);
    filters.era = listParam(parts.params, "era", T.index.era);
    filters.region = listParam(parts.params, "region", T.index.region);
    filters.medium = listParam(parts.params, "medium", T.index.medium);
    filters.theme = listParam(parts.params, "theme", T.index.theme);

    var sort = parts.params.get("sort") || "chrono-asc";
    if (["chrono-asc", "chrono-desc", "name", "category", "random"].indexOf(sort) === -1) sort = "chrono-asc";

    A.state.view = view;
    A.state.query = parts.params.get("q") || "";
    A.state.filters = filters;
    A.state.sort = sort;
    A.state.onlyImage = parts.params.get("image") === "1";
    A.state.onlySaved = parts.params.get("saved") === "1";
    A.state.range = parts.params.get("range") === "all" ? "all" : "modern";
    A.state.selectedId = view === "atlas" && seg[1] === "s" && seg[2] ? decodeURIComponent(seg[2]) : null;

    if (view === "ui") {
      var prev = A.state.ui || {};
      var pick = function (name, allowed, fallback) {
        var v = parts.params.get(name);
        return allowed.indexOf(v) >= 0 ? v : (prev[fallback] || allowed[0]);
      };
      var sid = parts.params.get("s");
      A.state.ui = {
        styleId: sid && A.data.byId[sid] ? sid : (prev.styleId || "swiss-style"),
        layout: pick("layout", ["landing", "dashboard", "form"], "layout"),
        theme: pick("theme", ["auto", "light", "dark"], "theme"),
        device: pick("device", ["desktop", "tablet", "phone"], "device"),
        tab: pick("tab", ["preview", "spec", "gallery", "compare", "handoff"], "tab"),
        motif: parts.params.get("motif") !== "0",
        motion: parts.params.get("motion") !== "0"
      };
    }

    if (view === "compare") {
      var ids = (parts.params.get("ids") || "").split(",").filter(Boolean).slice(0, 4);
      A.state.compare = A.store.setCompare(ids);
    } else {
      A.state.compare = A.store.compare();
    }

    return {
      view: view,
      id: A.state.selectedId,
      params: parts.params
    };
  }

  function build() {
    var s = A.state;
    var view = s.view || "atlas";
    var path = "#/" + view;

    if (view === "atlas" && s.selectedId) {
      path += "/s/" + encodeURIComponent(s.selectedId);
    }

    var params = new URLSearchParams();
    if (view === "ui") {
      var ui = s.ui || {};
      if (ui.styleId) params.set("s", ui.styleId);
      if (ui.layout && ui.layout !== "landing") params.set("layout", ui.layout);
      if (ui.theme && ui.theme !== "auto") params.set("theme", ui.theme);
      if (ui.device && ui.device !== "desktop") params.set("device", ui.device);
      if (ui.tab && ui.tab !== "preview") params.set("tab", ui.tab);
      if (ui.motif === false) params.set("motif", "0");
      if (ui.motion === false) params.set("motion", "0");
      var uiqs = params.toString();
      return path + (uiqs ? "?" + uiqs : "");
    }
    if (s.query) params.set("q", s.query);
    if (s.filters.category.length) params.set("cat", s.filters.category.join(","));
    if (s.filters.era.length) params.set("era", s.filters.era.join(","));
    if (s.filters.region.length) params.set("region", s.filters.region.join(","));
    if (s.filters.medium.length) params.set("medium", s.filters.medium.join(","));
    if (s.filters.theme.length) params.set("theme", s.filters.theme.join(","));
    if (s.sort && s.sort !== "chrono-asc") params.set("sort", s.sort);
    if (s.onlyImage) params.set("image", "1");
    if (s.onlySaved) params.set("saved", "1");
    if (view === "timeline" && s.range === "all") params.set("range", "all");
    if (view === "compare" && s.compare.length) params.set("ids", s.compare.join(","));

    var qs = params.toString();
    return path + (qs ? "?" + qs : "");
  }

  function write(replace) {
    var next = build();
    if (global.location.hash === next) return;
    suppress = true;
    try {
      if (replace !== false && global.location.replace) {
        var base = global.location.href.split("#")[0];
        global.location.replace(base + next);
      } else {
        global.location.hash = next;
      }
    } catch (e) {
      global.location.hash = next;
    }
    setTimeout(function () { suppress = false; }, 0);
  }

  function onChange(handler) {
    global.addEventListener("hashchange", function () {
      if (suppress) return;
      var route = read();
      handler(route);
    });
  }

  function go(hash) {
    global.location.hash = hash;
  }

  A.router = {
    read: read,
    build: build,
    write: write,
    onChange: onChange,
    go: go
  };
})(window);
