/* 图谱主视图 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  var GROUPS = [
    { key: "category", title: "类别", index: "01", options: T.categories },
    { key: "era", title: "时期", index: "02", options: T.eras },
    { key: "region", title: "地区", index: "03", options: T.regions },
    { key: "medium", title: "媒介", index: "04", options: T.media },
    { key: "theme", title: "题材", index: "05", options: T.themes }
  ];

  function isChecked(key, id) {
    return A.state.filters[key].indexOf(id) !== -1;
  }

  function filterGroupsHTML() {
    var counts = A.data.facetCounts(A.state);
    return GROUPS.map(function (g) {
      var open = g.key === "category" || g.key === "era" ? " open" : "";
      var rows = g.options.map(function (o) {
        var n = counts[g.key][o.id] || 0;
        var checked = isChecked(g.key, o.id);
        var dot = g.key === "category" && o.color
          ? '<span class="dot" style="background:' + A.catVar(o.id) + '"></span>'
          : "";
        return '<label class="filter-option' + (n === 0 && !checked ? " is-empty" : "") + '">' +
          '<input type="checkbox" data-filter="' + g.key + '" value="' + o.id + '"' + (checked ? " checked" : "") + '>' +
          dot +
          '<span class="label">' + u.esc(o.label) + '</span>' +
          '<span class="count">' + n + '</span>' +
          '</label>';
      }).join("");
      return '<details class="filter-group"' + open + '>' +
        '<summary><span class="summary-index">' + g.index + '</span>' + g.title + '</summary>' +
        '<div class="filter-options">' + rows + '</div>' +
        '</details>';
    }).join("") +
      '<div class="filter-group">' +
        '<label class="filter-switch"><input type="checkbox" id="only-image"' + (A.state.onlyImage ? " checked" : "") + '>只看有原作图的条目</label>' +
        '<label class="filter-switch"><input type="checkbox" id="only-saved"' + (A.state.onlySaved ? " checked" : "") + '>只看我的收藏</label>' +
      '</div>';
  }

  function activeFiltersHTML() {
    var chips = [];
    GROUPS.forEach(function (g) {
      A.state.filters[g.key].forEach(function (id) {
        var item = T.index[g.key][id];
        if (!item) return;
        chips.push('<span class="filter-chip">' + u.esc(item.label) +
          '<button type="button" data-remove="' + g.key + '" data-value="' + id + '" aria-label="移除 ' + u.esc(item.label) + '">×</button></span>');
      });
    });
    if (A.state.onlyImage) chips.push('<span class="filter-chip">有原作图<button type="button" data-remove="onlyImage" aria-label="移除">×</button></span>');
    if (A.state.onlySaved) chips.push('<span class="filter-chip">我的收藏<button type="button" data-remove="onlySaved" aria-label="移除">×</button></span>');
    return chips.join("");
  }

  function cardHTML(style, i) {
    var saved = A.store.isSaved(style.id);
    var inCompare = A.state.compare.indexOf(style.id) !== -1;
    var query = A.state.query;
    var meta = style.regionLabels[0] || "";
    var media = style.mediaLabels.slice(0, 2).join(" / ");
    return '<article class="card is-clickable" data-reveal data-id="' + style.id + '" style="--i:' + i + '">' +
      '<div class="card-media">' +
        A.specimen.render(style) +
        '<span class="card-index">' + style.categoryIndex + ' / ' + u.esc(style.categoryLabel) + '</span>' +
        '<button class="card-fav' + (saved ? " is-saved" : "") + '" type="button" data-fav="' + style.id + '" aria-label="' + (saved ? "取消收藏" : "收藏") + ' ' + u.esc(style.name.zh) + '" aria-pressed="' + saved + '">' +
          u.icon("star") +
        '</button>' +
        '<button class="card-compare' + (inCompare ? " is-added" : "") + '" type="button" data-compare="' + style.id + '">' + (inCompare ? "已加入对比" : "+ 对比") + '</button>' +
        A.specimen.note(style) +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-head">' +
          '<h3 class="card-title"><a href="#/atlas/s/' + encodeURIComponent(style.id) + '">' + u.esc(style.name.zh) + '</a></h3>' +
        '</div>' +
        '<div class="card-en">' + u.esc(style.name.en) + '</div>' +
        '<p class="card-summary">' + A.search.highlight(style.summary, query) + '</p>' +
        '<div class="card-foot">' +
          '<span class="card-period">' + u.esc(style.periodShort) + '</span>' +
          '<span class="sep">·</span>' +
          '<span class="card-tag">' + u.esc(meta) + '</span>' +
          (media ? '<span class="sep">/</span><span class="card-tag">' + u.esc(media) + '</span>' : "") +
          '<span class="card-open">查看' + u.icon("arrow") + '</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function emptyHTML() {
    return '<div class="empty">' +
      '<h3>没有匹配的风格</h3>' +
      '<p>试试减少一两个筛选条件，或换一个更宽的说法，例如“版画”“东亚”“抽象”。</p>' +
      '<div class="empty-actions">' +
        '<button class="btn btn-primary" type="button" data-clear-all>清除全部筛选</button>' +
        '<a class="btn" href="#/about">看看收录范围</a>' +
      '</div>' +
    '</div>';
  }

  function render() {
    var state = A.state;
    var stats = A.data.stats();
    var totalNode = u.qs("#stat-total");
    if (totalNode) totalNode.textContent = stats.total;
    var catNode = u.qs("#stat-categories");
    if (catNode) catNode.textContent = stats.categories;
    var regionNode = u.qs("#stat-regions");
    if (regionNode) regionNode.textContent = stats.regions;
    var spanNode = u.qs("#stat-span");
    if (spanNode) {
      var years = 2026 - stats.earliest;
      spanNode.textContent = (years / 10000).toFixed(1).replace(/\.0$/, "") + "万年";
    }
    var metaCount = u.qs("#meta-count");
    if (metaCount) metaCount.textContent = stats.total;

    var list = A.data.visible(state);
    var sorted = A.data.sort(list, state.sort, state._seed);
    var grid = u.qs("#card-grid");
    var empty = u.qs("#empty-state");
    var count = u.qs("#result-count");
    var active = u.qs("#active-filters");
    var groups = u.qs("#filter-groups");
    var sortSelect = u.qs("#sort-select");

    if (count) count.textContent = sorted.length;
    if (active) active.innerHTML = activeFiltersHTML();
    if (groups) groups.innerHTML = filterGroupsHTML();
    if (sortSelect) sortSelect.value = state.sort;

    if (!sorted.length) {
      if (grid) grid.innerHTML = "";
      if (empty) empty.innerHTML = emptyHTML();
    } else {
      if (empty) empty.innerHTML = "";
      if (grid) grid.innerHTML = sorted.map(cardHTML).join("");
    }

    var note = u.qs("#sort-note");
    if (note) {
      note.textContent = state.query
        ? "按相关度与年代排序"
        : "按" + (sortSelect ? sortSelect.options[sortSelect.selectedIndex].text : "年代") + "排序";
    }

    if (A.reveal) A.reveal.scan(grid || document);
  }

  function init() {
    var search = u.qs("#search-input");
    if (search) {
      search.value = A.state.query || "";
      var onInput = u.debounce(function () {
        A.state.query = search.value.trim();
        A.app.update();
      }, 240);
      search.addEventListener("input", onInput);
      search.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          search.value = "";
          A.state.query = "";
          A.app.update();
          search.blur();
        }
      });
    }

    var sort = u.qs("#sort-select");
    if (sort) {
      sort.addEventListener("change", function () {
        A.state.sort = sort.value;
        if (sort.value === "random") A.state._seed = Date.now();
        A.app.update();
      });
    }

    var groups = u.qs("#filter-groups");
    if (groups) {
      groups.addEventListener("change", function (e) {
        var input = e.target;
        if (!input) return;
        if (input.id === "only-image") {
          A.state.onlyImage = input.checked;
          A.app.update();
          return;
        }
        if (input.id === "only-saved") {
          A.state.onlySaved = input.checked;
          A.app.update();
          return;
        }
        var key = input.getAttribute("data-filter");
        var value = input.value;
        if (!key || !A.state.filters[key]) return;
        var arr = A.state.filters[key];
        var i = arr.indexOf(value);
        if (input.checked && i === -1) arr.push(value);
        if (!input.checked && i !== -1) arr.splice(i, 1);
        A.app.update();
      });
    }

    var active = u.qs("#active-filters");
    if (active) {
      active.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-remove]");
        if (!btn) return;
        var key = btn.getAttribute("data-remove");
        if (key === "onlyImage") A.state.onlyImage = false;
        else if (key === "onlySaved") A.state.onlySaved = false;
        else {
          var value = btn.getAttribute("data-value");
          var arr = A.state.filters[key];
          if (arr) {
            var i = arr.indexOf(value);
            if (i !== -1) arr.splice(i, 1);
          }
        }
        A.app.update();
      });
    }

    var clear = u.qs("#filters-clear");
    if (clear) {
      clear.addEventListener("click", function () {
        A.resetFilters();
        var s = u.qs("#search-input");
        if (s) s.value = "";
        A.app.update();
      });
    }

    var grid = u.qs("#card-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var fav = e.target.closest("[data-fav]");
        if (fav) {
          e.preventDefault();
          e.stopPropagation();
          A.app.toggleSaved(fav.getAttribute("data-fav"));
          return;
        }
        var cmp = e.target.closest("[data-compare]");
        if (cmp) {
          e.preventDefault();
          e.stopPropagation();
          A.app.toggleCompare(cmp.getAttribute("data-compare"));
          return;
        }
        var card = e.target.closest(".card");
        if (card && !e.target.closest("a")) {
          e.preventDefault();
          A.app.openStyle(card.getAttribute("data-id"));
        }
      });
    }

    var empty = u.qs("#empty-state");
    if (empty) {
      empty.addEventListener("click", function (e) {
        if (e.target.closest("[data-clear-all]")) {
          A.resetFilters();
          var s = u.qs("#search-input");
          if (s) s.value = "";
          A.app.update();
        }
      });
    }

    var toggle = u.qs("#filter-toggle");
    var panel = u.qs("#filters");
    var overlay = u.qs("#filter-overlay");
    function setFilters(open) {
      if (!panel || !overlay) return;
      panel.classList.toggle("is-open", open);
      overlay.classList.toggle("is-open", open);
      if (toggle) toggle.setAttribute("aria-expanded", String(open));
    }
    if (toggle) toggle.addEventListener("click", function () { setFilters(true); });
    if (overlay) overlay.addEventListener("click", function () { setFilters(false); });
    A.views.atlas.closeFilters = function () { setFilters(false); };
  }

  A.views = A.views || {};
  A.views.atlas = { init: init, render: render, card: cardHTML };
})(window);
