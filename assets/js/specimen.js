/* 视觉样张引擎
   - image：本地馆藏图
   - svg：参数化构图，用于无授权图的近现代/当代/设计风格
   - web：同一套迷你站点骨架 + 不同 design tokens，展示“该风格的网站”
   所有程序样张都带明确标注，避免被误认为历史原作。 */

(function (global) {
  var A = global.ART_ATLAS;
  var esc = A.util.esc;

  function P(style, i, fallback) {
    var p = style.palette && style.palette.length ? style.palette : [];
    return p[i] || p[0] || fallback || "#222222";
  }

  function rng(seed) {
    var s = (Number(seed) || 1) >>> 0;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return (s % 100000) / 100000;
    };
  }

  function initials(style) {
    var en = (style.name.en || "").replace(/[^A-Za-z ]/g, "").trim();
    var words = en.split(/\s+/).filter(Boolean);
    if (!words.length) return "A";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function svg(inner, bg, alt) {
    return '<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(alt) + '">' +
      '<rect width="800" height="600" fill="' + bg + '"/>' + inner + "</svg>";
  }

  var RECIPES = {};

  RECIPES.bauhaus = function (s) {
    var p0 = P(s, 0, "#d23b2e"), p1 = P(s, 1, "#e8b21a"), p2 = P(s, 2, "#1f4f8b"),
        p3 = P(s, 3, "#f2efe6"), p4 = P(s, 4, "#1b1b1b");
    return svg(
      '<g>' +
        '<circle cx="248" cy="300" r="152" fill="' + p0 + '"/>' +
        '<rect x="472" y="126" width="214" height="214" fill="' + p1 + '"/>' +
        '<path d="M92 512 L332 512 L212 322 Z" fill="' + p2 + '"/>' +
        '<rect x="410" y="392" width="288" height="10" fill="' + p4 + '"/>' +
        '<rect x="410" y="416" width="190" height="10" fill="' + p4 + '"/>' +
        '<line x1="60" y1="70" x2="740" y2="70" stroke="' + p4 + '" stroke-width="1.2"/>' +
        '<text x="60" y="94" font-family="Helvetica,Arial,sans-serif" font-size="11" letter-spacing="3.4" fill="' + p4 + '">BAUHAUS · 1919</text>' +
        '<text x="410" y="492" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="2.2" fill="' + p4 + '">FORM FOLLOWS FUNCTION</text>' +
        '<line x1="60" y1="540" x2="740" y2="540" stroke="' + p4 + '" stroke-width="0.8" opacity=".35"/>' +
      "</g>", p3, "包豪斯几何构图的程序生成样张");
  };

  RECIPES.deco = function (s) {
    var p0 = P(s, 0, "#c9a227"), p1 = P(s, 1, "#7d1f2a"), p2 = P(s, 2, "#e8d9b0"),
        p3 = P(s, 3, "#1a1a1a"), p4 = P(s, 4, "#0d0d0d");
    var rays = "";
    for (var i = 0; i < 28; i++) {
      var a = (-90 + i * (180 / 27)) * Math.PI / 180;
      rays += '<line x1="400" y1="560" x2="' + (400 + Math.cos(a) * 720) + '" y2="' + (560 + Math.sin(a) * 720) + '" stroke="' + p0 + '" stroke-width="2" opacity=".55"/>';
    }
    var steps = "";
    for (var j = 0; j < 6; j++) {
      var w = 250 - j * 34;
      steps += '<rect x="' + (400 - w / 2) + '" y="' + (300 + j * 28) + '" width="' + w + '" height="20" fill="' + (j % 2 ? p1 : p0) + '" opacity="' + (0.9 - j * 0.1) + '"/>';
    }
    return svg(
      rays + steps +
      '<path d="M300 300 L400 170 L500 300 Z" fill="' + p1 + '" stroke="' + p0 + '" stroke-width="2"/>' +
      '<circle cx="400" cy="250" r="52" fill="none" stroke="' + p2 + '" stroke-width="2"/>' +
      '<circle cx="400" cy="250" r="64" fill="none" stroke="' + p0 + '" stroke-width="0.8" opacity=".6"/>' +
      '<rect x="60" y="58" width="680" height="1" fill="' + p0 + '" opacity=".7"/>' +
      '<text x="60" y="86" font-family="Georgia,serif" font-size="12" letter-spacing="4.5" fill="' + p2 + '">ART DECO · 1925</text>' +
      '<text x="60" y="548" font-family="Georgia,serif" font-size="9" letter-spacing="3" fill="' + p2 + '" opacity=".7">LUXE · GEOMETRY · SPEED</text>',
      p3, "装饰艺术放射几何构图的程序生成样张");
  };

  RECIPES.organic = function (s) {
    var p0 = P(s, 0, "#4f6b4a"), p1 = P(s, 1, "#b06a4a"), p2 = P(s, 2, "#c9a86a"),
        p3 = P(s, 3, "#efe6d4"), p4 = P(s, 4, "#3a2b25");
    var r = rng(7);
    var stems = "", leaves = "";
    for (var i = 0; i < 7; i++) {
      var x = 90 + i * 105;
      var cx = x + (r() - 0.5) * 120;
      var cy = 200 + r() * 120;
      stems += '<path d="M' + x + ' 560 Q' + cx + ' ' + cy + ' ' + (x + (r() - 0.5) * 90) + ' 120" fill="none" stroke="' + p0 + '" stroke-width="3" opacity=".8"/>';
      for (var j = 0; j < 4; j++) {
        var ly = 180 + j * 82 + r() * 30;
        var lx = x + Math.sin(j) * 26;
        leaves += '<ellipse cx="' + lx + '" cy="' + ly + '" rx="16" ry="38" fill="' + (j % 2 ? p1 : p0) + '" opacity="' + (0.55 + r() * 0.3) + '" transform="rotate(' + (-30 + r() * 60) + ' ' + lx + ' ' + ly + ')"/>';
      }
    }
    var petals = "";
    for (var k = 0; k < 8; k++) {
      var ang = k * 45;
      petals += '<ellipse cx="400" cy="150" rx="18" ry="52" fill="' + p2 + '" opacity=".85" transform="rotate(' + ang + ' 400 190)"/>';
    }
    return svg(
      '<rect x="34" y="34" width="732" height="532" fill="none" stroke="' + p4 + '" stroke-width="1" opacity=".35"/>' +
      '<rect x="46" y="46" width="708" height="508" fill="none" stroke="' + p4 + '" stroke-width="0.6" opacity=".22"/>' +
      stems + leaves + petals +
      '<circle cx="400" cy="190" r="16" fill="' + p1 + '"/>' +
      '<text x="60" y="88" font-family="Georgia,serif" font-size="11" letter-spacing="4" fill="' + p4 + '" opacity=".75">ART NOUVEAU</text>' +
      '<text x="60" y="524" font-family="Georgia,serif" font-style="italic" font-size="13" fill="' + p4 + '" opacity=".65">la ligne est un être vivant</text>',
      p3, "新艺术运动有机曲线的程序生成样张");
  };

  RECIPES.psychedelic = function (s) {
    var p0 = P(s, 0, "#e4572e"), p1 = P(s, 1, "#f2c14e"), p2 = P(s, 2, "#5b8e7d"),
        p3 = P(s, 3, "#f7f0dc"), p4 = P(s, 4, "#2b1b3d");
    var cols = [p0, p1, p2, p3, p4];
    var bands = "";
    for (var k = 10; k >= 1; k--) {
      var r = k * 34;
      var d = "";
      for (var i = 0; i <= 72; i++) {
        var a = (i / 72) * Math.PI * 2;
        var wob = Math.sin(a * 6 + k * 0.7) * 12 + Math.sin(a * 3 - k) * 8;
        var rr = r + wob;
        var x = 400 + Math.cos(a) * rr;
        var y = 300 + Math.sin(a) * rr * 0.82;
        d += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
      }
      bands += '<path d="' + d + ' Z" fill="' + cols[k % cols.length] + '" opacity="' + (0.86 - k * 0.02) + '"/>';
    }
    return svg(
      bands +
      '<circle cx="400" cy="300" r="18" fill="' + p4 + '"/>' +
      '<text x="400" y="566" text-anchor="middle" font-family="Georgia,serif" font-size="12" letter-spacing="6" fill="' + p4 + '">EXPAND YOUR HEAD</text>',
      p4, "迷幻艺术波纹构图的程序生成样张");
  };

  RECIPES.pop = function (s) {
    var p0 = P(s, 0, "#ef3e36"), p1 = P(s, 1, "#ffd23f"), p2 = P(s, 2, "#3bceac"),
        p3 = P(s, 3, "#f7f3e8"), p4 = P(s, 4, "#111111");
    var uid = "pop" + (s.preview.seed || 1);
    return svg(
      '<defs><pattern id="' + uid + '" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.1" fill="' + p4 + '" opacity=".55"/></pattern></defs>' +
      '<rect x="60" y="70" width="330" height="220" fill="' + p1 + '"/>' +
      '<rect x="410" y="70" width="330" height="220" fill="' + p2 + '"/>' +
      '<rect x="60" y="310" width="330" height="220" fill="' + p0 + '"/>' +
      '<rect x="410" y="310" width="330" height="220" fill="' + p3 + '"/>' +
      '<rect x="60" y="70" width="330" height="220" fill="url(#' + uid + ')"/>' +
      '<rect x="410" y="310" width="330" height="220" fill="url(#' + uid + ')" opacity=".5"/>' +
      '<circle cx="225" cy="180" r="62" fill="' + p3 + '" stroke="' + p4 + '" stroke-width="4"/>' +
      '<path d="M470 250 L560 96 L650 250 Z" fill="' + p4 + '"/>' +
      '<rect x="130" y="390" width="190" height="86" fill="' + p3 + '" stroke="' + p4 + '" stroke-width="4"/>' +
      '<text x="225" y="452" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="34" font-weight="700" fill="' + p0 + '">WOW!</text>' +
      '<text x="575" y="470" text-anchor="middle" font-family="Georgia,serif" font-size="46" font-weight="700" fill="' + p4 + '">POP</text>' +
      '<line x1="60" y1="52" x2="740" y2="52" stroke="' + p4 + '" stroke-width="2"/>' +
      '<text x="60" y="42" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3" fill="' + p4 + '">CONSUMER CULTURE / 1962</text>',
      p3, "波普艺术网点与漫画框构图的程序生成样张");
  };

  RECIPES.neon = function (s) {
    var p0 = P(s, 0, "#ff2e88"), p1 = P(s, 1, "#00e5ff"), p2 = P(s, 2, "#7a5cff"),
        p3 = P(s, 3, "#0b0b1a"), p4 = P(s, 4, "#f5f2ff");
    var uid = "neon" + (s.preview.seed || 2);
    var grid = "";
    for (var i = 0; i <= 16; i++) {
      var x = 400 + (i - 8) * 72;
      grid += '<line x1="400" y1="360" x2="' + x + '" y2="600" stroke="' + p1 + '" stroke-width="1" opacity=".5"/>';
    }
    for (var j = 0; j < 9; j++) {
      var y = 360 + Math.pow(j / 8, 1.9) * 240;
      grid += '<line x1="0" y1="' + y + '" x2="800" y2="' + y + '" stroke="' + p1 + '" stroke-width="1" opacity="' + (0.16 + j * 0.05) + '"/>';
    }
    return svg(
      '<defs>' +
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p1 + '"/><stop offset="1" stop-color="' + p0 + '"/></linearGradient>' +
        '<filter id="' + uid + 'g"><feGaussianBlur stdDeviation="10"/></filter>' +
        '<pattern id="' + uid + 's" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".28"/></pattern>' +
      "</defs>" +
      '<circle cx="400" cy="270" r="128" fill="url(#' + uid + ')" opacity=".95"/>' +
      '<circle cx="400" cy="270" r="128" fill="url(#' + uid + ')" filter="url(#' + uid + 'g)" opacity=".5"/>' +
      '<g fill="' + p3 + '">' +
        '<rect x="250" y="248" width="300" height="9"/><rect x="250" y="274" width="300" height="9"/>' +
        '<rect x="250" y="300" width="300" height="9"/><rect x="250" y="326" width="300" height="9"/>' +
        '<rect x="250" y="352" width="300" height="9"/><rect x="250" y="378" width="300" height="9"/>' +
      "</g>" +
      grid +
      '<rect width="800" height="600" fill="url(#' + uid + 's)" opacity=".5"/>' +
      '<text x="60" y="70" font-family="Helvetica,Arial,sans-serif" font-size="11" letter-spacing="4" fill="' + p1 + '">NEON / AFTER DARK</text>' +
      '<text x="60" y="540" font-family="Helvetica,Arial,sans-serif" font-size="9" letter-spacing="3" fill="' + p4 + '" opacity=".7">SIGNAL · MEMORY · DESIRE</text>',
      p3, "霓虹网格与落日的程序生成样张");
  };

  RECIPES.pixel = function (s) {
    var p0 = P(s, 0, "#2b2d42"), p1 = P(s, 1, "#ef8354"), p2 = P(s, 2, "#4f5d75"),
        p3 = P(s, 3, "#b8c4d9"), p4 = P(s, 4, "#1a1a24");
    var cw = 50, ch = 50, cols = 16, rows = 12;
    var out = "";
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var top = y < 2;
        var hill = y > 5 - Math.round(Math.sin(x / 2.4) * 1.6);
        var col = top ? p3 : hill ? p2 : p0;
        if (y >= 9) col = p4;
        if (x === 11 && y === 3) col = p1;
        if (x === 4 && y === 1) col = p3;
        out += '<rect x="' + x * cw + '" y="' + y * ch + '" width="' + cw + '" height="' + ch + '" fill="' + col + '"/>';
      }
    }
    return svg(
      out +
      '<rect x="550" y="150" width="50" height="50" fill="' + p1 + '"/>' +
      '<rect x="550" y="200" width="50" height="50" fill="' + p1 + '" opacity=".7"/>' +
      '<rect x="100" y="400" width="50" height="50" fill="' + p4 + '"/>' +
      '<rect x="100" y="450" width="50" height="50" fill="' + p4 + '"/>' +
      '<text x="798" y="588" text-anchor="end" font-family="monospace" font-size="9" letter-spacing="2" fill="' + p3 + '" opacity=".8">8-BIT / 16×12</text>',
      p3, "像素风格风景的程序生成样张");
  };

  RECIPES.lowpoly = function (s) {
    var p0 = P(s, 0, "#3d5a80"), p1 = P(s, 1, "#98c1d9"), p2 = P(s, 2, "#e0fbfc"),
        p3 = P(s, 3, "#293241"), p4 = P(s, 4, "#ee6c4d");
    var r = rng(42);
    var pts = [];
    for (var i = 0; i <= 10; i++) {
      pts.push([i * 80, 380 + Math.sin(i * 1.3) * 90 + r() * 40]);
    }
    var tris = "";
    for (var k = 0; k < pts.length - 1; k++) {
      var a = pts[k], b = pts[k + 1];
      var apex = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 60 - r() * 90];
      tris += '<polygon points="' + a.join(",") + " " + b.join(",") + " " + apex.join(",") + '" fill="' + (k % 3 === 0 ? p0 : k % 3 === 1 ? p3 : p1) + '" opacity="' + (0.7 + r() * 0.3) + '"/>';
      tris += '<polygon points="' + a.join(",") + " " + apex.join(",") + " " + (a[0] + 40) + "," + (a[1] + 60) + '" fill="' + p2 + '" opacity="' + (0.1 + r() * 0.18) + '"/>';
    }
    return svg(
      '<defs><linearGradient id="lp' + (s.preview.seed || 3) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p2 + '"/><stop offset="1" stop-color="' + p4 + '"/></linearGradient></defs>' +
      '<rect width="800" height="600" fill="url(#lp' + (s.preview.seed || 3) + ')"/>' +
      '<circle cx="620" cy="150" r="58" fill="' + p4 + '" opacity=".9"/>' +
      tris +
      '<rect y="470" width="800" height="130" fill="' + p3 + '" opacity=".9"/>' +
      '<text x="60" y="70" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3.5" fill="' + p3 + '">LOW-POLY / TRIANGULATED</text>',
      p2, "低多边形山景的程序生成样张");
  };

  RECIPES.collage = function (s) {
    var p0 = P(s, 0, "#d94f3d"), p1 = P(s, 1, "#f2c14e"), p2 = P(s, 2, "#3b6ea5"),
        p3 = P(s, 3, "#e9e1cf"), p4 = P(s, 4, "#1c1a18");
    var r = rng(19);
    var scraps = "";
    var cols = [p0, p1, p2, p3, p4];
    for (var i = 0; i < 7; i++) {
      var x = 70 + r() * 480, y = 100 + r() * 340, w = 120 + r() * 220, h = 60 + r() * 160;
      scraps += '<g transform="rotate(' + (-18 + r() * 36) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + cols[i % cols.length] + '" opacity="' + (0.7 + r() * 0.25) + '"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + p4 + '" stroke-width="1" opacity=".35"/>' +
      "</g>";
    }
    return svg(
      scraps +
      '<circle cx="600" cy="250" r="86" fill="' + p1 + '"/>' +
      '<circle cx="600" cy="250" r="86" fill="none" stroke="' + p4 + '" stroke-width="2"/>' +
      '<text x="600" y="266" text-anchor="middle" font-family="Georgia,serif" font-size="40" font-weight="700" fill="' + p4 + '">DADA</text>' +
      '<rect x="90" y="470" width="420" height="3" fill="' + p4 + '"/>' +
      '<text x="90" y="502" font-family="Courier,monospace" font-size="13" letter-spacing="2" fill="' + p4 + '">CUT · PASTE · REFUSE</text>' +
      '<text x="700" y="560" text-anchor="end" font-family="Georgia,serif" font-style="italic" font-size="12" fill="' + p4 + '" opacity=".7">nº 7</text>',
      p3, "拼贴与文字碎片的程序生成样张");
  };

  RECIPES.colorfield = function (s) {
    var p0 = P(s, 0, "#8e3b46"), p1 = P(s, 1, "#d9a441"), p2 = P(s, 2, "#2e4a62"),
        p3 = P(s, 3, "#efe8d8"), p4 = P(s, 4, "#1c1a18");
    var uid = "cf" + (s.preview.seed || 4);
    return svg(
      '<defs><filter id="' + uid + '"><feGaussianBlur stdDeviation="16"/></filter></defs>' +
      '<rect x="80" y="90" width="640" height="140" fill="' + p3 + '"/>' +
      '<rect x="80" y="222" width="640" height="130" fill="' + p0 + '" opacity=".95" filter="url(#' + uid + ')"/>' +
      '<rect x="80" y="340" width="640" height="120" fill="' + p2 + '" opacity=".92" filter="url(#' + uid + ')"/>' +
      '<rect x="80" y="452" width="640" height="58" fill="' + p1 + '" opacity=".9" filter="url(#' + uid + ')"/>' +
      '<rect x="80" y="90" width="640" height="420" fill="none" stroke="' + p4 + '" stroke-width="1" opacity=".3"/>' +
      '<text x="80" y="552" font-family="Georgia,serif" font-size="10" letter-spacing="3" fill="' + p4 + '" opacity=".65">COLOR FIELD · NO. 4</text>',
      p3, "色域绘画横向色带的程序生成样张");
  };

  RECIPES.motif = function (s) {
    var p0 = P(s, 0, "#1f4f8b"), p1 = P(s, 1, "#c9a227"), p2 = P(s, 2, "#f0e6cf"),
        p3 = P(s, 3, "#7d1f2a"), p4 = P(s, 4, "#12303f");
    var uid = "mo" + (s.preview.seed || 5);
    return svg(
      '<defs><pattern id="' + uid + '" width="120" height="120" patternUnits="userSpaceOnUse">' +
        '<rect width="120" height="120" fill="' + p2 + '"/>' +
        '<path d="M60 8 L74 46 L112 60 L74 74 L60 112 L46 74 L8 60 L46 46 Z" fill="' + p0 + '" opacity=".92"/>' +
        '<path d="M60 28 L68 52 L92 60 L68 68 L60 92 L52 68 L28 60 L52 52 Z" fill="' + p1 + '"/>' +
        '<circle cx="60" cy="60" r="5" fill="' + p3 + '"/>' +
        '<path d="M0 0 L20 0 L0 20 Z M120 120 L100 120 L120 100 Z" fill="' + p4 + '" opacity=".55"/>' +
      "</pattern></defs>" +
      '<rect width="800" height="600" fill="url(#' + uid + ')"/>' +
      '<circle cx="400" cy="300" r="150" fill="' + p2 + '" opacity=".92" stroke="' + p0 + '" stroke-width="3"/>' +
      '<circle cx="400" cy="300" r="118" fill="none" stroke="' + p1 + '" stroke-width="1.5"/>' +
      '<path d="M400 210 L420 270 L480 290 L420 310 L400 370 L380 310 L320 290 L380 270 Z" fill="' + p3 + '"/>' +
      '<circle cx="400" cy="290" r="16" fill="' + p1 + '"/>' +
      '<text x="400" y="500" text-anchor="middle" font-family="Georgia,serif" font-size="10" letter-spacing="4" fill="' + p4 + '">PATTERN · REPETITION · INFINITY</text>',
      p2, "几何纹样与八角星的程序生成样张");
  };

  RECIPES.terminal = function (s) {
    var p0 = P(s, 0, "#7ce38b"), p1 = P(s, 1, "#ff5f56"), p2 = P(s, 2, "#ffbd2e"),
        p3 = P(s, 3, "#06120b"), p4 = P(s, 4, "#1f3b2a");
    var lines = [
      "$ open atlas --style",
      "  loading 150 records ...",
      "  indexing: name / period / region",
      "  relations: 3 edges",
      "  preview: compiled",
      "> render --output=screen",
      "  [ok] 60fps",
      "> _"
    ];
    var txt = "";
    lines.forEach(function (line, i) {
      txt += '<text x="78" y="' + (150 + i * 34) + '" font-family="Courier,monospace" font-size="14" fill="' + (i === 6 ? p2 : p0) + '" opacity="' + (0.55 + i * 0.05) + '">' + esc(line) + "</text>";
    });
    return svg(
      '<rect x="42" y="58" width="716" height="486" fill="none" stroke="' + p0 + '" stroke-width="1" opacity=".5"/>' +
      '<rect x="42" y="58" width="716" height="28" fill="' + p4 + '"/>' +
      '<circle cx="60" cy="72" r="4" fill="' + p1 + '"/><circle cx="74" cy="72" r="4" fill="' + p2 + '"/><circle cx="88" cy="72" r="4" fill="' + p0 + '"/>' +
      txt +
      '<rect x="78" y="430" width="9" height="17" fill="' + p0 + '"/>' +
      '<rect x="560" y="120" width="160" height="5" fill="' + p0 + '" opacity=".35"/>' +
      '<rect x="560" y="132" width="110" height="5" fill="' + p1 + '" opacity=".5"/>' +
      '<rect x="560" y="144" width="140" height="5" fill="' + p2 + '" opacity=".35"/>' +
      '<text x="740" y="528" text-anchor="end" font-family="Courier,monospace" font-size="9" fill="' + p0 + '" opacity=".6">SIGNAL / 56K</text>',
      p3, "终端与故障效果的程序生成样张");
  };

  RECIPES.render3d = function (s) {
    var p0 = P(s, 0, "#8f7cf0"), p1 = P(s, 1, "#f3a6c8"), p2 = P(s, 2, "#d8f2ff"),
        p3 = P(s, 3, "#1d1b2e"), p4 = P(s, 4, "#f7f5ff");
    var uid = "r3" + (s.preview.seed || 6);
    return svg(
      '<defs>' +
        '<radialGradient id="' + uid + '" cx="38%" cy="30%" r="72%"><stop offset="0" stop-color="' + p4 + '"/><stop offset=".45" stop-color="' + p1 + '"/><stop offset=".78" stop-color="' + p0 + '"/><stop offset="1" stop-color="' + p3 + '"/></radialGradient>' +
        '<linearGradient id="' + uid + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p0 + '"/><stop offset="1" stop-color="' + p1 + '"/></linearGradient>' +
        '<filter id="' + uid + 's"><feGaussianBlur stdDeviation="18"/></filter>' +
      "</defs>" +
      '<rect width="800" height="600" fill="url(#' + uid + 'b)" opacity=".35"/>' +
      '<ellipse cx="400" cy="470" rx="190" ry="34" fill="' + p3 + '" opacity=".35" filter="url(#' + uid + 's)"/>' +
      '<circle cx="400" cy="300" r="150" fill="url(#' + uid + ')"/>' +
      '<ellipse cx="352" cy="245" rx="42" ry="28" fill="#fff" opacity=".5" transform="rotate(-24 352 245)"/>' +
      '<circle cx="400" cy="300" r="150" fill="none" stroke="' + p4 + '" stroke-width="1" opacity=".4"/>' +
      '<text x="60" y="552" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3.4" fill="' + p4 + '">RENDER · MATERIAL · LIGHT</text>',
      p3, "三维渲染质感球体的程序生成样张");
  };

  RECIPES.type = function (s) {
    var p0 = P(s, 0, "#b23a2c"), p1 = P(s, 1, "#1f1f1f"), p2 = P(s, 2, "#efe8d8"),
        p3 = P(s, 3, "#f7f3ea"), p4 = P(s, 4, "#8a8174");
    var ini = initials(s);
    return svg(
      '<line x1="56" y1="56" x2="744" y2="56" stroke="' + p1 + '" stroke-width="2"/>' +
      '<line x1="56" y1="544" x2="744" y2="544" stroke="' + p1 + '" stroke-width="2"/>' +
      '<text x="52" y="490" font-family="Helvetica,Arial,sans-serif" font-size="390" font-weight="700" letter-spacing="-24" fill="' + p1 + '">' + esc(ini) + "</text>" +
      '<rect x="56" y="118" width="168" height="12" fill="' + p0 + '"/>' +
      '<text x="56" y="100" font-family="Helvetica,Arial,sans-serif" font-size="12" letter-spacing="4" fill="' + p1 + '">' + esc((s.name.en || "").toUpperCase()) + "</text>" +
      '<text x="744" y="100" text-anchor="end" font-family="Helvetica,Arial,sans-serif" font-size="11" letter-spacing="2" fill="' + p4 + '">' + esc(s.periodShort || "") + "</text>" +
      '<text x="56" y="576" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="2.6" fill="' + p4 + '">TYPOGRAPHY / GRID / HIERARCHY</text>',
      p3, "字体排印构图的程序生成样张");
  };

  RECIPES.construct = function (s) {
    var p0 = P(s, 0, "#c8392b"), p1 = P(s, 1, "#1c1c1c"), p2 = P(s, 2, "#e8dfc8"),
        p3 = P(s, 3, "#f2ece0"), p4 = P(s, 4, "#7d1f1a");
    return svg(
      '<polygon points="0,0 520,0 300,600 0,600" fill="' + p0 + '"/>' +
      '<rect x="520" y="0" width="280" height="600" fill="' + p1 + '"/>' +
      '<circle cx="600" cy="210" r="118" fill="' + p2 + '"/>' +
      '<rect x="120" y="120" width="330" height="14" fill="' + p2 + '"/>' +
      '<rect x="120" y="154" width="220" height="14" fill="' + p2 + '"/>' +
      '<text x="120" y="330" font-family="Helvetica,Arial,sans-serif" font-size="112" font-weight="700" fill="' + p2 + '" letter-spacing="-6">01</text>' +
      '<text x="120" y="392" font-family="Helvetica,Arial,sans-serif" font-size="13" letter-spacing="5" fill="' + p2 + '">CONSTRUCT / 1920</text>' +
      '<rect x="120" y="470" width="250" height="3" fill="' + p2 + '"/>' +
      '<text x="120" y="500" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3" fill="' + p2 + '" opacity=".8">ART INTO LIFE</text>' +
      '<text x="600" y="520" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="4" fill="' + p2 + '" opacity=".65">PRODUCTION</text>',
      p3, "构成主义斜向几何的程序生成样张");
  };

  RECIPES.abstract = function (s) {
    var p0 = P(s, 0, "#1b1b1b"), p1 = P(s, 1, "#b23a2c"), p2 = P(s, 2, "#2e4a62"),
        p3 = P(s, 3, "#e9e0cd"), p4 = P(s, 4, "#c9a227");
    var r = rng(31);
    var strokes = "";
    var cols = [p0, p1, p2, p4];
    for (var i = 0; i < 9; i++) {
      var x1 = 60 + r() * 680, y1 = 90 + r() * 420;
      var x2 = 60 + r() * 680, y2 = 90 + r() * 420;
      var cx = 60 + r() * 680, cy = 90 + r() * 420;
      strokes += '<path d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + cols[i % cols.length] + '" stroke-width="' + (22 + r() * 46) + '" stroke-linecap="round" opacity="' + (0.45 + r() * 0.45) + '"/>';
    }
    for (var j = 0; j < 22; j++) {
      strokes += '<circle cx="' + (60 + r() * 680) + '" cy="' + (90 + r() * 420) + '" r="' + (1.5 + r() * 5) + '" fill="' + cols[j % cols.length] + '" opacity="' + (0.3 + r() * 0.6) + '"/>';
    }
    return svg(
      strokes +
      '<text x="60" y="560" font-family="Georgia,serif" font-size="10" letter-spacing="3" fill="' + p0 + '" opacity=".6">ACTION · GESTURE · FIELD</text>',
      p3, "抽象表现主义笔触的程序生成样张");
  };

  RECIPES.minimal = function (s) {
    var p0 = P(s, 0, "#1b1b1b"), p1 = P(s, 1, "#b23a2c"), p2 = P(s, 2, "#d8d0bf"),
        p3 = P(s, 3, "#f5f1e8"), p4 = P(s, 4, "#8a8174");
    return svg(
      '<rect x="470" y="110" width="200" height="200" fill="' + p0 + '"/>' +
      '<line x1="90" y1="110" x2="90" y2="490" stroke="' + p0 + '" stroke-width="1"/>' +
      '<line x1="90" y1="490" x2="700" y2="490" stroke="' + p0 + '" stroke-width="1"/>' +
      '<rect x="90" y="110" width="9" height="9" fill="' + p1 + '"/>' +
      '<text x="90" y="78" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3.4" fill="' + p0 + '">MINIMAL / LESS</text>' +
      '<text x="90" y="536" font-family="Helvetica,Arial,sans-serif" font-size="9" letter-spacing="2.6" fill="' + p4 + '">ONE SQUARE · ONE LINE · ONE ACCENT</text>',
      p3, "极简主义几何构图的程序生成样张");
  };

  RECIPES.surreal = function (s) {
    var p0 = P(s, 0, "#d9a441"), p1 = P(s, 1, "#2e4a62"), p2 = P(s, 2, "#efe8d8"),
        p3 = P(s, 3, "#a9b8b0"), p4 = P(s, 4, "#1c1a18");
    var uid = "su" + (s.preview.seed || 8);
    return svg(
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + p3 + '"/><stop offset="1" stop-color="' + p2 + '"/></linearGradient></defs>' +
      '<rect width="800" height="380" fill="url(#' + uid + ')"/>' +
      '<rect y="380" width="800" height="220" fill="' + p0 + '"/>' +
      '<line x1="0" y1="380" x2="800" y2="380" stroke="' + p4 + '" stroke-width="1.5"/>' +
      '<path d="M520 380 L520 170 A90 90 0 0 1 700 170 L700 380" fill="none" stroke="' + p4 + '" stroke-width="2"/>' +
      '<path d="M520 380 L520 170 A90 90 0 0 1 700 170 L700 380" fill="' + p1 + '" opacity=".12"/>' +
      '<ellipse cx="390" cy="300" rx="46" ry="46" fill="' + p1 + '"/>' +
      '<ellipse cx="390" cy="346" rx="54" ry="10" fill="' + p4 + '" opacity=".22"/>' +
      '<polygon points="390,346 500,380 280,380" fill="' + p4 + '" opacity=".18"/>' +
      '<line x1="0" y1="470" x2="800" y2="470" stroke="' + p4 + '" stroke-width="0.7" opacity=".35"/>' +
      '<text x="60" y="560" font-family="Georgia,serif" font-size="11" letter-spacing="3" fill="' + p4 + '">METAPHYSICAL SPACE / 1914</text>',
      p2, "形而上绘画空间构图的程序生成样张");
  };

  RECIPES.sacred = function (s) {
    var p0 = P(s, 0, "#c9a227"), p1 = P(s, 1, "#1f3a5f"), p2 = P(s, 2, "#7d1f2a"),
        p3 = P(s, 3, "#efe0b8"), p4 = P(s, 4, "#3a2b25");
    var border = "";
    for (var i = 0; i < 22; i++) {
      border += '<circle cx="' + (40 + i * 34) + '" cy="34" r="4" fill="' + p1 + '" opacity=".6"/>';
      border += '<circle cx="' + (40 + i * 34) + '" cy="566" r="4" fill="' + p1 + '" opacity=".6"/>';
    }
    return svg(
      '<rect x="24" y="24" width="752" height="552" fill="none" stroke="' + p1 + '" stroke-width="2"/>' +
      '<rect x="34" y="34" width="732" height="532" fill="none" stroke="' + p0 + '" stroke-width="1"/>' +
      border +
      '<path d="M250 500 L250 240 A150 150 0 0 1 550 240 L550 500 Z" fill="' + p1 + '" opacity=".92"/>' +
      '<path d="M290 500 L290 250 A110 110 0 0 1 510 250 L510 500 Z" fill="' + p0 + '" opacity=".9"/>' +
      '<circle cx="400" cy="260" r="62" fill="' + p3 + '"/>' +
      '<circle cx="400" cy="260" r="52" fill="none" stroke="' + p2 + '" stroke-width="2"/>' +
      '<path d="M400 214 L414 246 L448 260 L414 274 L400 306 L386 274 L352 260 L386 246 Z" fill="' + p2 + '"/>' +
      '<rect x="360" y="400" width="80" height="100" fill="' + p2 + '" opacity=".9"/>' +
      '<text x="400" y="546" text-anchor="middle" font-family="Georgia,serif" font-size="10" letter-spacing="5" fill="' + p1 + '">GOLD · LIGHT · ETERNITY</text>',
      p3, "宗教图像拱形与金地的程序生成样张");
  };

  RECIPES.textile = function (s) {
    var p0 = P(s, 0, "#c8392b"), p1 = P(s, 1, "#1f4f8b"), p2 = P(s, 2, "#e8b21a"),
        p3 = P(s, 3, "#f2ece0"), p4 = P(s, 4, "#1b1b1b");
    var stripes = "";
    for (var i = 0; i < 13; i++) {
      stripes += '<rect x="' + (i * 62) + '" y="0" width="31" height="600" fill="' + (i % 3 === 0 ? p0 : i % 3 === 1 ? p1 : p2) + '" opacity=".9"/>';
    }
    var zig = "";
    for (var j = 0; j < 2; j++) {
      var y = 170 + j * 260;
      var d = "M0 " + y;
      for (var k = 0; k <= 16; k++) {
        d += " L" + (k * 50) + " " + (y + (k % 2 ? -34 : 34));
      }
      zig += '<path d="' + d + '" fill="none" stroke="' + p4 + '" stroke-width="9" opacity=".85"/>';
      zig += '<path d="' + d + '" fill="none" stroke="' + p3 + '" stroke-width="3" opacity=".8" transform="translate(0,6)"/>';
    }
    var diamonds = "";
    for (var m = 0; m < 7; m++) {
      var cx = 80 + m * 110, cy = 300;
      diamonds += '<path d="M' + cx + ' ' + (cy - 46) + ' L' + (cx + 30) + ' ' + cy + ' L' + cx + ' ' + (cy + 46) + ' L' + (cx - 30) + ' ' + cy + ' Z" fill="' + p3 + '" stroke="' + p4 + '" stroke-width="2"/>';
    }
    return svg(
      stripes + zig + diamonds +
      '<rect x="0" y="0" width="800" height="600" fill="none" stroke="' + p4 + '" stroke-width="10" opacity=".9"/>' +
      '<text x="60" y="560" font-family="Georgia,serif" font-size="10" letter-spacing="3" fill="' + p3 + '" style="mix-blend-mode:difference">WEAVE · RHYTHM · IDENTITY</text>',
      p3, "织物条纹与菱形纹样的程序生成样张");
  };

  RECIPES.cinema = function (s) {
    var p0 = P(s, 0, "#e8dfc8"), p1 = P(s, 1, "#b23a2c"), p2 = P(s, 2, "#2e4a62"),
        p3 = P(s, 3, "#0b0b0b"), p4 = P(s, 4, "#3a3a3a");
    var blinds = "";
    for (var i = 0; i < 9; i++) {
      blinds += '<rect x="0" y="' + (70 + i * 34) + '" width="800" height="12" fill="' + p0 + '" opacity="' + (0.16 + i * 0.012) + '"/>';
    }
    return svg(
      '<rect y="0" width="800" height="70" fill="#000"/>' +
      '<rect y="530" width="800" height="70" fill="#000"/>' +
      blinds +
      '<rect x="0" y="0" width="330" height="600" fill="' + p3 + '" opacity=".92"/>' +
      '<path d="M330 600 L330 330 Q400 300 470 330 L470 600 Z" fill="#000" opacity=".85"/>' +
      '<circle cx="400" cy="300" r="26" fill="' + p0 + '" opacity=".12"/>' +
      '<rect x="60" y="120" width="6" height="340" fill="' + p1 + '"/>' +
      '<text x="86" y="150" font-family="Georgia,serif" font-size="12" letter-spacing="5" fill="' + p0 + '">FILM NOIR</text>' +
      '<text x="86" y="180" font-family="Georgia,serif" font-style="italic" font-size="11" fill="' + p0 + '" opacity=".6">the city at night</text>' +
      '<text x="86" y="500" font-family="Courier,monospace" font-size="9" letter-spacing="2" fill="' + p0 + '" opacity=".5">35MM · B&amp;W · 1948</text>' +
      '<rect x="86" y="460" width="120" height="1" fill="' + p0 + '" opacity=".4"/>',
      p3, "黑色电影明暗与百叶窗光线的程序生成样张");
  };

  RECIPES.typology = function (s) {
    var p0 = P(s, 0, "#eceae4"), p1 = P(s, 1, "#b9b7b0"), p2 = P(s, 2, "#6f6d67"),
        p3 = P(s, 3, "#2a2926"), p4 = P(s, 4, "#8f8d86");
    var r = rng(s.seed || 11);
    var kinds = ["tower", "sphere", "silo", "frame", "drum"];
    var cells = "";

    function structure(kind, cx, base, w, h, tone) {
      var g = "";
      if (kind === "tower") {
        g += '<rect x="' + (cx - w * 0.2) + '" y="' + (base - h) + '" width="' + w * 0.4 + '" height="' + h * 0.62 + '" fill="' + tone + '"/>';
        g += '<rect x="' + (cx - w * 0.28) + '" y="' + (base - h * 0.42) + '" width="' + w * 0.56 + '" height="' + h * 0.08 + '" fill="' + p3 + '" opacity=".55"/>';
        g += '<path d="M' + (cx - w * 0.3) + ' ' + base + ' L' + (cx - w * 0.12) + ' ' + (base - h * 0.4) + ' M' + (cx + w * 0.3) + ' ' + base + ' L' + (cx + w * 0.12) + ' ' + (base - h * 0.4) + '" stroke="' + tone + '" stroke-width="' + Math.max(2, w * 0.035) + '"/>';
      } else if (kind === "sphere") {
        g += '<circle cx="' + cx + '" cy="' + (base - h * 0.62) + '" r="' + w * 0.3 + '" fill="' + tone + '"/>';
        g += '<path d="M' + (cx - w * 0.24) + ' ' + base + ' L' + (cx - w * 0.16) + ' ' + (base - h * 0.5) + ' M' + (cx + w * 0.24) + ' ' + base + ' L' + (cx + w * 0.16) + ' ' + (base - h * 0.5) + '" stroke="' + tone + '" stroke-width="' + Math.max(2, w * 0.04) + '"/>';
      } else if (kind === "silo") {
        g += '<rect x="' + (cx - w * 0.26) + '" y="' + (base - h * 0.9) + '" width="' + w * 0.52 + '" height="' + h * 0.9 + '" fill="' + tone + '"/>';
        for (var i = 1; i < 5; i++) {
          g += '<line x1="' + (cx - w * 0.26) + '" y1="' + (base - h * 0.9 + i * h * 0.16) + '" x2="' + (cx + w * 0.26) + '" y2="' + (base - h * 0.9 + i * h * 0.16) + '" stroke="' + p0 + '" stroke-width="1" opacity=".35"/>';
        }
      } else if (kind === "frame") {
        var top = base - h;
        g += '<path d="M' + (cx - w * 0.3) + ' ' + base + ' L' + (cx - w * 0.1) + ' ' + top + ' L' + (cx + w * 0.1) + ' ' + top + ' L' + (cx + w * 0.3) + ' ' + base + '" fill="none" stroke="' + tone + '" stroke-width="' + Math.max(2, w * 0.03) + '"/>';
        for (var j = 1; j < 4; j++) {
          var yy = base - h * (j / 4);
          var spread = w * (0.3 - 0.05 * j);
          g += '<line x1="' + (cx - spread) + '" y1="' + yy + '" x2="' + (cx + spread) + '" y2="' + yy + '" stroke="' + tone + '" stroke-width="1.4" opacity=".8"/>';
        }
      } else {
        g += '<ellipse cx="' + cx + '" cy="' + (base - h * 0.78) + '" rx="' + w * 0.3 + '" ry="' + h * 0.07 + '" fill="' + tone + '"/>';
        g += '<rect x="' + (cx - w * 0.3) + '" y="' + (base - h * 0.78) + '" width="' + w * 0.6 + '" height="' + h * 0.66 + '" fill="' + tone + '"/>';
        g += '<rect x="' + (cx - w * 0.3) + '" y="' + (base - h * 0.12) + '" width="' + w * 0.6 + '" height="' + h * 0.12 + '" fill="' + p3 + '" opacity=".4"/>';
      }
      return g;
    }

    for (var i = 0; i < 9; i++) {
      var col = i % 3, row = Math.floor(i / 3);
      var x = 64 + col * 226, y = 58 + row * 168;
      var kind = kinds[Math.floor(r() * kinds.length)];
      var bh = 54 + Math.floor(r() * 26);
      var tone = i % 3 === 1 ? p2 : (i % 4 === 0 ? p1 : p4);
      cells += '<rect x="' + x + '" y="' + y + '" width="208" height="146" fill="' + p0 + '"/>';
      cells += '<rect x="' + x + '" y="' + y + '" width="208" height="146" fill="none" stroke="' + p3 + '" stroke-width=".6" opacity=".18"/>';
      cells += structure(kind, x + 104, y + 126, 148, bh + 34, tone);
      cells += '<line x1="' + (x + 8) + '" y1="' + (y + 126) + '" x2="' + (x + 200) + '" y2="' + (y + 126) + '" stroke="' + p3 + '" stroke-width=".5" opacity=".3"/>';
      cells += '<text x="' + (x + 8) + '" y="' + (y + 140) + '" font-family="Courier,monospace" font-size="7.5" letter-spacing="1.2" fill="' + p3 + '" opacity=".55">' +
        ("0" + (i + 1)) + " · " + kind.toUpperCase() + "</text>";
    }

    return svg(
      cells +
      '<text x="64" y="40" font-family="Courier,monospace" font-size="9" letter-spacing="3" fill="' + p3 + '" opacity=".6">TYPOLOGY · SERIAL COMPARISON · B/W</text>' +
      '<text x="742" y="566" text-anchor="end" font-family="Courier,monospace" font-size="8" letter-spacing="2" fill="' + p3 + '" opacity=".45">9 OBJECTS / EQUAL FRAME / EQUAL LIGHT</text>',
      p0, "类型学序列：等距等光拍摄的工业构筑物网格样张");
  };

  RECIPES.editorial = function (s) {
    var p0 = P(s, 0, "#b23a2c"), p1 = P(s, 1, "#1b1b1b"), p2 = P(s, 2, "#efe8d8"),
        p3 = P(s, 3, "#f7f3ea"), p4 = P(s, 4, "#8a8174");
    return svg(
      '<line x1="60" y1="60" x2="740" y2="60" stroke="' + p1 + '" stroke-width="1"/>' +
      '<text x="60" y="92" font-family="Georgia,serif" font-size="10" letter-spacing="4" fill="' + p1 + '">' + esc((s.name.en || "").toUpperCase()) + "</text>" +
      '<text x="740" y="92" text-anchor="end" font-family="Georgia,serif" font-size="10" letter-spacing="2" fill="' + p4 + '">' + esc(s.periodShort || "") + "</text>" +
      '<text x="60" y="230" font-family="Georgia,serif" font-size="76" fill="' + p1 + '">' + esc(s.name.zh) + "</text>" +
      '<line x1="60" y1="262" x2="300" y2="262" stroke="' + p0 + '" stroke-width="4"/>' +
      '<text x="60" y="318" font-family="Georgia,serif" font-size="20" fill="' + p1 + '" opacity=".8">' + esc(s.name.en) + "</text>" +
      '<text x="60" y="370" font-family="Georgia,serif" font-size="12" fill="' + p4 + '">' + esc(s.summary.slice(0, 28)) + "</text>" +
      '<rect x="60" y="410" width="680" height="1" fill="' + p4 + '" opacity=".4"/>' +
      '<text x="60" y="446" font-family="Georgia,serif" font-size="11" fill="' + p4 + '">' + esc(s.traits[0] || "") + "</text>" +
      '<text x="60" y="472" font-family="Georgia,serif" font-size="11" fill="' + p4 + '">' + esc(s.traits[1] || "") + "</text>" +
      '<text x="60" y="498" font-family="Georgia,serif" font-size="11" fill="' + p4 + '">' + esc(s.traits[2] || "") + "</text>" +
      '<rect x="620" y="420" width="120" height="120" fill="' + p0 + '" opacity=".9"/>' +
      '<text x="740" y="566" text-anchor="end" font-family="Georgia,serif" font-size="9" letter-spacing="2" fill="' + p4 + '">CATALOGUE PLATE</text>',
      p3, "图录版式的程序生成样张");
  };

  /* ---------- 迷你网页样张 ---------- */
  var WEB = {
    swiss: {
      bg: "#f2f2ee", text: "#111111", chrome: "#e4e4de", accent: "#d0021b", accentText: "#ffffff",
      card: "#e7e7e1", radius: "0px", font: "Helvetica,Arial,sans-serif", weight: "700",
      tracking: "-0.05em", heroBg: "#f2f2ee", kicker: "International Typographic Style"
    },
    brutalist: {
      bg: "#e9e9e4", text: "#000000", chrome: "#d0d0c8", accent: "#0000ee", accentText: "#ffffff",
      card: "#ffffff", radius: "0px", font: "Courier New,monospace", weight: "700",
      tracking: "-0.04em", heroBg: "#e9e9e4", cardBorder: "1px solid #000", border: "2px solid #000",
      kicker: "Web Brutalism / Raw HTML"
    },
    glass: {
      bg: "linear-gradient(140deg,#1b2a5e,#6d3fa0 55%,#d66a8a)", text: "#ffffff", chrome: "rgba(255,255,255,.12)",
      accent: "rgba(255,255,255,.24)", accentText: "#ffffff", card: "rgba(255,255,255,.16)", radius: "14px",
      font: "Helvetica,Arial,sans-serif", weight: "600", tracking: "-0.03em", blur: "blur(9px)",
      cardBorder: "1px solid rgba(255,255,255,.35)", kicker: "Glassmorphism"
    },
    flat: {
      bg: "#2f80ed", text: "#ffffff", chrome: "#276fd0", accent: "#f2c94c", accentText: "#1b1b1b",
      card: "#56a0f5", radius: "4px", font: "Helvetica,Arial,sans-serif", weight: "700",
      tracking: "-0.03em", kicker: "Flat Design"
    },
    material: {
      bg: "#faf7ff", text: "#1d1b20", chrome: "#ece6f7", accent: "#6750a4", accentText: "#ffffff",
      card: "#ffffff", radius: "12px", font: "Roboto,Helvetica,Arial,sans-serif", weight: "600",
      tracking: "-0.02em", shadow: "0 6px 18px rgba(60,40,100,.18)", kicker: "Material Design"
    },
    skeuo: {
      bg: "linear-gradient(#e8dcc3,#d8c7a6)", text: "#3b2b1c", chrome: "#c9b48f", accent: "#5b7f4a",
      accentText: "#ffffff", card: "#f4ead4", radius: "8px", font: "Georgia,serif", weight: "700",
      tracking: "-0.02em", shadow: "inset 0 1px 0 #fff, 0 4px 10px rgba(70,50,20,.25)",
      cardBorder: "1px solid #b9a27a", kicker: "Skeuomorphism"
    },
    y2k: {
      bg: "linear-gradient(135deg,#dfe8ff,#f7d9ff 45%,#c9fff4)", text: "#241a4d", chrome: "#cfd8ff",
      accent: "#ff3fb4", accentText: "#ffffff", card: "rgba(255,255,255,.55)", radius: "18px",
      font: "Trebuchet MS,Arial,sans-serif", weight: "700", tracking: "-0.03em",
      shadow: "0 4px 14px rgba(120,80,200,.25)", cardBorder: "1px solid #ffffff", kicker: "Y2K / Chrome Future"
    },
    frutiger: {
      bg: "linear-gradient(#7ec8f0 0%,#bfe8f7 48%,#8fce6a 49%,#5da84a 100%)", text: "#123b2a",
      chrome: "rgba(255,255,255,.35)", accent: "#ffffff", accentText: "#1d5b8a", card: "rgba(255,255,255,.42)",
      radius: "16px", font: "Segoe UI,Arial,sans-serif", weight: "600", tracking: "-0.02em",
      shadow: "0 8px 20px rgba(20,80,60,.18), inset 0 1px 0 rgba(255,255,255,.8)",
      cardBorder: "1px solid rgba(255,255,255,.7)", kicker: "Frutiger Aero"
    },
    memphis: {
      bg: "#f6efdf", text: "#161616", chrome: "#eadfc6", accent: "#e63946", accentText: "#ffffff",
      card: "#ffd166", radius: "0px", font: "Helvetica,Arial,sans-serif", weight: "800",
      tracking: "-0.03em", cardBorder: "2px solid #161616", border: "2px solid #161616",
      kicker: "Memphis / 1981"
    },
    corporate: {
      bg: "#ffffff", text: "#1f2933", chrome: "#f2f4f7", accent: "#6c5ce7", accentText: "#ffffff",
      card: "#f1edff", radius: "16px", font: "Inter,Helvetica,Arial,sans-serif", weight: "600",
      tracking: "-0.02em", kicker: "Corporate Memphis"
    },
    apple: {
      bg: "#f5f5f7", text: "#1d1d1f", chrome: "#ffffff", accent: "#0071e3", accentText: "#ffffff",
      card: "#ffffff", radius: "14px", font: "-apple-system,'SF Pro Text','PingFang SC',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.02em", shadow: "0 4px 24px rgba(0,0,0,.08)",
      kicker: "Apple Human Interface"
    },
    fluent: {
      bg: "linear-gradient(140deg,#eef6fd,#e6eefb 60%,#f3f0fb)", text: "#1b1b1b", chrome: "rgba(255,255,255,.55)",
      accent: "#0078d4", accentText: "#ffffff", card: "rgba(255,255,255,.72)", radius: "8px",
      font: "'Segoe UI','PingFang SC',Helvetica,Arial,sans-serif", weight: "600", tracking: "-0.01em",
      shadow: "0 8px 16px rgba(0,0,0,.12)", cardBorder: "1px solid rgba(255,255,255,.8)",
      kicker: "Fluent Design System"
    },
    carbon: {
      bg: "#ffffff", text: "#161616", chrome: "#f4f4f4", accent: "#0f62fe", accentText: "#ffffff",
      card: "#f4f4f4", radius: "0px", font: "'IBM Plex Sans','Segoe UI',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "0em", cardBorder: "1px solid #e0e0e0", kicker: "IBM Carbon"
    },
    spectrum: {
      bg: "#ffffff", text: "#2c2c2c", chrome: "#f5f5f5", accent: "#1473e6", accentText: "#ffffff",
      card: "#f5f5f5", radius: "4px", font: "'Adobe Clean','Segoe UI',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.01em", cardBorder: "1px solid #e1e1e1", kicker: "Adobe Spectrum"
    },
    primer: {
      bg: "#ffffff", text: "#1f2328", chrome: "#f6f8fa", accent: "#0969da", accentText: "#ffffff",
      card: "#f6f8fa", radius: "6px", font: "-apple-system,'Segoe UI','PingFang SC',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.01em", cardBorder: "1px solid #d0d7de", kicker: "GitHub Primer"
    },
    polaris: {
      bg: "#f6f6f7", text: "#202223", chrome: "#ffffff", accent: "#008060", accentText: "#ffffff",
      card: "#ffffff", radius: "8px", font: "'Inter','PingFang SC',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.01em", shadow: "0 2px 6px rgba(0,0,0,.08)",
      cardBorder: "1px solid #e1e3e5", kicker: "Shopify Polaris"
    },
    ant: {
      bg: "#ffffff", text: "#1f1f1f", chrome: "#fafafa", accent: "#1677ff", accentText: "#ffffff",
      card: "#ffffff", radius: "6px", font: "'PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.01em", shadow: "0 1px 2px rgba(0,0,0,.06)",
      cardBorder: "1px solid #f0f0f0", kicker: "Ant Design"
    },
    tdesign: {
      bg: "#ffffff", text: "#000000", chrome: "#f3f3f3", accent: "#0052d9", accentText: "#ffffff",
      card: "#f3f3f3", radius: "3px", font: "'PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "0em", cardBorder: "1px solid #e7e7e7", kicker: "Tencent TDesign"
    },
    arco: {
      bg: "#ffffff", text: "#1d2129", chrome: "#f7f8fa", accent: "#165dff", accentText: "#ffffff",
      card: "#f7f8fa", radius: "2px", font: "'PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "0em", cardBorder: "1px solid #e5e6eb", kicker: "Arco Design"
    },
    oneui: {
      bg: "#f2f2f7", text: "#000000", chrome: "#ffffff", accent: "#0381fe", accentText: "#ffffff",
      card: "#ffffff", radius: "24px", font: "'Samsung One UI Sans','PingFang SC',Helvetica,Arial,sans-serif",
      weight: "600", tracking: "-0.01em", shadow: "0 6px 18px rgba(0,0,0,.08)", kicker: "Samsung One UI"
    }
  };

  var WEB_ORDER = ["swiss", "brutalist", "glass", "flat", "material", "skeuo", "y2k", "frutiger", "memphis", "corporate",
    "apple", "fluent", "carbon", "spectrum", "primer", "polaris", "ant", "tdesign", "arco", "oneui"];

  function webStyle(t) {
    return [
      "--mw-bg:" + t.bg,
      "--mw-text:" + t.text,
      "--mw-chrome:" + t.chrome,
      "--mw-accent:" + t.accent,
      "--mw-accent-text:" + t.accentText,
      "--mw-card:" + t.card,
      "--mw-radius:" + (t.radius || "2px"),
      "--mw-font:" + (t.font || "Helvetica,Arial,sans-serif"),
      "--mw-weight:" + (t.weight || "700"),
      "--mw-tracking:" + (t.tracking || "-0.03em"),
      "--mw-shadow:" + (t.shadow || "none"),
      "--mw-card-border:" + (t.cardBorder || "0"),
      "--mw-border:" + (t.border || "0"),
      "--mw-blur:" + (t.blur || "none"),
      "--mw-hero-bg:" + (t.heroBg || "transparent")
    ].join(";");
  }

  function webHTML(style, opts) {
    var recipe = (style.preview && style.preview.recipe) || "swiss";
    var t = WEB[recipe] || WEB.swiss;
    var TITLES = {
      swiss: "Form follows function.",
      brutalist: "This is a website.",
      glass: "Light through layers.",
      flat: "Simple. Clear. Bold.",
      material: "Surface and depth.",
      skeuo: "A familiar object.",
      y2k: "Welcome to 2001.",
      frutiger: "A softer future.",
      memphis: "No rules, just play.",
      corporate: "Design for everyone.",
      apple: "It just works.",
      fluent: "Light, depth, motion.",
      carbon: "Built for complex work.",
      spectrum: "The canvas comes first.",
      primer: "Code is the interface.",
      polaris: "Run your business.",
      ant: "确定、自然、有意义。",
      tdesign: "One system, every screen.",
      arco: "开箱即用。",
      oneui: "Reach every corner."
    };
    var title = TITLES[recipe] || TITLES.corporate;
    var dark = recipe === "glass" || recipe === "brutalist" ? "" : "";
    return '<div class="miniweb ' + dark + '" style="' + webStyle(t) + '" aria-hidden="true">' +
      '<div class="miniweb-bar"><i></i><i></i><i></i></div>' +
      '<div class="miniweb-nav"><span class="miniweb-logo">ATLAS</span><span class="miniweb-links"><span>Index</span><span>Archive</span><span>Info</span></span></div>' +
      '<div class="miniweb-hero">' +
        '<span class="miniweb-kicker">' + esc(t.kicker) + '</span>' +
        '<div class="miniweb-h">' + esc(title) + '</div>' +
        '<p class="miniweb-p">A specimen interface built from this style&rsquo;s visual grammar.</p>' +
        '<span class="miniweb-cta">Explore</span>' +
      '</div>' +
      '<div class="miniweb-cards"><i class="miniweb-card"></i><i class="miniweb-card"></i><i class="miniweb-card"></i></div>' +
    '</div>';
  }

  function imageHTML(style, opts) {
    var p = style.preview || {};
    var eager = opts && opts.eager;
    return '<img src="' + esc(p.src) + '" alt="' + esc(p.alt || style.name.zh) + '" width="800" height="600" ' +
      'loading="' + (eager ? "eager" : "lazy") + '" decoding="async" ' +
      'data-fallback="' + esc(style.id) + '" onerror="window.ART_ATLAS.specimen.fallback(this)">';
  }

  function render(style, opts) {
    var p = style.preview || {};
    if (p.kind === "image") return imageHTML(style, opts);
    if (p.kind === "web") return webHTML(style, opts);
    var fn = RECIPES[p.recipe] || RECIPES.minimal;
    return fn(style, opts);
  }

  function fallback(img) {
    var id = img.getAttribute("data-fallback");
    var style = A.data && A.data.byId[id];
    var host = img.parentNode;
    if (!host) return;
    var colors = style && style.palette && style.palette.length ? style.palette : ["#d8d0bf", "#8a8174", "#5c554a"];
    var label = style ? style.name.zh : "图像缺失";
    host.innerHTML = '<div class="img-fallback" style="background:linear-gradient(135deg,' +
      colors[0] + " 0%," + (colors[1] || colors[0]) + " 55%," + (colors[2] || colors[0]) + ' 100%)">' +
      '<span>' + esc(label) + '</span><small>图像未载入</small></div>';
  }

  function note(style) {
    var p = style.preview || {};
    if (p.kind === "image") return "";
    return '<span class="preview-note">程序生成样张</span>';
  }

  A.specimen = {
    render: render,
    fallback: fallback,
    note: note,
    recipes: RECIPES,
    webRecipes: WEB,
    webOrder: WEB_ORDER
  };
})(window);
