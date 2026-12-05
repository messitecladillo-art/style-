/* 风格光谱：把 217 条风格的色板铺成一条缓慢流动的色带，作为首屏氛围。
   纯 canvas、零依赖、零外链；系统开启「减少动态效果」时只画一帧静止图。 */

(function (global) {
  var A = global.ART_ATLAS;
  var BAR = 8;     // 每条色块宽度（px），细一些才像连续的光谱而不是柱状图
  var SPEED = 22;  // 横向流动速度（px/s），刻意慢

  function buildBand() {
    var band = [];
    (A.data.all || []).forEach(function (s) {
      var pal = s.palette || [];
      for (var i = 0; i < pal.length; i++) {
        band.push({ color: pal[i], pos: pal.length > 1 ? i / (pal.length - 1) : 0.5 });
      }
    });
    return band;
  }

  function mount(canvas) {
    if (!canvas || !canvas.getContext || !global.requestAnimationFrame) return null;
    var band = buildBand();
    if (!band.length) return null;

    var ctx = null, w = 0, h = 0, raf = 0, start = 0, visible = true;
    var mq = global.matchMedia ? global.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var reduce = !!(mq && mq.matches);
    var total = band.length * BAR;

    /* 浅色底上色彩更刺眼，压低不透明度 */
    function alpha() {
      return document.documentElement.getAttribute("data-theme") === "light" ? 0.5 : 0.86;
    }

    function measure() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(global.devicePixelRatio || 1, 2);
      var nw = Math.round(rect.width), nh = Math.round(rect.height);
      if (nw < 2 || nh < 2) { w = 0; h = 0; return false; }
      w = nw; h = nh;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    }

    function paint(ts) {
      if (!ctx || w < 2 || h < 2) return;
      if (!start) start = ts || 0;
      var t = ((ts || 0) - start) / 1000;
      var offset = (t * SPEED) % total;
      var first = Math.floor(offset / BAR);
      var shift = offset - first * BAR;
      var count = Math.ceil(w / BAR) + 2;

      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = alpha();
      for (var i = 0; i < count; i++) {
        var k = first + i;
        var item = band[k % band.length];
        /* 主波 + 次波构成平滑起伏的轮廓，色板位置只做轻微调制 —— 避免相邻色块高度跳变造成的杂乱 */
        var wave = 0.5 + 0.5 * Math.sin(k * 0.021 + t * 0.22);
        var wave2 = 0.5 + 0.5 * Math.sin(k * 0.083 - t * 0.31);
        var bh = h * (0.52 + 0.3 * wave + 0.12 * wave2 + 0.06 * (item.pos - 0.5));
        ctx.fillStyle = item.color;
        ctx.fillRect(i * BAR - shift, h - bh, BAR, bh);
      }
      ctx.globalAlpha = 1;
    }

    function loop(ts) {
      raf = 0;
      if (!visible) return;
      paint(ts);
      raf = global.requestAnimationFrame(loop);
    }

    function run() {
      if (reduce) { paint(0); return; }
      if (!raf && visible) raf = global.requestAnimationFrame(loop);
    }

    function stop() {
      if (raf) { global.cancelAnimationFrame(raf); raf = 0; }
    }

    /* 尺寸变化（含视图切换导致的显示 / 隐藏）时重新测量并重绘 */
    if (global.ResizeObserver) {
      new global.ResizeObserver(function () {
        if (measure()) run();
      }).observe(canvas);
    } else {
      global.addEventListener("resize", function () {
        if (measure()) run();
      });
    }

    /* 主题切换会改变不透明度 */
    var mo = new global.MutationObserver(function () {
      if (reduce) paint(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    document.addEventListener("visibilitychange", function () {
      visible = !document.hidden;
      if (visible) run(); else stop();
    });

    if (measure()) run();

    return {
      destroy: function () { stop(); mo.disconnect(); }
    };
  }

  A.spectrum = { mount: mount };

  function boot() {
    var el = document.getElementById("hero-spectrum");
    if (el) mount(el);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
