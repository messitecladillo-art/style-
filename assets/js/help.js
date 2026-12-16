/* 帮助：快捷键面板 + 首次访问引导
   用原生 <dialog>，焦点陷阱与 Esc 关闭由浏览器提供，不自己实现。
   dialog 内容是静态 HTML，这里只负责打开、关闭、记住「已看过引导」。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});
  var ONBOARD_KEY = "art-atlas-onboarded";

  function qs(sel) { return document.querySelector(sel); }

  function reduced() {
    return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function open(dialog) {
    if (!dialog) return false;
    if (typeof dialog.showModal !== "function") return false; /* 极老浏览器：静默跳过 */
    if (dialog.open) return true;
    try {
      dialog.showModal();
      return true;
    } catch (e) {
      return false;
    }
  }

  function close(dialog) {
    if (dialog && dialog.open && typeof dialog.close === "function") dialog.close();
  }

  function markOnboarded() {
    try { global.localStorage.setItem(ONBOARD_KEY, "1"); } catch (e) {}
  }

  function onboarded() {
    try { return global.localStorage.getItem(ONBOARD_KEY) === "1"; } catch (e) { return false; }
  }

  /* 点击 backdrop（dialog 元素本身）关闭 */
  function bindBackdrop(dialog) {
    if (!dialog) return;
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  function init() {
    var help = qs("#help-dialog");
    var onboard = qs("#onboard-dialog");
    var btn = qs("#help-btn");

    bindBackdrop(help);
    bindBackdrop(onboard);

    if (btn) {
      btn.addEventListener("click", function () { open(help); });
    }

    /* 帮助面板里的「重新查看引导」 */
    if (help) {
      help.addEventListener("close", function () {
        var rv = help.returnValue;
        if (rv === "onboard") {
          global.setTimeout(function () { open(onboard); }, 60);
        }
      });
    }

    /* 引导关闭即标记已看过 */
    if (onboard) {
      onboard.addEventListener("close", function () { markOnboarded(); });
    }

    /* ? 键开关帮助面板；Esc 由浏览器处理 */
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
      if (typing) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "?" || (e.key === "/" && e.shiftKey)) {
        e.preventDefault();
        if (help && help.open) close(help);
        else open(help);
      }
    });

    /* 首次访问：等页面渲染完再弹出，避免和首屏动画抢注意力 */
    if (onboard && !onboarded()) {
      var delay = reduced() ? 200 : 1400;
      global.setTimeout(function () {
        if (!onboarded() && !document.querySelector("dialog[open]")) open(onboard);
      }, delay);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  A.help = {
    open: function () { open(qs("#help-dialog")); },
    openOnboard: function () { open(qs("#onboard-dialog")); },
    resetOnboard: function () {
      try { global.localStorage.removeItem(ONBOARD_KEY); } catch (e) {}
    }
  };
})(window);
