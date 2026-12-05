/* 可访问性审计
   WCAG 2.1 对比度计算、AA/AAA 分级与「最小改动」达标色建议。
   零依赖，纯函数；输入是 uipreview.tokens() 的结果。 */

(function (global) {
  var A = global.ART_ATLAS;

  function hex2rgb(hex) {
    var h = String(hex || "#888888").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (!isFinite(n) || h.length !== 6) return { r: 136, g: 136, b: 136 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgb2hex(c) {
    var f = function (v) {
      var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
      return s.length === 1 ? "0" + s : s;
    };
    return "#" + f(c.r) + f(c.g) + f(c.b);
  }

  function mix(a, b, t) {
    var x = hex2rgb(a), y = hex2rgb(b);
    return rgb2hex({
      r: x.r + (y.r - x.r) * t,
      g: x.g + (y.g - x.g) * t,
      b: x.b + (y.b - x.b) * t
    });
  }

  /* WCAG 相对亮度 */
  function luminance(hex) {
    var c = hex2rgb(hex);
    var f = function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  /* 对比度 1:1 ~ 21:1 */
  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    var hi = Math.max(x, y), lo = Math.min(x, y);
    return (hi + 0.05) / (lo + 0.05);
  }

  function grade(ratio, target) {
    var t = target || 4.5;
    if (ratio >= 7) return { level: "AAA", pass: true, tone: "good" };
    if (ratio >= t) return { level: "AA", pass: true, tone: "ok" };
    if (ratio >= 3) return { level: "仅大字", pass: t <= 3, tone: "warn" };
    return { level: "不达标", pass: false, tone: "bad" };
  }

  /* 沿前景色向黑 / 向白混合，二分找最小改动达标色 */
  function fix(fg, bg, target) {
    var t = target || 4.5;
    if (contrast(fg, bg) >= t) return null;
    var dirs = [
      { to: luminance(bg) > 0.18 ? "#000000" : "#ffffff", name: "加深" },
      { to: luminance(bg) > 0.18 ? "#ffffff" : "#000000", name: "提亮" }
    ];
    var best = null;
    dirs.forEach(function (d) {
      // 先粗扫，确定可达区间
      if (contrast(mix(fg, d.to, 1), bg) < t) return;
      var lo = 0, hi = 1;
      for (var i = 0; i < 18; i++) {
        var mid = (lo + hi) / 2;
        if (contrast(mix(fg, d.to, mid), bg) >= t) hi = mid;
        else lo = mid;
      }
      var color = mix(fg, d.to, Math.min(1, hi + 0.004));
      var ratio = contrast(color, bg);
      if (!best || hi < best.amount) best = { color: color, ratio: ratio, amount: hi, name: d.name };
    });
    return best;
  }

  /* 审计矩阵：只列「真实会用到」的前景 / 背景组合 */
  var PAIRS = [
    { fg: "ink", bg: "bg", label: "正文 / 页面底", target: 4.5 },
    { fg: "ink", bg: "surface", label: "正文 / 卡片表面", target: 4.5 },
    { fg: "muted", bg: "bg", label: "辅助文字 / 页面底", target: 4.5 },
    { fg: "muted", bg: "surface", label: "辅助文字 / 卡片表面", target: 4.5 },
    { fg: "accent", bg: "bg", label: "链接强调色 / 页面底", target: 4.5 },
    { fg: "accent", bg: "surface", label: "链接强调色 / 卡片表面", target: 4.5 },
    { fg: "accentInk", bg: "accent", label: "按钮文字 / 强调色", target: 4.5 },
    { fg: "line", bg: "bg", label: "控件边界 / 页面底", target: 3 },
    { fg: "line", bg: "surface", label: "控件边界 / 卡片表面", target: 3 }
  ];

  function audit(t) {
    return PAIRS.map(function (p) {
      var fg = t[p.fg], bg = t[p.bg];
      var ratio = contrast(fg, bg);
      var g = grade(ratio, p.target);
      var suggestion = g.pass ? null : fix(fg, bg, p.target);
      return {
        key: p.fg + "-" + p.bg,
        label: p.label,
        fgKey: p.fg, bgKey: p.bg,
        fg: fg, bg: bg,
        ratio: ratio,
        target: p.target,
        level: g.level,
        pass: g.pass,
        tone: g.tone,
        fix: suggestion
      };
    });
  }

  function summary(rows) {
    var fail = rows.filter(function (r) { return !r.pass; }).length;
    var aaa = rows.filter(function (r) { return r.ratio >= 7; }).length;
    return { total: rows.length, fail: fail, aaa: aaa, pass: rows.length - fail };
  }

  A.a11y = {
    hex2rgb: hex2rgb,
    rgb2hex: rgb2hex,
    mix: mix,
    luminance: luminance,
    contrast: contrast,
    grade: grade,
    fix: fix,
    audit: audit,
    summary: summary
  };
})(window);
