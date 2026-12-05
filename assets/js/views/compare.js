/* 对比模式与底部托盘 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  function styles() {
    return A.state.compare.map(function (id) { return A.data.byId[id]; }).filter(Boolean);
  }

  function relLabel(type) {
    return (T.index.relation[type] || {}).label || type;
  }

  function row(label, get, compareKey) {
    return {
      label: label,
      get: get,
      key: compareKey || get
    };
  }

  var ROWS = [
    row("一句话", function (s) { return '<p>' + u.esc(s.summary) + '</p>'; }, function (s) { return s.summary; }),
    row("类别", function (s) { return '<p>' + s.categoryIndex + " / " + u.esc(s.categoryLabel) + '</p>'; }, function (s) { return s.category; }),
    row("时期", function (s) { return '<p>' + u.esc(s.periodText) + '</p>'; }, function (s) { return s.periodText; }),
    row("地区", function (s) { return '<p>' + u.esc(s.regionLabels.join("、")) + '</p>'; }, function (s) { return s.regionLabels.join("|"); }),
    row("媒介", function (s) { return '<p>' + u.esc(s.mediaLabels.join("、")) + '</p>'; }, function (s) { return s.mediaLabels.join("|"); }),
    row("视觉特征", function (s) {
      return '<div class="mini-traits">' + s.traits.slice(0, 4).map(function (t) { return '<span>' + u.esc(t) + '</span>'; }).join("") + '</div>';
    }, function (s) { return s.traits.slice(0, 4).join("|"); }),
    row("色板", function (s) {
      return '<div class="compare-palette">' + s.palette.map(function (c) { return '<i style="background:' + u.esc(c) + '" title="' + u.esc(c) + '"></i>'; }).join("") + '</div>';
    }, function (s) { return s.palette.join(""); }),
    row("代表作品", function (s) {
      return '<p>' + s.works.map(function (w) { return u.esc(w.title) + (w.year ? "（" + u.esc(w.year) + "）" : ""); }).join("<br>") + '</p>';
    }, function (s) { return s.works.map(function (w) { return w.title; }).join("|"); }),
    row("代表艺术家", function (s) { return '<p>' + u.esc(s.artists.join("、")) + '</p>'; }, function (s) { return s.artists.join("|"); }),
    row("谱系", function (s) {
      return '<p>' + s.relations.map(function (r) {
        var t = A.data.byId[r.target];
        return u.esc(relLabel(r.type)) + " " + u.esc(t ? t.name.zh : r.target);
      }).join("<br>") + '</p>';
    }, function (s) { return s.relations.map(function (r) { return r.type + r.target; }).sort().join("|"); })
  ];

  function renderTray() {
    var tray = u.qs("#compare-tray");
    if (!tray) return;
    var list = styles();
    if (!list.length) {
      tray.classList.remove("is-open");
      tray.innerHTML = "";
      document.body.classList.remove("has-tray");
      return;
    }
    tray.classList.add("is-open");
    document.body.classList.add("has-tray");
    tray.innerHTML =
      '<span class="tray-label">对比 ' + list.length + ' / 4</span>' +
      '<div class="tray-items">' + list.map(function (s) {
        return '<span class="tray-chip">' + u.esc(s.name.zh) + '<button type="button" data-tray-remove="' + s.id + '" aria-label="移出对比">×</button></span>';
      }).join("") + '</div>' +
      '<button class="btn btn-sm" type="button" data-tray-clear>清空</button>' +
      '<button class="btn btn-sm btn-primary" type="button" data-tray-open' + (list.length < 2 ? " disabled" : "") + '>' + (list.length < 2 ? "再选一条" : "并排对比") + '</button>';
  }

  function render() {
    var list = styles();
    var wrap = u.qs("#compare-scroll");
    var empty = u.qs("#compare-empty");
    var diff = u.qs("#compare-diff-only");
    var clear = u.qs("#compare-clear");
    if (diff) diff.checked = !!A.state.diffOnly;
    if (clear) clear.disabled = !list.length;

    if (list.length < 2) {
      if (wrap) wrap.innerHTML = "";
      if (empty) {
        empty.innerHTML = '<div class="empty compare-empty">' +
          '<h3>' + (list.length ? "再选一条就能对比" : "还没有选择对比条目") + '</h3>' +
          '<p>在图谱或收藏里点卡片左下角的“+ 对比”，最多选 4 条。对比表会并排列出年代、地区、媒介、视觉特征与谱系。</p>' +
          '<div class="empty-actions"><a class="btn btn-primary" href="#/atlas">去图谱选择</a></div>' +
        '</div>';
      }
      return;
    }
    if (empty) empty.innerHTML = "";

    var head = '<thead><tr><th class="row-label">对比项</th>' + list.map(function (s) {
      return '<th class="compare-col">' +
        '<div class="compare-thumb">' + A.specimen.render(s) + '</div>' +
        '<div class="compare-name">' + u.esc(s.name.zh) + '</div>' +
        '<div class="compare-en">' + u.esc(s.name.en) + '</div>' +
        '<button class="compare-remove" type="button" data-compare-remove="' + s.id + '">移出对比</button>' +
      '</th>';
    }).join("") + '</tr></thead>';

    var body = '<tbody>' + ROWS.map(function (r) {
      var values = list.map(r.key);
      var same = values.every(function (v) { return v === values[0]; });
      return '<tr data-row="' + r.label + '"' + (same ? ' data-same="1"' : '') + '>' +
        '<th class="row-label">' + u.esc(r.label) + '</th>' +
        list.map(function (s) { return '<td>' + r.get(s) + '</td>'; }).join("") +
      '</tr>';
    }).join("") + '</tbody>';

    if (wrap) {
      wrap.innerHTML = '<table class="compare-table" style="--cols:' + list.length + '">' + head + body + '</table>';
      applyDiff();
    }
  }

  function applyDiff() {
    var only = !!A.state.diffOnly;
    u.qsa('#compare-scroll tr[data-same="1"]').forEach(function (tr) {
      tr.classList.toggle("is-same", only);
    });
  }

  function init() {
    var tray = u.qs("#compare-tray");
    if (tray) {
      tray.addEventListener("click", function (e) {
        var rm = e.target.closest("[data-tray-remove]");
        if (rm) {
          A.app.toggleCompare(rm.getAttribute("data-tray-remove"));
          return;
        }
        if (e.target.closest("[data-tray-clear]")) {
          A.app.clearCompare();
          return;
        }
        if (e.target.closest("[data-tray-open]")) {
          A.app.showView("compare");
        }
      });
    }

    var wrap = u.qs("#compare-scroll");
    if (wrap) {
      wrap.addEventListener("click", function (e) {
        var rm = e.target.closest("[data-compare-remove]");
        if (rm) {
          A.app.toggleCompare(rm.getAttribute("data-compare-remove"));
        }
      });
    }

    var diff = u.qs("#compare-diff-only");
    if (diff) {
      diff.addEventListener("change", function () {
        A.state.diffOnly = diff.checked;
        applyDiff();
      });
    }

    var clear = u.qs("#compare-clear");
    if (clear) clear.addEventListener("click", function () { A.app.clearCompare(); });

    var add = u.qs("#compare-add");
    if (add) add.addEventListener("click", function () { A.app.showView("atlas"); });
  }

  A.views = A.views || {};
  A.views.compare = { init: init, render: render, renderTray: renderTray };
})(window);
