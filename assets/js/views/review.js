/* 校订表：供人工审阅与导出 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  function filtered() {
    var q = (u.qs("#review-search") || {}).value || "";
    var cat = (u.qs("#review-category") || {}).value || "";
    q = q.trim().toLowerCase();
    return A.data.all.filter(function (s) {
      if (cat && s.category !== cat) return false;
      if (!q) return true;
      return (s.id + " " + s.name.zh + " " + s.name.en + " " + s.regionLabels.join(" ") + " " + s.mediaLabels.join(" ")).toLowerCase().indexOf(q) !== -1;
    });
  }

  function completeness(style) {
    var flags = [
      !!style.preview && (style.preview.kind !== "image" || !!style.preview.src),
      style.sources.length > 0,
      style.relations.length >= 2,
      style.works.length >= 1,
      style.traits.length >= 4
    ];
    var on = flags.filter(Boolean).length;
    return '<span class="completeness" title="' + on + '/5 项完整">' +
      flags.map(function (f) { return '<i class="' + (f ? "on" : "") + '"></i>'; }).join("") +
      "</span>";
  }

  function render() {
    var rows = filtered();
    var tbody = u.qs("#review-table tbody");
    var summary = u.qs("#review-summary");
    if (tbody) {
      tbody.innerHTML = rows.map(function (s, i) {
        var img = (s.preview && s.preview.kind) || "none";
        return '<tr>' +
          '<td class="num">' + u.pad(i + 1, 2) + '</td>' +
          '<td class="id">' + u.esc(s.id) + '</td>' +
          '<td><span class="name">' + u.esc(s.name.zh) + '</span><br><span style="font-size:9px;color:var(--ink-3);letter-spacing:.08em">' + u.esc(s.name.en) + '</span></td>' +
          '<td class="num">' + u.esc(s.periodShort) + '</td>' +
          '<td>' + u.esc(s.regionLabels.join("、")) + '</td>' +
          '<td>' + u.esc(s.mediaLabels.join("、")) + '</td>' +
          '<td class="sum">' + u.esc(s.summary) + '</td>' +
          '<td><span class="mono" style="font-size:9px">' + img + '</span></td>' +
          '<td>' + completeness(s) + '</td>' +
        '</tr>';
      }).join("");
    }
    if (summary) {
      var withImage = A.data.all.filter(function (s) { return s.hasImage; }).length;
      summary.innerHTML =
        '<span>显示 <b>' + rows.length + '</b> / ' + A.data.all.length + '</span>' +
        '<span>馆藏图 <b>' + withImage + '</b></span>' +
        '<span>程序样张 <b>' + (A.data.all.length - withImage) + '</b></span>' +
        '<span>来源覆盖率 <b>' + Math.round(A.data.all.filter(function (s) { return s.sources.length; }).length / A.data.all.length * 100) + '%</b></span>';
    }
  }

  function download(filename, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
  }

  function csvCell(v) {
    return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  }

  function exportCSV() {
    var rows = filtered();
    var header = ["id", "name_zh", "name_en", "category", "period", "start", "end", "regions", "origin", "media", "themes", "summary", "description", "traits", "palette", "artists", "works", "preview_kind", "license", "sources"];
    var lines = [header.map(csvCell).join(",")];
    rows.forEach(function (s) {
      lines.push([
        s.id, s.name.zh, s.name.en, s.categoryLabel, s.periodShort, s.period.start, s.period.end === null ? "" : s.period.end,
        s.regionLabels.join("|"), s.origin, s.mediaLabels.join("|"), s.themeLabels.join("|"),
        s.summary, s.description, s.traits.join("|"), s.palette.join("|"),
        s.artists.join("|"), s.works.map(function (w) { return w.title + "(" + (w.year || "") + ")"; }).join("|"),
        (s.preview || {}).kind, (s.preview || {}).license || "generated",
        s.sources.map(function (x) { return x.url; }).join("|")
      ].map(csvCell).join(","));
    });
    download("art-atlas-review-" + new Date().toISOString().slice(0, 10) + ".csv", "\ufeff" + lines.join("\n"), "text/csv;charset=utf-8");
    u.toast("已导出 CSV");
  }

  function exportMD() {
    var rows = filtered();
    var lines = [
      "# 艺格 · 校订表",
      "",
      "导出时间：" + new Date().toLocaleString("zh-CN") + "　条目：" + rows.length,
      "",
      "| # | ID | 名称 | 年代 | 地区 | 媒介 | 摘要 | 图源 |",
      "|---|---|---|---|---|---|---|---|"
    ];
    rows.forEach(function (s, i) {
      lines.push("| " + (i + 1) + " | `" + s.id + "` | " + s.name.zh + " / " + s.name.en + " | " + s.periodShort + " | " + s.regionLabels.join("、") + " | " + s.mediaLabels.join("、") + " | " + s.summary.replace(/\|/g, "\\|") + " | " + ((s.preview || {}).kind) + " |");
    });
    download("art-atlas-review-" + new Date().toISOString().slice(0, 10) + ".md", lines.join("\n"), "text/markdown;charset=utf-8");
    u.toast("已导出 Markdown");
  }

  function init() {
    var search = u.qs("#review-search");
    var cat = u.qs("#review-category");
    if (cat) {
      cat.innerHTML = '<option value="">全部类别</option>' + T.categories.map(function (c) {
        return '<option value="' + c.id + '">' + c.index + " " + c.label + "</option>";
      }).join("");
    }
    if (search) search.addEventListener("input", u.debounce(render, 160));
    if (cat) cat.addEventListener("change", render);
    var csv = u.qs("#review-csv");
    var md = u.qs("#review-md");
    if (csv) csv.addEventListener("click", exportCSV);
    if (md) md.addEventListener("click", exportMD);
  }

  A.views = A.views || {};
  A.views.review = { init: init, render: render };
})(window);
