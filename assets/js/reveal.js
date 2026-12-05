/* 滚动揭示：只对进入视口的元素播放入场动效，避免 217 张卡片同时动画。
   同一批进入视口的元素按序号错峰；系统开启「减少动态效果」时直接显示。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});
  var SEL = "[data-reveal]";
  var STAGGER = 55; // 同一批的错峰间隔（ms）
  var io = null;

  function reduced() {
    return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function ensureObserver() {
    if (io || !global.IntersectionObserver) return io;
    io = new global.IntersectionObserver(function (entries) {
      var batch = [];
      entries.forEach(function (en) {
        if (en.isIntersecting) batch.push(en.target);
      });
      batch.forEach(function (el, i) {
        el.style.setProperty("--dl", Math.min(i, 10) * STAGGER + "ms");
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -60px 0px", threshold: 0.05 });
    return io;
  }

  /* 滚动到底时兜底：最后一排可能刚好落在底部缓冲区内，永远等不到交叉回调 */
  function flushBottom() {
    var doc = document.documentElement;
    if (global.innerHeight + global.scrollY < doc.scrollHeight - 8) return;
    var rest = document.querySelectorAll(SEL);
    for (var i = 0; i < rest.length; i++) {
      if (!rest[i].classList.contains("is-in")) {
        rest[i].style.setProperty("--dl", "0ms");
        rest[i].classList.add("is-in");
        if (io) io.unobserve(rest[i]);
      }
    }
  }

  var ticking = false;
  global.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    global.requestAnimationFrame(function () {
      ticking = false;
      flushBottom();
    });
  }, { passive: true });

  /* 扫描某个范围内的待揭示元素；重复调用安全（已揭示的不会重复观察） */
  function scan(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll(SEL);
    if (!nodes.length) return;
    if (reduced() || !global.IntersectionObserver) {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-in");
      return;
    }
    var o = ensureObserver();
    for (var j = 0; j < nodes.length; j++) {
      if (!nodes[j].classList.contains("is-in")) o.observe(nodes[j]);
    }
  }

  /* 视图切换后重新扫描 */
  global.addEventListener("hashchange", function () {
    global.setTimeout(function () { scan(); }, 30);
  });

  A.reveal = { scan: scan, reduced: reduced };
})(window);
