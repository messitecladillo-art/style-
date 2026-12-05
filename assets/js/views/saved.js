/* 收藏与笔记 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;

  function download(filename, text, type) {
    var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function savedStyles() {
    return A.store.saved()
      .map(function (id) { return A.data.byId[id]; })
      .filter(Boolean);
  }

  function render() {
    var styles = savedStyles();
    var grid = u.qs("#saved-grid");
    var empty = u.qs("#saved-empty");
    var noteList = u.qs("#note-list");
    var savedCount = u.qs("#saved-count");
    var notesCount = u.qs("#notes-count");
    var status = u.qs("#store-status");

    if (savedCount) savedCount.textContent = styles.length + " 条";
    if (grid) {
      grid.innerHTML = styles.length ? styles.map(function (s, i) { return A.views.atlas.card(s, i); }).join("") : "";
    }
    if (empty) {
      empty.innerHTML = styles.length ? "" :
        '<div class="empty">' +
          '<h3>还没有收藏</h3>' +
          '<p>在图谱里点卡片右上角的星标，条目会出现在这里。收藏只保存在本机浏览器。</p>' +
          '<div class="empty-actions"><a class="btn btn-primary" href="#/atlas">去图谱看看</a></div>' +
        '</div>';
    }

    var notes = A.store.notes();
    var noteIds = Object.keys(notes).filter(function (id) { return notes[id] && notes[id].trim(); });
    if (notesCount) notesCount.textContent = noteIds.length + " 条";
    if (noteList) {
      noteList.innerHTML = noteIds.length ? noteIds.map(function (id) {
        var style = A.data.byId[id];
        if (!style) return "";
        var text = notes[id];
        return '<article class="note-item">' +
          '<div class="note-item-head">' +
            '<a href="#/atlas/s/' + encodeURIComponent(id) + '">' + u.esc(style.name.zh) + '</a>' +
            '<span class="eyebrow">' + u.esc(style.categoryLabel) + '</span>' +
            '<button class="text-btn" type="button" data-note-del="' + id + '" style="margin-left:auto;font-size:10px">清除</button>' +
          '</div>' +
          '<p>' + u.esc(text) + '</p>' +
        '</article>';
      }).join("") : '<p class="muted" style="font-size:12px">在条目详情里写下的笔记会汇总到这里。</p>';
    }

    if (status) {
      status.innerHTML = A.store.available
        ? "本机存储可用。导出文件建议与项目放在一起。"
        : '<strong style="color:var(--accent)">当前环境不支持本地存储，收藏仅本次会话有效。</strong>请及时导出备份。';
    }
  }

  function exportJSON() {
    var data = A.store.exportAll();
    download("art-atlas-backup-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(data, null, 2), "application/json;charset=utf-8");
    u.toast("已导出 JSON 备份");
  }

  function exportMD() {
    var styles = savedStyles();
    var notes = A.store.notes();
    var lines = ["# 艺格 · 收藏与笔记", "", "导出时间：" + new Date().toLocaleString("zh-CN"), ""];
    if (styles.length) {
      lines.push("## 收藏", "");
      styles.forEach(function (s) {
        lines.push("- **" + s.name.zh + "** / " + s.name.en + "（" + s.periodShort + "）— " + s.summary);
      });
      lines.push("");
    }
    var noteIds = Object.keys(notes).filter(function (id) { return notes[id] && notes[id].trim(); });
    if (noteIds.length) {
      lines.push("## 笔记", "");
      noteIds.forEach(function (id) {
        var s = A.data.byId[id];
        lines.push("### " + (s ? s.name.zh : id));
        lines.push("");
        lines.push(notes[id]);
        lines.push("");
      });
    }
    if (!styles.length && !noteIds.length) lines.push("（暂无收藏或笔记）");
    download("art-atlas-notes-" + new Date().toISOString().slice(0, 10) + ".md", lines.join("\n"), "text/markdown;charset=utf-8");
    u.toast("已导出 Markdown");
  }

  function importJSON(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var result = A.store.importAll(data);
        render();
        A.app.renderTray();
        u.toast("已导入：" + result.saved + " 条收藏、" + result.notes + " 条笔记");
      } catch (err) {
        u.toast("导入失败：" + err.message);
      }
    };
    reader.onerror = function () { u.toast("文件读取失败"); };
    reader.readAsText(file, "utf-8");
  }

  function init() {
    var ej = u.qs("#export-json");
    var em = u.qs("#export-md");
    var ib = u.qs("#import-btn");
    var fi = u.qs("#import-file");
    if (ej) ej.addEventListener("click", exportJSON);
    if (em) em.addEventListener("click", exportMD);
    if (ib && fi) {
      ib.addEventListener("click", function () { fi.click(); });
      fi.addEventListener("change", function () {
        if (fi.files && fi.files[0]) importJSON(fi.files[0]);
        fi.value = "";
      });
    }

    var grid = u.qs("#saved-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var fav = e.target.closest("[data-fav]");
        if (fav) {
          e.preventDefault();
          A.app.toggleSaved(fav.getAttribute("data-fav"));
          render();
          return;
        }
        var cmp = e.target.closest("[data-compare]");
        if (cmp) {
          e.preventDefault();
          A.app.toggleCompare(cmp.getAttribute("data-compare"));
          return;
        }
        var card = e.target.closest(".card");
        if (card && !e.target.closest("a")) {
          e.preventDefault();
          A.app.openStyle(card.getAttribute("data-id"));
        }
      });
    }

    var notes = u.qs("#note-list");
    if (notes) {
      notes.addEventListener("click", function (e) {
        var del = e.target.closest("[data-note-del]");
        if (!del) return;
        A.store.setNote(del.getAttribute("data-note-del"), "");
        render();
        u.toast("笔记已清除");
      });
    }
  }

  A.views = A.views || {};
  A.views.saved = { init: init, render: render };
})(window);
