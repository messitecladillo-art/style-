/* 轻量检索：名称 > 别名 > 关键词 > 摘要 > 全字段
   中文按子串与空格分词，英文忽略大小写。 */

(function (global) {
  var A = global.ART_ATLAS;

  function tokenize(query) {
    return String(query || "")
      .toLowerCase()
      .replace(/[，,、；;／/|]+/g, " ")
      .split(/\s+/)
      .map(function (t) { return t.trim(); })
      .filter(Boolean);
  }

  function scoreOne(style, token) {
    var score = 0;
    var zh = style.name.zh.toLowerCase();
    var en = style.name.en.toLowerCase();
    var aliases = style.name.aliases.join(" ").toLowerCase();
    var keywords = style.keywords.join(" ").toLowerCase();
    var summary = style.summary.toLowerCase();

    if (zh === token || en === token) score += 1000;
    else if (aliases.split(/\s+/).indexOf(token) !== -1) score += 900;
    else if (zh.indexOf(token) === 0 || en.indexOf(token) === 0) score += 720;
    else if (zh.indexOf(token) !== -1 || en.indexOf(token) !== -1) score += 540;
    else if (aliases.indexOf(token) !== -1) score += 460;
    else if (keywords.indexOf(token) !== -1) score += 330;
    else if (style.categoryLabel.indexOf(token) !== -1) score += 240;
    else if (style.regionLabels.join(" ").indexOf(token) !== -1) score += 220;
    else if (style.mediaLabels.join(" ").indexOf(token) !== -1) score += 200;
    else if (style.themeLabels.join(" ").indexOf(token) !== -1) score += 180;
    else if (style.artists.join(" ").toLowerCase().indexOf(token) !== -1) score += 160;
    else if (style.works.map(function (w) { return w.title; }).join(" ").toLowerCase().indexOf(token) !== -1) score += 150;
    else if (summary.indexOf(token) !== -1) score += 110;
    else if (style.haystack.indexOf(token) !== -1) score += 60;

    return score;
  }

  function score(style, tokens) {
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var s = scoreOne(style, tokens[i]);
      if (s === 0) return 0; // 所有词都必须命中
      total += s;
    }
    // 完整短语命中额外加分
    var phrase = tokens.join(" ");
    if (tokens.length > 1 && style.nameKey.indexOf(phrase) !== -1) total += 300;
    return total;
  }

  function filter(list, query) {
    var tokens = tokenize(query);
    if (!tokens.length) return list.slice();
    var scored = [];
    list.forEach(function (s) {
      var sc = score(s, tokens);
      if (sc > 0) scored.push({ s: s, score: sc });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || a.s.period.start - b.s.period.start;
    });
    return scored.map(function (x) { return x.s; });
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, query) {
    var safe = A.util.esc(text);
    var tokens = tokenize(query);
    if (!tokens.length) return safe;
    var pattern = tokens
      .sort(function (a, b) { return b.length - a.length; })
      .map(function (t) { return escapeRegExp(A.util.esc(t)); })
      .join("|");
    if (!pattern) return safe;
    try {
      return safe.replace(new RegExp("(" + pattern + ")", "gi"), "<mark>$1</mark>");
    } catch (e) {
      return safe;
    }
  }

  A.search = {
    tokenize: tokenize,
    filter: filter,
    highlight: highlight,
    score: score
  };
})(window);
