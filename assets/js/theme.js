/* 站点主题：暗场展厅（默认）/ 暖纸档案
   只负责根节点的 data-theme 与切换按钮；#/ui 工作台自己的明暗由 A.state.ui.theme 独立控制，互不干扰。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});
  var KEY = "art-atlas-theme";
  var root = document.documentElement;

  function current() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function sync(theme) {
    var dark = theme === "dark";
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "当前暗场展厅，切换到暖纸档案" : "当前暖纸档案，切换到暗场展厅");
      var text = btn.querySelector(".theme-toggle-text");
      if (text) text.textContent = dark ? "展厅" : "档案";
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0b0a09" : "#f2f1ed");
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme === "light" ? "light" : "dark");
    try { global.localStorage.setItem(KEY, theme); } catch (e) {}
    sync(current());
    /* canvas 类视图（关系图）读的是计算值，主题切换后需要清缓存并重绘 */
    if (A.invalidateTheme) A.invalidateTheme();
    if (A.app && A.app.renderCurrent) A.app.renderCurrent();
  }

  function toggle() {
    apply(current() === "dark" ? "light" : "dark");
  }

  function init() {
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.addEventListener("click", toggle);
    sync(current());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  A.siteTheme = { get: current, set: apply, toggle: toggle };
})(window);
