/* 分享：复制当前链接。
   URL 里已经带着完整状态（视图、搜索词、筛选、排序、条目、标签页），
   所以「复制链接」就是分享当前看到的画面，不需要额外编码。
   file:// 下 clipboard API 可能不可用或被拒，准备了 execCommand 兜底。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function toast(message) {
    if (A.util && A.util.toast) A.util.toast(message);
  }

  function share(label) {
    var url = global.location.href;
    return copy(url).then(function (ok) {
      toast(ok ? (label || "链接") + "已复制，可直接粘贴分享" : "复制失败，请手动复制地址栏");
      return ok;
    });
  }

  /* 事件委托：任何带 data-share 的按钮都能触发，抽屉里动态渲染的按钮也覆盖到 */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest("[data-share]") : null;
    if (!btn) return;
    e.preventDefault();
    share(btn.getAttribute("data-share") || "链接");
  });

  A.share = { copy: copy, share: share };
})(window);
