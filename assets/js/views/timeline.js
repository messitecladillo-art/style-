/* 时间轴：分段压缩比例尺 + 类别泳道 + 区间打包 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  var W = 1200;
  var LEFT = 170;
  var RIGHT = 34;
  var TOP = 58;
  var BAR_H = 14;
  var ROW_H = 21;
  var LANE_PAD = 11;

  var SEGMENTS = {
    modern: [
      { y0: 1400, y1: 1700, w: 0.16 },
      { y0: 1700, y1: 1800, w: 0.12 },
      { y0: 1800, y1: 1860, w: 0.12 },
      { y0: 1860, y1: 1900, w: 0.12 },
      { y0: 1900, y1: 1945, w: 0.18 },
      { y0: 1945, y1: 1980, w: 0.14 },
      { y0: 1980, y1: 2030, w: 0.16 }
    ],
    all: [
      { y0: -4000, y1: -800, w: 0.06 },
      { y0: -800, y1: 0, w: 0.06 },
      { y0: 0, y1: 1200, w: 0.09 },
      { y0: 1200, y1: 1500, w: 0.08 },
      { y0: 1500, y1: 1700, w: 0.09 },
      { y0: 1700, y1: 1800, w: 0.08 },
      { y0: 1800, y1: 1860, w: 0.09 },
      { y0: 1860, y1: 1900, w: 0.10 },
      { y0: 1900, y1: 1945, w: 0.13 },
      { y0: 1945, y1: 1980, w: 0.11 },
      { y0: 1980, y1: 2030, w: 0.11 }
    ]
  };

  function mode() { return A.state.range === "all" ? "all" : "modern"; }

  function makeScale(segs) {
    var total = W - LEFT - RIGHT;
    var x = LEFT;
    var out = segs.map(function (s) {
      var w = total * s.w;
      var item = { y0: s.y0, y1: s.y1, x0: x, x1: x + w, w: w };
      x += w;
      return item;
    });
    return {
      segs: out,
      start: out[0].y0,
      end: out[out.length - 1].y1,
      toX: function (year) {
        var y = Math.max(out[0].y0, Math.min(out[out.length - 1].y1, year));
        for (var i = 0; i < out.length; i++) {
          var s = out[i];
          if (y <= s.y1 || i === out.length - 1) {
            return s.x0 + (y - s.y0) / (s.y1 - s.y0) * s.w;
          }
        }
        return LEFT;
      }
    };
  }

  function barRange(style, scale) {
    var start = Math.max(style.period.start, scale.start);
    var end = style.period.end === null ? Math.min(2026, scale.end) : Math.min(style.period.end, scale.end);
    if (end < scale.start || start > scale.end) return null;
    var x1 = scale.toX(start);
    var x2 = scale.toX(end);
    if (x2 - x1 < 6) x2 = Math.min(W - RIGHT, x1 + 6);
    return { x1: x1, x2: x2, start: start, end: end };
  }

  function labelWidth(name) {
    var w = 0;
    for (var i = 0; i < name.length; i++) {
      w += name.charCodeAt(i) > 0x2e80 ? 9.2 : 5.2;
    }
    return w;
  }

  function layout() {
    var scale = makeScale(SEGMENTS[mode()]);
    var lanes = T.categories.map(function (c) {
      return { cat: c, rows: [], items: [] };
    });
    var laneById = {};
    lanes.forEach(function (l) { laneById[l.cat.id] = l; });

    A.data.all.forEach(function (s) {
      var lane = laneById[s.category];
      if (!lane) return;
      var r = barRange(s, scale);
      if (!r) return;
      var lw = labelWidth(s.name.zh);
      var inside = r.x2 - r.x1 > lw + 12;
      lane.items.push({ s: s, x1: r.x1, x2: r.x2, lw: lw, inside: inside });
    });

    lanes.forEach(function (lane) {
      lane.items.sort(function (a, b) { return a.x1 - b.x1 || a.x2 - b.x2; });
      lane.items.forEach(function (item) {
        var end = item.inside ? item.x2 : item.x2 + item.lw + 8;
        var placed = false;
        for (var i = 0; i < lane.rows.length; i++) {
          if (item.x1 > lane.rows[i] + 7) {
            lane.rows[i] = end;
            item.row = i;
            placed = true;
            break;
          }
        }
        if (!placed) {
          lane.rows.push(end);
          item.row = lane.rows.length - 1;
        }
      });
      lane.height = Math.max(1, lane.rows.length) * ROW_H + LANE_PAD;
    });

    var totalHeight = TOP + lanes.reduce(function (sum, l) { return sum + l.height; }, 0) + 26;
    return { scale: scale, lanes: lanes, height: totalHeight };
  }

  function esc(v) { return u.esc(v); }

  function render() {
    var svg = u.qs("#timeline-svg");
    var legend = u.qs("#timeline-legend");
    var buttons = u.qsa("[data-range]");
    if (!svg) return;

    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-range") === mode()));
    });

    var L = layout();
    var scale = L.scale;
    var out = [];
    var visible = {};
    A.data.visible(A.state).forEach(function (s) { visible[s.id] = true; });

    out.push('<g>');
    L.scale.segs.forEach(function (s, i) {
      out.push('<rect class="tl-seg' + (i % 2 ? " alt" : "") + '" x="' + s.x0 + '" y="' + (TOP - 14) + '" width="' + s.w + '" height="' + (L.height - TOP - 12) + '"/>');
      out.push('<line class="tl-seam" x1="' + s.x0 + '" y1="' + (TOP - 14) + '" x2="' + s.x0 + '" y2="' + (L.height - 12) + '"/>');
      out.push('<text class="tl-axis-label" x="' + (s.x0 + 3) + '" y="' + (TOP - 22) + '">' + esc(u.formatYear(s.y0)) + '</text>');
    });
    var last = L.scale.segs[L.scale.segs.length - 1];
    out.push('<text class="tl-axis-label" x="' + (last.x1 - 2) + '" y="' + (TOP - 22) + '" text-anchor="end">' + esc(u.formatYear(last.y1)) + '</text>');
    out.push('<line x1="' + LEFT + '" y1="' + (TOP - 12) + '" x2="' + (W - RIGHT) + '" y2="' + (TOP - 12) + '" stroke="var(--line-strong)" stroke-width="0.8"/>');

    var todayX = scale.toX(2026);
    if (todayX > LEFT && todayX < W - RIGHT) {
      out.push('<line class="tl-today" x1="' + todayX + '" y1="' + (TOP - 8) + '" x2="' + todayX + '" y2="' + (L.height - 14) + '"/>');
    }

    var y = TOP;
    L.lanes.forEach(function (lane) {
      var color = A.catVar(lane.cat.id);
      out.push('<line class="tl-lane-rule" x1="' + LEFT + '" y1="' + (y + lane.height - 1) + '" x2="' + (W - RIGHT) + '" y2="' + (y + lane.height - 1) + '"/>');
      out.push('<text class="tl-lane-index" x="4" y="' + (y + 10) + '">' + lane.cat.index + '</text>');
      out.push('<text class="tl-lane-label" x="24" y="' + (y + 13) + '">' + esc(lane.cat.label) + '</text>');

      lane.items.forEach(function (item) {
        var s = item.s;
        var yy = y + 4 + item.row * ROW_H;
        var w = Math.max(5, item.x2 - item.x1);
        var dim = !visible[s.id] ? " is-dim" : "";
        var active = A.state.selectedId === s.id ? " is-active" : "";
        var label;
        if (item.inside) {
          label = '<text class="tl-bar-label" x="' + (item.x1 + 5) + '" y="' + (yy + BAR_H - 4) + '">' + esc(s.name.zh) + '</text>';
        } else {
          label = '<text class="tl-bar-label outside" x="' + (item.x2 + 4) + '" y="' + (yy + BAR_H - 4) + '">' + esc(s.name.zh) + '</text>';
        }
        out.push('<g class="tl-bar' + dim + active + '" data-id="' + s.id + '" tabindex="0" role="button" aria-label="' + esc(s.name.zh + "，" + s.periodText) + '">');
        out.push('<title>' + esc(s.name.zh + " · " + s.periodText + " · " + s.origin) + '</title>');
        out.push('<rect x="' + item.x1 + '" y="' + yy + '" width="' + w + '" height="' + BAR_H + '" rx="1.5" style="fill:' + color + '" opacity="0.9"/>');
        out.push(label);
        out.push('</g>');
      });
      y += lane.height;
    });
    out.push('</g>');

    svg.setAttribute("viewBox", "0 0 " + W + " " + L.height);
    svg.setAttribute("height", String(L.height));
    svg.innerHTML = out.join("");

    if (legend) {
      legend.innerHTML = T.categories.map(function (c) {
        return '<span><i style="background:' + c.color + '"></i>' + c.index + " " + c.label + "</span>";
      }).join("") + '<span style="margin-left:auto;color:var(--ink-3)">条形长度＝持续时长 · 窄条悬停查看名称</span>';
    }
  }

  function showTip(e, id) {
    var tip = u.qs("#timeline-hover");
    var shell = u.qs(".timeline-shell");
    var s = A.data.byId[id];
    if (!tip || !shell || !s) return;
    tip.innerHTML = '<b>' + esc(s.name.zh) + ' / ' + esc(s.name.en) + '</b>' +
      '<span>' + esc(s.periodText) + ' · ' + esc(s.origin) + '</span>';
    var r = shell.getBoundingClientRect();
    var x = e.clientX - r.left + 14;
    var yy = e.clientY - r.top + 14;
    if (x + 240 > r.width) x = e.clientX - r.left - 250;
    tip.style.left = Math.max(8, x) + "px";
    tip.style.top = Math.max(8, yy) + "px";
    tip.classList.add("is-open");
  }

  function hideTip() {
    var tip = u.qs("#timeline-hover");
    if (tip) tip.classList.remove("is-open");
  }

  function init() {
    u.qsa("[data-range]").forEach(function (b) {
      b.addEventListener("click", function () {
        A.state.range = b.getAttribute("data-range");
        A.app.update();
      });
    });

    var svg = u.qs("#timeline-svg");
    if (svg) {
      svg.addEventListener("mousemove", function (e) {
        var g = e.target.closest(".tl-bar");
        if (g) showTip(e, g.getAttribute("data-id"));
        else hideTip();
      });
      svg.addEventListener("mouseleave", hideTip);
      svg.addEventListener("click", function (e) {
        var g = e.target.closest(".tl-bar");
        if (g) A.app.openStyle(g.getAttribute("data-id"));
      });
      svg.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        var g = e.target.closest(".tl-bar");
        if (g) {
          e.preventDefault();
          A.app.openStyle(g.getAttribute("data-id"));
        }
      });
      svg.addEventListener("focusin", function (e) {
        var g = e.target.closest(".tl-bar");
        if (!g) return;
        var rect = g.getBoundingClientRect();
        showTip({ clientX: rect.left + 12, clientY: rect.top }, g.getAttribute("data-id"));
      });
      svg.addEventListener("focusout", hideTip);
    }
  }

  A.views = A.views || {};
  A.views.timeline = { init: init, render: render, segments: SEGMENTS };
})(window);
