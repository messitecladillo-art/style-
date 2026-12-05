/* 关系网络图
   确定性类别聚类 + 可选 relax + 表格降级。
   不使用 Worker / 力导向库，首屏只做一次布局。 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  var center = { x: 0, y: 0 };
  var worldBox = { w: 0, h: 0 };

  var canvas, ctx, shell, tooltip;
  var nodes = [], edges = [], clusters = [];
  var view = { tx: 0, ty: 0, scale: 1 };
  var hovered = null, dragging = null, panning = null;
  var dragMoved = false;
  var labelsOn = true;
  var fitted = false;
  var types = {};
  T.relationTypes.forEach(function (t) { types[t.id] = true; });

  function dpr() {
    return Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));
  }

  function canvasSize() {
    var rect = canvas ? canvas.getBoundingClientRect() : { width: 1200, height: 700 };
    return {
      w: Math.max(360, Math.round(rect.width) || 1200),
      h: Math.max(320, Math.round(rect.height) || 700)
    };
  }

  /* 椭圆上按弧长等距取点：宽屏下避免两侧聚类挤在一起 */
  function ringPoints(n, a, b, cx, cy) {
    var pts = [], acc = [0], total = 0, prev = null;
    var STEPS = 900;
    for (var i = 0; i <= STEPS; i++) {
      var t = i / STEPS * Math.PI * 2 - Math.PI / 2;
      var p = { x: cx + Math.cos(t) * a, y: cy + Math.sin(t) * b };
      if (prev) {
        total += Math.sqrt((p.x - prev.x) * (p.x - prev.x) + (p.y - prev.y) * (p.y - prev.y));
        acc.push(total);
      }
      pts.push(p);
      prev = p;
    }
    var out = [];
    for (var k = 0; k < n; k++) {
      var target = total * k / n;
      var lo = 0, hi = acc.length - 1;
      while (lo < hi) {
        var mid = (lo + hi) >> 1;
        if (acc[mid] < target) lo = mid + 1; else hi = mid;
      }
      out.push({ p: pts[lo], gap: total / n });
    }
    return out;
  }

  /* 布局全部在画布像素坐标中完成，首屏 scale=1，标签即为可读字号 */
  function layout() {
    var size = canvasSize();
    worldBox = size;
    center = { x: size.w / 2, y: size.h / 2 };

    var marginX = 96, marginY = 84;
    var a = Math.max(220, size.w / 2 - marginX);
    var b = Math.max(140, size.h / 2 - marginY);
    var spots = ringPoints(clusters.length, a, b, center.x, center.y);

    clusters.forEach(function (c, i) {
      c.x = spots[i].p.x;
      c.y = spots[i].p.y;
      var count = Math.max(1, c.nodes.length);
      var want = 20 + Math.sqrt(count) * 12.5;
      c.radius = Math.round(Math.min(want, spots[i].gap * 0.44, b * 0.66));
      c.dir = {
        x: (c.x - center.x) / (Math.sqrt(Math.pow(c.x - center.x, 2) + Math.pow(c.y - center.y, 2)) || 1),
        y: (c.y - center.y) / (Math.sqrt(Math.pow(c.x - center.x, 2) + Math.pow(c.y - center.y, 2)) || 1)
      };
    });
  }

  function placeNodes() {
    clusters.forEach(function (c) {
      var count = Math.max(1, c.nodes.length);
      var R = c.radius;
      c.nodes.forEach(function (n, i) {
        var angle = i * 2.399963229728653;
        var rad = R * Math.sqrt((i + 0.55) / count) * 0.94;
        n.x = c.x + Math.cos(angle) * rad;
        n.y = c.y + Math.sin(angle) * rad * 0.94;
        n.home = { x: n.x, y: n.y };
        n.fixed = false;
      });
    });
  }

  function build() {
    clusters = [];
    nodes = [];
    edges = [];
    var byCategory = {};
    T.categories.forEach(function (c) {
      clusters.push({ id: c.id, cat: c, x: 0, y: 0, radius: 40, nodes: [] });
      byCategory[c.id] = clusters[clusters.length - 1];
    });

    var degree = {};
    A.data.all.forEach(function (s) {
      var c = byCategory[s.category] || clusters[0];
      var node = {
        id: s.id,
        style: s,
        category: s.category,
        cluster: c,
        x: 0, y: 0,
        r: 5,
        degree: 0,
        fixed: false
      };
      c.nodes.push(node);
      nodes.push(node);
      degree[s.id] = 0;
    });

    nodes.forEach(function (n) {
      n.cluster.nodes.sort(function (a, b) { return a.style.period.start - b.style.period.start; });
    });

    layout();
    placeNodes();

    var seen = {};
    A.data.all.forEach(function (s) {
      s.relations.forEach(function (r) {
        var target = A.data.byId[r.target];
        if (!target) return;
        var pair = [s.id, target.id].sort().join("|");
        if (seen[pair]) return;
        seen[pair] = true;
        edges.push({ source: s.id, target: target.id, type: r.type });
        degree[s.id] = (degree[s.id] || 0) + 1;
        degree[target.id] = (degree[target.id] || 0) + 1;
      });
    });

    nodes.forEach(function (n) {
      n.degree = degree[n.id] || 0;
      n.r = 4.2 + Math.min(7, n.degree) * 0.55;
      n.byId = n.id;
    });
  }

  function nodeById(id) {
    for (var i = 0; i < nodes.length; i++) if (nodes[i].id === id) return nodes[i];
    return null;
  }

  function resize() {
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    var d = dpr();
    canvas.width = Math.max(1, Math.round(rect.width * d));
    canvas.height = Math.max(1, Math.round(rect.height * d));
    ctx.setTransform(d, 0, 0, d, 0, 0);
    draw();
  }

  function ensureSize() {
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    var d = dpr();
    var w = Math.max(1, Math.round(rect.width * d));
    var h = Math.max(1, Math.round(rect.height * d));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    if (!fitted && rect.width > 20 && rect.height > 20) {
      fitted = true;
      fit();
    }
  }

  function fit() {
    if (!canvas) return;
    var size = canvasSize();
    if (Math.abs(size.w - worldBox.w) > 4 || Math.abs(size.h - worldBox.h) > 4) {
      layout();
      placeNodes();
    }
    view.scale = 1;
    view.tx = 0;
    view.ty = 0;
    draw();
  }

  function toWorld(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - view.tx) / view.scale,
      y: (clientY - rect.top - view.ty) / view.scale
    };
  }

  function hitTest(clientX, clientY) {
    var p = toWorld(clientX, clientY);
    var best = null;
    var bestD = Infinity;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var dx = n.x - p.x, dy = n.y - p.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < n.r + 6 / view.scale && d < bestD) {
        best = n;
        bestD = d;
      }
    }
    return best;
  }

  function visibleSet() {
    var set = {};
    A.data.visible(A.state).forEach(function (s) { set[s.id] = true; });
    return set;
  }

  function draw() {
    if (!ctx) return;
    var rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.save();
    ctx.translate(view.tx, view.ty);
    ctx.scale(view.scale, view.scale);

    var vis = visibleSet();
    var hoverNeighbors = {};
    if (hovered) {
      hoverNeighbors[hovered.id] = true;
      edges.forEach(function (e) {
        if (e.source === hovered.id) hoverNeighbors[e.target] = true;
        if (e.target === hovered.id) hoverNeighbors[e.source] = true;
      });
    }

    // 聚类底
    clusters.forEach(function (c) {
      var live = c.nodes.some(function (n) { return vis[n.id]; });
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.radius + 16, 0, Math.PI * 2);
      ctx.fillStyle = hexA(colors().cat[c.cat.id], live ? 0.055 : 0.02);
      ctx.fill();
      ctx.strokeStyle = hexA(colors().cat[c.cat.id], live ? 0.18 : 0.06);
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // 边：按关系类型批量绘制
    var groups = {};
    edges.forEach(function (e) {
      if (!types[e.type]) return;
      var a = nodeById(e.source), b = nodeById(e.target);
      if (!a || !b) return;
      if (!vis[e.source] || !vis[e.target]) return;
      (groups[e.type] = groups[e.type] || []).push({ a: a, b: b, e: e });
    });

    Object.keys(groups).forEach(function (type) {
      var conf = T.index.relation[type] || { color: "#8a8174" };
      ctx.strokeStyle = hexA(colors().rel[type], 0.17);
      ctx.lineWidth = 0.8 / view.scale;
      ctx.beginPath();
      groups[type].forEach(function (g) {
        var mx = (g.a.x + g.b.x) / 2;
        var my = (g.a.y + g.b.y) / 2;
        var cx = mx + (center.x - mx) * 0.16;
        var cy = my + (center.y - my) * 0.16;
        ctx.moveTo(g.a.x, g.a.y);
        ctx.quadraticCurveTo(cx, cy, g.b.x, g.b.y);
      });
      ctx.stroke();
    });

    // 高亮邻接边
    if (hovered) {
      ctx.lineWidth = 1.6 / view.scale;
      edges.forEach(function (e) {
        if (!types[e.type]) return;
        if (e.source !== hovered.id && e.target !== hovered.id) return;
        var a = nodeById(e.source), b = nodeById(e.target);
        if (!a || !b) return;
        var conf = T.index.relation[e.type] || { color: "#8a8174" };
        ctx.strokeStyle = hexA(colors().rel[e.type], 0.85);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2, b.x, b.y);
        ctx.stroke();
      });
    }

    // 节点
    nodes.forEach(function (n) {
      var live = vis[n.id];
      var color = colors().cat[n.cluster.cat.id];
      var isHover = hovered === n;
      var isSelected = A.state.selectedId === n.id;
      var isNeighbor = hoverNeighbors[n.id];
      var alpha = live ? (hovered ? (isHover || isNeighbor ? 1 : 0.28) : 0.95) : 0.16;

      if (isSelected || isHover) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? "#191713" : hexA(color, 0.8);
        ctx.lineWidth = 1.6 / view.scale;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = hexA(color, alpha);
      ctx.fill();
      ctx.strokeStyle = hexA("#fbf8f1", alpha * 0.9);
      ctx.lineWidth = 1 / view.scale;
      ctx.stroke();
    });

    // 节点标签：LOD + 简单避让
    if (labelsOn) {
      var occupied = [];
      var candidates = nodes.filter(function (n) {
        if (!vis[n.id]) return false;
        if (hovered === n || A.state.selectedId === n.id) return true;
        if (view.scale > 1.8) return n.degree >= 2;
        if (view.scale > 1.25) return n.degree >= 5;
        return n.degree >= 9;
      }).sort(function (a, b) { return b.degree - a.degree; });

      ctx.textAlign = "left";
      ctx.font = '11px "PingFang SC","Microsoft YaHei",sans-serif';
      candidates.forEach(function (n) {
        var text = n.style.name.zh;
        var w = ctx.measureText(text).width;
        var x = n.x + n.r + 4;
        var y = n.y + 3.5;
        var box = { x: x, y: y - 9, w: w, h: 12 };
        var clash = occupied.some(function (b) {
          return !(box.x > b.x + b.w || box.x + box.w < b.x || box.y > b.y + b.h || box.y + box.h < b.y);
        });
        if (clash && A.state.selectedId !== n.id && hovered !== n) return;
        occupied.push(box);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(251,248,241,.92)";
        ctx.strokeText(text, x, y);
        ctx.fillStyle = "#191713";
        ctx.fillText(text, x, y);
      });
    }

    // 聚类标签：最后绘制，压在节点标签之上，保证类别名始终可读
    clusters.forEach(function (c) {
      var live = c.nodes.some(function (n) { return vis[n.id]; });
      var lx = c.x - c.dir.x * (c.radius + 62);
      var ly = c.y - c.dir.y * (c.radius + 66);
      ctx.textAlign = c.dir.x > 0.3 ? "right" : (c.dir.x < -0.3 ? "left" : "center");

      ctx.beginPath();
      ctx.moveTo(c.x - c.dir.x * (c.radius + 2), c.y - c.dir.y * (c.radius + 2));
      ctx.lineTo(lx + c.dir.x * 5, ly - 5 + c.dir.y * 5);
      ctx.strokeStyle = hexA(colors().cat[c.cat.id], live ? 0.3 : 0.1);
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = '600 13px "Songti SC","STSong","SimSun",serif';
      ctx.lineJoin = "round";
      ctx.lineWidth = 5;
      ctx.strokeStyle = hexA(colors().paper, 0.96);
      ctx.strokeText(c.cat.label, lx, ly);
      ctx.fillStyle = hexA(colors().cat[c.cat.id], live ? 0.95 : 0.32);
      ctx.fillText(c.cat.label, lx, ly);
      ctx.font = '8.5px Georgia,serif';
      ctx.lineWidth = 3;
      ctx.strokeText(c.cat.index, lx, ly - 15);
      ctx.fillStyle = hexA(colors().cat[c.cat.id], live ? 0.55 : 0.18);
      ctx.fillText(c.cat.index, lx, ly - 15);
    });

    ctx.restore();
  }

  function hexA(hex, a) {
    var h = String(hex).replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }

  /* canvas 不能用 CSS 变量，所以按当前主题读一次计算值并缓存；
     主题切换时由 theme.js 调用 A.invalidateTheme() 清空。 */
  var colorCache = null;
  function colors() {
    if (!colorCache) {
      var paper = "#f2f1ed";
      if (global.getComputedStyle) {
        var v = global.getComputedStyle(document.documentElement).getPropertyValue("--paper");
        if (v && v.trim()) paper = v.trim();
      }
      colorCache = { cat: {}, rel: {}, paper: paper };
      T.categories.forEach(function (c) { colorCache.cat[c.id] = A.catHex(c.id, c.color); });
      T.relationTypes.forEach(function (t) { colorCache.rel[t.id] = A.relHex(t.id, t.color); });
    }
    return colorCache;
  }

  A.invalidateTheme = function () { colorCache = null; };

  function showTip(node, clientX, clientY) {
    if (!tooltip) return;
    var s = node.style;
    tooltip.innerHTML = '<b>' + u.esc(s.name.zh) + '</b><span>' + u.esc(s.categoryLabel) + " · " + u.esc(s.periodShort) + " · " + u.esc(s.regionLabels[0] || "") + "</span>";
    var r = shell.getBoundingClientRect();
    var x = clientX - r.left + 14;
    var y = clientY - r.top + 14;
    if (x + 200 > r.width) x = clientX - r.left - 210;
    tooltip.style.left = Math.max(8, x) + "px";
    tooltip.style.top = Math.max(8, y) + "px";
    tooltip.classList.add("is-open");
  }

  function hideTip() {
    if (tooltip) tooltip.classList.remove("is-open");
  }

  function relax() {
    var iterations = 120;
    for (var it = 0; it < iterations; it++) {
      var alpha = 0.3 * (1 - it / iterations) + 0.02;
      // 斥力
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var a = nodes[i], b = nodes[j];
          var dx = b.x - a.x, dy = b.y - a.y;
          var d2 = dx * dx + dy * dy;
          if (d2 > 3600 || d2 === 0) continue;
          var d = Math.sqrt(d2);
          var force = (60 - d) / d * 0.35 * alpha;
          var fx = dx * force, fy = dy * force;
          if (!a.fixed) { a.x -= fx; a.y -= fy; }
          if (!b.fixed) { b.x += fx; b.y += fy; }
        }
      }
      // 边弹簧
      edges.forEach(function (e) {
        if (!types[e.type]) return;
        var a = nodeById(e.source), b = nodeById(e.target);
        if (!a || !b) return;
        var dx = b.x - a.x, dy = b.y - a.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        var force = (d - 54) * 0.012 * alpha;
        var fx = dx / d * force, fy = dy / d * force;
        if (!a.fixed) { a.x += fx; a.y += fy; }
        if (!b.fixed) { b.x -= fx; b.y -= fy; }
      });
      // 回到簇心
      nodes.forEach(function (n) {
        if (n.fixed) return;
        n.x += (n.cluster.x - n.x) * 0.012 * alpha;
        n.y += (n.cluster.y - n.y) * 0.012 * alpha;
      });
    }
    draw();
    u.toast("已松弛布局");
  }

  function reset() {
    build();
    fitted = true;
    fit();
    u.toast("布局已复位");
  }

  function renderRelationToggles() {
    var box = u.qs("#relation-toggles");
    if (!box) return;
    box.innerHTML = T.relationTypes.map(function (t) {
      return '<label class="relation-toggle' + (types[t.id] ? " is-on" : "") + '">' +
        '<input type="checkbox" data-type="' + t.id + '"' + (types[t.id] ? " checked" : "") + '>' +
        '<span class="swatch" style="background:' + A.relVar(t.id) + '"></span>' + t.label +
      '</label>';
    }).join("");
  }

  function renderLegend() {
    var legend = u.qs("#graph-legend");
    if (!legend) return;
    legend.innerHTML = T.categories.map(function (c) {
      return '<span><i style="background:' + A.catVar(c.id) + '"></i>' + c.index + " " + c.label + "</span>";
    }).join("") + '<span style="margin-left:auto;color:var(--ink-3)">节点大小＝关系数 · 连线颜色＝关系类型</span>';
  }

  function renderTable() {
    var tbody = u.qs("#relation-table tbody");
    if (!tbody) return;
    var rows = [];
    A.data.all.forEach(function (s) {
      s.relations.forEach(function (r) {
        var t = A.data.byId[r.target];
        if (!t) return;
        rows.push('<tr>' +
          '<td><a href="#/atlas/s/' + encodeURIComponent(s.id) + '">' + u.esc(s.name.zh) + '</a></td>' +
          '<td>' + u.esc((T.index.relation[r.type] || {}).label || r.type) + '</td>' +
          '<td><a href="#/atlas/s/' + encodeURIComponent(t.id) + '">' + u.esc(t.name.zh) + '</a></td>' +
        '</tr>');
      });
    });
    tbody.innerHTML = rows.join("");
  }

  function render() {
    if (!canvas) return;
    ensureSize();
    renderRelationToggles();
    renderLegend();
    renderTable();
    draw();
  }

  function init() {
    canvas = u.qs("#graph-canvas");
    if (!canvas) return;
    shell = u.qs(".graph-shell");
    tooltip = u.qs("#graph-tooltip");
    ctx = canvas.getContext("2d");
    build();
    render();
    global.addEventListener("resize", u.debounce(function () {
      ensureSize();
      fit();
    }, 180));

    canvas.addEventListener("mousemove", function (e) {
      if (dragging) {
        var p = toWorld(e.clientX, e.clientY);
        dragging.node.x = p.x;
        dragging.node.y = p.y;
        dragging.node.fixed = true;
        dragMoved = true;
        draw();
        return;
      }
      if (panning) {
        view.tx = panning.tx + (e.clientX - panning.x);
        view.ty = panning.ty + (e.clientY - panning.y);
        if (Math.abs(e.clientX - panning.x) + Math.abs(e.clientY - panning.y) > 4) dragMoved = true;
        draw();
        return;
      }
      var node = hitTest(e.clientX, e.clientY);
      if (node !== hovered) {
        hovered = node;
        canvas.style.cursor = node ? "pointer" : "grab";
        draw();
      }
      if (node) showTip(node, e.clientX, e.clientY);
      else hideTip();
    });

    canvas.addEventListener("mousedown", function (e) {
      dragMoved = false;
      var node = hitTest(e.clientX, e.clientY);
      if (node) {
        dragging = { node: node };
        canvas.classList.add("is-dragging");
      } else {
        panning = { x: e.clientX, y: e.clientY, tx: view.tx, ty: view.ty };
        canvas.classList.add("is-dragging");
      }
    });

    global.addEventListener("mouseup", function () {
      if (dragging && !dragMoved) {
        A.app.openStyle(dragging.node.id);
      }
      dragging = null;
      panning = null;
      canvas.classList.remove("is-dragging");
    });

    canvas.addEventListener("click", function (e) {
      if (dragMoved) return;
      var node = hitTest(e.clientX, e.clientY);
      if (node && !dragging) {
        // click handled on mouseup; prevent double open
      }
    });

    canvas.addEventListener("mouseleave", function () {
      hovered = null;
      hideTip();
      draw();
    });

    canvas.addEventListener("dblclick", function () {
      reset();
    });

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var rect = canvas.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      var wx = (mx - view.tx) / view.scale;
      var wy = (my - view.ty) / view.scale;
      var factor = Math.pow(1.0016, -e.deltaY);
      var next = u.clamp(view.scale * factor, 0.35, 4);
      view.scale = next;
      view.tx = mx - wx * next;
      view.ty = my - wy * next;
      draw();
    }, { passive: false });

    var box = u.qs("#relation-toggles");
    if (box) {
      box.addEventListener("change", function (e) {
        var t = e.target.getAttribute("data-type");
        if (!t) return;
        types[t] = e.target.checked;
        e.target.closest(".relation-toggle").classList.toggle("is-on", e.target.checked);
        draw();
      });
    }

    var relaxBtn = u.qs("#graph-relax");
    if (relaxBtn) relaxBtn.addEventListener("click", relax);
    var resetBtn = u.qs("#graph-reset");
    if (resetBtn) resetBtn.addEventListener("click", reset);
    var labelsBtn = u.qs("#graph-labels");
    if (labelsBtn) {
      labelsBtn.addEventListener("click", function () {
        labelsOn = !labelsOn;
        labelsBtn.setAttribute("aria-pressed", String(labelsOn));
        draw();
      });
    }
  }

  A.views = A.views || {};
  A.views.graph = { init: init, render: render, reset: reset };
})(window);
