/* 数据规范化与索引
   将分片数据补全为渲染友好的对象，并提供筛选、计数、排序。 */

(function (global) {
  var A = global.ART_ATLAS;
  var T = global.ART_ATLAS_TAXONOMY;
  var idx = T.index;

  function labelOf(group, id) {
    var item = idx[group][id];
    return item ? item.label : id;
  }

  function normalize(raw, i) {
    var category = idx.category[raw.category] || T.categories[0];
    var period = raw.period || { start: 0, end: null, label: "", precision: "circa" };
    var imageMeta = (global.ART_ATLAS_IMAGES && global.ART_ATLAS_IMAGES[raw.id]) || null;
    var preview = raw.preview || { kind: "svg", recipe: "minimal", seed: i };
    if (imageMeta) preview = Object.assign({}, preview, imageMeta);
    var style = {
      id: raw.id,
      name: raw.name || { zh: raw.id, en: raw.id, aliases: [] },
      category: category.id,
      categoryLabel: category.label,
      categoryIndex: category.index,
      categoryColor: category.color,
      period: {
        start: Number(period.start),
        end: period.end === null || period.end === undefined ? null : Number(period.end),
        label: period.label || "",
        precision: period.precision || "year"
      },
      regions: Array.isArray(raw.regions) ? raw.regions.slice() : [],
      origin: raw.origin || "",
      media: Array.isArray(raw.media) ? raw.media.slice() : [],
      themes: Array.isArray(raw.themes) ? raw.themes.slice() : [],
      summary: raw.summary || "",
      description: raw.description || "",
      traits: Array.isArray(raw.traits) ? raw.traits.slice() : [],
      palette: Array.isArray(raw.palette) ? raw.palette.slice() : [],
      artists: Array.isArray(raw.artists) ? raw.artists.slice() : [],
      works: Array.isArray(raw.works) ? raw.works.slice() : [],
      relations: Array.isArray(raw.relations) ? raw.relations.slice() : [],
      preview: preview,
      sources: Array.isArray(raw.sources) ? raw.sources.slice() : [],
      keywords: Array.isArray(raw.keywords) ? raw.keywords.slice() : [],
      updated: raw.updated || "",
      // 平台设计生态等条目可带真实设计令牌，供界面演示直接采用
      ui: raw.ui && typeof raw.ui === "object" ? Object.assign({}, raw.ui) : null,
      // 视觉语法族可显式覆盖；留空则由 motif.js 从 traits / 配方 / 类别推断
      grammar: raw.grammar || null
    };

    style.name.aliases = Array.isArray(style.name.aliases) ? style.name.aliases : [];
    style.periodText = A.util.periodText(style.period);
    style.periodShort = A.util.periodShort(style.period);
    style.regionLabels = style.regions.map(function (r) { return labelOf("region", r); });
    style.mediaLabels = style.media.map(function (m) { return labelOf("medium", m); });
    style.themeLabels = style.themes.map(function (t) { return labelOf("theme", t); });
    style.hasImage = style.preview && style.preview.kind === "image";
    style.saved = false;

    style.haystack = [
      style.name.zh, style.name.en, style.name.aliases.join(" "),
      style.categoryLabel, style.periodText, style.origin,
      style.regionLabels.join(" "), style.mediaLabels.join(" "), style.themeLabels.join(" "),
      style.summary, style.keywords.join(" "), style.artists.join(" "),
      style.works.map(function (w) { return w.title + " " + (w.year || ""); }).join(" "),
      style.description
    ].join(" ").toLowerCase();

    style.nameKey = (style.name.zh + " " + style.name.en).toLowerCase();
    return style;
  }

  var all = (A.styles || []).map(normalize).filter(function (s) { return !!s.id; });

  // 去重保护：同 id 只保留第一条，并在控制台提示
  var seen = {};
  all = all.filter(function (s) {
    if (seen[s.id]) {
      if (global.console) console.warn("[艺格] 重复 id，已忽略：", s.id);
      return false;
    }
    seen[s.id] = true;
    return true;
  });

  var byId = {};
  all.forEach(function (s) { byId[s.id] = s; });

  function countBy(list, getter) {
    var map = {};
    list.forEach(function (s) {
      var vals = getter(s);
      (Array.isArray(vals) ? vals : [vals]).forEach(function (v) {
        if (!v) return;
        map[v] = (map[v] || 0) + 1;
      });
    });
    return map;
  }

  var eras = T.eras;
  function matchesEra(style, eraId) {
    var era = idx.era[eraId];
    if (!era) return false;
    var start = style.period.start;
    var end = style.period.end === null ? 2030 : style.period.end;
    return start <= era.end && end >= era.start;
  }

  function matchesFacet(style, key, value) {
    switch (key) {
      case "category": return style.category === value;
      case "era": return matchesEra(style, value);
      case "region": return style.regions.indexOf(value) !== -1;
      case "medium": return style.media.indexOf(value) !== -1;
      case "theme": return style.themes.indexOf(value) !== -1;
      default: return true;
    }
  }

  function applyFacets(list, state, excludeKey) {
    var filters = state.filters;
    return list.filter(function (s) {
      if (state.onlyImage && !s.hasImage) return false;
      if (state.onlySaved && !A.store.isSaved(s.id)) return false;
      for (var key in filters) {
        if (key === excludeKey) continue;
        var selected = filters[key];
        if (!selected || !selected.length) continue;
        var hit = false;
        for (var i = 0; i < selected.length; i++) {
          if (matchesFacet(s, key, selected[i])) { hit = true; break; }
        }
        if (!hit) return false;
      }
      return true;
    });
  }

  function searchList(list, query) {
    if (!query || !A.search) return list;
    return A.search.filter(list, query);
  }

  function visible(state) {
    return applyFacets(searchList(all, state.query), state);
  }

  function facetCounts(state) {
    var out = {};
    ["category", "era", "region", "medium", "theme"].forEach(function (key) {
      var base = applyFacets(searchList(all, state.query), state, key);
      var map = {};
      base.forEach(function (s) {
        var values;
        if (key === "category") values = [s.category];
        else if (key === "era") {
          values = [];
          T.eras.forEach(function (e) { if (matchesEra(s, e.id)) values.push(e.id); });
        } else if (key === "region") values = s.regions;
        else if (key === "medium") values = s.media;
        else values = s.themes;
        values.forEach(function (v) { map[v] = (map[v] || 0) + 1; });
      });
      out[key] = map;
    });
    return out;
  }

  function sortList(list, sort, seed) {
    var arr = list.slice();
    if (sort === "chrono-desc") {
      arr.sort(function (a, b) {
        var ae = a.period.end === null ? 2030 : a.period.end;
        var be = b.period.end === null ? 2030 : b.period.end;
        return be - ae || b.period.start - a.period.start || a.name.zh.localeCompare(b.name.zh, "zh");
      });
    } else if (sort === "name") {
      arr.sort(function (a, b) { return a.name.zh.localeCompare(b.name.zh, "zh-CN"); });
    } else if (sort === "category") {
      arr.sort(function (a, b) {
        return a.categoryIndex.localeCompare(b.categoryIndex) || a.period.start - b.period.start;
      });
    } else if (sort === "random") {
      var s = seed || 1;
      arr.sort(function (a, b) { return hash(a.id + s) - hash(b.id + s); });
    } else {
      arr.sort(function (a, b) {
        return a.period.start - b.period.start || a.name.zh.localeCompare(b.name.zh, "zh");
      });
    }
    return arr;
  }

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }

  function stats() {
    var regions = {};
    var media = {};
    var images = 0;
    var earliest = Infinity;
    var latest = -Infinity;
    all.forEach(function (s) {
      s.regions.forEach(function (r) { regions[r] = (regions[r] || 0) + 1; });
      s.media.forEach(function (m) { media[m] = (media[m] || 0) + 1; });
      if (s.hasImage) images++;
      earliest = Math.min(earliest, s.period.start);
      latest = Math.max(latest, s.period.end === null ? 2026 : s.period.end);
    });
    return {
      total: all.length,
      categories: T.categories.length,
      regions: Object.keys(regions).length,
      media: Object.keys(media).length,
      images: images,
      generated: all.length - images,
      earliest: earliest,
      latest: latest,
      regionCounts: regions,
      mediaCounts: media
    };
  }

  A.data = {
    all: all,
    byId: byId,
    taxonomy: T,
    normalize: normalize,
    matchesEra: matchesEra,
    matchesFacet: matchesFacet,
    applyFacets: applyFacets,
    searchList: searchList,
    visible: visible,
    facetCounts: facetCounts,
    sort: sortList,
    stats: stats,
    hash: hash
  };
})(window);
