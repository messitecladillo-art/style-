/* 风格适配视图
   输入你的网站 → 选一条风格 → 看清「我理解了什么」与「我为什么这么做」→ 预览 → 导出。

   所有解析都在本机浏览器里完成：不上传、不联网。预览用 iframe srcdoc 加 sandbox，
   你的脚本不会执行，只看视觉。 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  /* 依赖按需取值，不在模块顶部绑死 —— 避免脚本顺序变化时静默失效 */
  var AN = null, AM = null, AG = null;
  function deps() {
    if (!AN) AN = A.adaptAnalyze;
    if (!AM) AM = A.adaptMatch;
    if (!AG) AG = A.adaptGenerate;
    return !!(AN && AM && AG);
  }

  var state = {
    html: "",
    css: "",
    styleId: "ukiyo-e",
    view: "after",
    opts: { keepFont: false, keepBrand: false, on_shadow: true, on_rhythm: false },
    analysis: null,
    match: null,
    gen: null
  };

  /* ---------- 示例站点 ---------- */

  var SAMPLES = {
    landing: {
      label: "SaaS 落地页",
      html: '<header class="site-header"><a class="logo" href="/">Acme</a>\n' +
        '  <nav><a href="/p">产品</a><a href="/pr">价格</a><a href="/d">文档</a><a href="/b">博客</a><a href="/a">关于</a><a href="/c">联系</a></nav></header>\n' +
        '<main><section class="hero"><h1>把团队协作提速三倍</h1>\n' +
        '  <p>Acme 把文档、任务与讨论收敛到一个地方，团队不再在六个工具之间来回切换。</p>\n' +
        '  <button class="btn btn-primary">免费开始</button><button class="btn">看演示</button></section>\n' +
        '<section class="features">\n' +
        '  <article class="card"><h2>实时协作</h2><p>多人同时编辑，冲突自动合并。</p></article>\n' +
        '  <article class="card"><h2>权限精细</h2><p>按项目、按角色、按字段控制访问。</p></article>\n' +
        '  <article class="card"><h2>审计完整</h2><p>每一次变更都有迹可循。</p></article>\n' +
        '</section></main>\n<footer><p>© 2026 Acme Inc.</p></footer>',
      css: 'body { margin: 0; font-family: Inter, system-ui, sans-serif; background: #ffffff; color: #1a1d24; }\n' +
        '.site-header { position: sticky; top: 0; background: #ffffff; border-bottom: 1px solid #e5e7eb; padding: 16px 24px; display: flex; gap: 24px; align-items: center; }\n' +
        '.logo { font-weight: 700; text-decoration: none; color: #1a1d24; }\n' +
        'nav { display: flex; gap: 20px; }\n' +
        'nav a { color: #4b5563; text-decoration: none; }\n' +
        '.hero { padding: 96px 24px; text-align: center; }\n' +
        'h1 { font-size: 56px; font-weight: 700; margin: 0 0 16px; letter-spacing: -0.02em; }\n' +
        '.hero p { font-size: 18px; color: #4b5563; max-width: 34em; margin: 0 auto 32px; }\n' +
        '.btn { padding: 12px 24px; border-radius: 8px; border: 1px solid #d1d5db; background: #ffffff; color: #1a1d24; font-size: 15px; }\n' +
        '.btn-primary { background: #2f6bff; color: #ffffff; border-color: #2f6bff; }\n' +
        '.features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 0 24px 64px; }\n' +
        '.card { border-radius: 12px; border: 1px solid #e5e7eb; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }\n' +
        '.card h2 { font-size: 20px; margin: 0 0 8px; }\n' +
        '.card p { color: #4b5563; margin: 0; }\n' +
        'footer { padding: 24px; border-top: 1px solid #e5e7eb; color: #6b7280; }'
    },
    docs: {
      label: "技术文档站",
      html: '<aside class="sidebar"><nav><a href="#a">安装</a><a href="#b">用法</a><a href="#c">API</a><a href="#d">FAQ</a></nav></aside>\n' +
        '<main><h1>快速开始</h1>\n' +
        '<h2 id="a">安装</h2><pre><code>npm i acme</code></pre><p>安装完成后即可在项目里引入。</p>\n' +
        '<h2 id="b">用法</h2><pre><code>import { acme } from "acme"</code></pre>\n' +
        '<ul><li>初始化</li><li>配置</li><li>运行</li><li>调试</li><li>部署</li></ul>\n' +
        '<h2 id="c">API 参考</h2><h3>acme.init()</h3><p>初始化实例。</p><h3>acme.run()</h3><p>启动任务。</p>\n' +
        '<h2 id="d">常见问题</h2><blockquote>为什么第一次运行很慢？</blockquote></main>',
      css: 'body { margin: 0; font-family: Georgia, serif; background: #fafafa; color: #222222; line-height: 1.7; }\n' +
        '.sidebar { position: fixed; left: 0; top: 0; width: 220px; height: 100vh; background: #f0f0f0; border-right: 1px solid #dddddd; padding: 24px; }\n' +
        '.sidebar nav { display: flex; flex-direction: column; gap: 8px; }\n' +
        'main { margin-left: 268px; padding: 48px 64px; max-width: 46em; }\n' +
        'a { color: #0b5fff; }\n' +
        'pre { background: #f4f4f4; border-radius: 4px; padding: 16px; overflow-x: auto; }\n' +
        'code { font-family: ui-monospace, Menlo, monospace; font-size: 14px; }\n' +
        'blockquote { margin: 0; padding-left: 16px; color: #555555; }\n' +
        'h1 { font-size: 36px; } h2 { font-size: 24px; margin-top: 40px; } h3 { font-size: 18px; }'
    },
    app: {
      label: "后台应用界面",
      html: '<header class="topbar"><button>菜单</button><input type="search" placeholder="搜索项目、素材…"></header>\n' +
        '<main><div class="toolbar"><button class="primary">新建</button><button>导入</button><button>导出</button><button>批量删除</button>\n' +
        '  <select><option>全部状态</option></select><select><option>全部负责人</option></select></div>\n' +
        '<table><thead><tr><th>名称</th><th>负责人</th><th>状态</th><th>更新</th></tr></thead>\n' +
        '<tbody><tr><td>视觉规范</td><td>Lin</td><td>进行中</td><td>今天</td></tr>\n' +
        '<tr><td>组件库</td><td>Yao</td><td>已完成</td><td>昨天</td></tr>\n' +
        '<tr><td>落地页</td><td>Chen</td><td>待开始</td><td>2 天前</td></tr></tbody></table>\n' +
        '<div class="pager"><button>上一页</button><button>1</button><button>2</button><button>下一页</button></div></main>',
      css: 'body { margin: 0; font-family: -apple-system, "Segoe UI", sans-serif; background: #f5f6f8; color: #1f2329; font-size: 14px; }\n' +
        '.topbar { position: sticky; top: 0; z-index: 10; background: #ffffff; border-bottom: 1px solid #dee0e3; padding: 10px 16px; display: flex; gap: 12px; }\n' +
        '.toolbar { display: flex; gap: 8px; padding: 16px; }\n' +
        'button { border-radius: 4px; border: 1px solid #dee0e3; background: #ffffff; padding: 6px 12px; }\n' +
        '.primary { background: #3370ff; color: #ffffff; border-color: #3370ff; }\n' +
        'table { width: calc(100% - 32px); margin: 0 16px; border-collapse: collapse; background: #ffffff; }\n' +
        'th, td { border-bottom: 1px solid #dee0e3; padding: 10px; text-align: left; }\n' +
        'th { font-weight: 600; }\n' +
        'input, select { border: 1px solid #dee0e3; border-radius: 4px; padding: 6px 8px; }\n' +
        '.pager { display: flex; gap: 6px; padding: 16px; }'
    }
  };

  /* ---------- 工具 ---------- */

  function esc(s) { return u.esc(s); }

  function setStatus(msg, isErr) {
    var el = u.qs("#adapt-status");
    if (!el) return;
    el.textContent = msg || "";
    el.className = "adapt-status" + (isErr ? " is-err" : "");
  }

  function currentStyle() {
    return A.data.byId[state.styleId] || A.data.all[0];
  }

  function hasInput() {
    return state.html.trim().length > 0 || state.css.trim().length > 0;
  }

  /* ---------- 输入 ---------- */

  function readInputs() {
    var h = u.qs("#adapt-html"), c = u.qs("#adapt-css");
    state.html = h ? h.value : "";
    state.css = c ? c.value : "";
  }

  function loadSample(key) {
    var s = SAMPLES[key];
    if (!s) return;
    var h = u.qs("#adapt-html"), c = u.qs("#adapt-css");
    if (h) h.value = s.html;
    if (c) c.value = s.css;
    setStatus("已载入示例：" + s.label + "。可以直接点「开始适配」，也可以换成你自己的代码。");
    analyze();
  }

  function handleFiles(files) {
    if (!files || !files.length) return;
    var pending = files.length;
    var h = u.qs("#adapt-html"), c = u.qs("#adapt-css");
    var gotHtml = false, gotCss = false;

    Array.prototype.forEach.call(files, function (f) {
      var r = new FileReader();
      r.onload = function () {
        var text = String(r.result || "");
        if (/\.(css)$/i.test(f.name)) {
          if (c) c.value = (c.value ? c.value + "\n\n" : "") + text;
          gotCss = true;
        } else {
          if (h) h.value = (h.value ? h.value + "\n" : "") + text;
          gotHtml = true;
        }
        pending--;
        if (pending === 0) {
          setStatus("已读取 " + files.length + " 个文件" + (gotHtml ? "（HTML）" : "") + (gotCss ? "（CSS）" : "") + "。");
          analyze();
        }
      };
      r.onerror = function () {
        pending--;
        setStatus("读取 " + f.name + " 失败。", true);
      };
      r.readAsText(f);
    });
  }

  /* ---------- 风格选择 ---------- */

  function renderStyleList(query) {
    var box = u.qs("#adapt-style-list");
    if (!box) return;
    var q = String(query || "").trim().toLowerCase();
    var list = A.data.all;
    if (q) {
      list = list.filter(function (s) {
        return (s.name.zh + " " + s.name.en + " " + (s.name.aliases || []).join(" ") + " " + s.categoryLabel)
          .toLowerCase().indexOf(q) >= 0;
      });
    } else {
      list = list.slice(0, 24);
    }
    if (!list.length) {
      box.innerHTML = '<p class="adapt-empty">没有匹配的风格。换个关键词试试。</p>';
      return;
    }
    box.innerHTML = list.map(function (s) {
      var on = s.id === state.styleId;
      var sw = (s.palette || []).slice(0, 5).map(function (c) {
        return '<i style="background:' + esc(c) + '"></i>';
      }).join("");
      return '<button type="button" class="adapt-style' + (on ? " is-on" : "") + '" role="option" aria-selected="' + on + '" data-style="' + esc(s.id) + '">' +
        '<span class="adapt-style-sw">' + sw + '</span>' +
        '<span class="adapt-style-name">' + esc(s.name.zh) + '</span>' +
        '<span class="adapt-style-cat">' + esc(s.categoryIndex + " " + s.categoryLabel) + '</span>' +
      '</button>';
    }).join("");
  }

  function renderCurrent() {
    var box = u.qs("#adapt-current");
    if (!box) return;
    var s = currentStyle();
    var sw = (s.palette || []).map(function (c) { return '<i style="background:' + esc(c) + '"></i>'; }).join("");
    box.innerHTML = '<span class="adapt-current-sw">' + sw + '</span>' +
      '<span class="adapt-current-name">' + esc(s.name.zh) + '</span>' +
      '<span class="adapt-current-en">' + esc(s.name.en) + '</span>';
  }

  /* ---------- 分析与策略 ---------- */

  function analyze() {
    readInputs();
    if (!hasInput()) {
      setStatus("先贴入 HTML 或 CSS，或者点上面的示例。", true);
      hideResult();
      return false;
    }

    if (!deps()) {
      setStatus("适配模块没有加载完整，请刷新页面重试。", true);
      hideResult();
      return false;
    }

    var style = currentStyle();
    var an = AN.analyze(state.html, state.css);
    if (!an.ok) {
      setStatus("HTML 解析失败，请检查内容。", true);
      hideResult();
      return false;
    }

    state.analysis = an;
    state.match = AM.match(style, an, state.opts);
    state.gen = AG.generate(style, an, state.match, state.opts);

    setStatus("");
    renderAnalysis();
    renderEssence();
    renderDecisions();
    renderPreserve();
    renderPreview();
    renderExport();
    showResult();
    return true;
  }

  function showResult() {
    ["adapt-result", "adapt-preview", "adapt-export"].forEach(function (id) {
      var el = u.qs("#" + id);
      if (el) el.hidden = false;
    });
  }

  function hideResult() {
    ["adapt-result", "adapt-preview", "adapt-export"].forEach(function (id) {
      var el = u.qs("#" + id);
      if (el) el.hidden = true;
    });
  }

  function renderAnalysis() {
    var box = u.qs("#adapt-analysis");
    var an = state.analysis;
    if (!box || !an) return;
    var st = an.structure, d = an.design, r = an.roles;
    var pt = an.summary;

    var tiles = [];
    tiles.push({ k: "页面类型", v: AN.PAGE_LABEL[st.pageType.type] || "综合页面", s: "置信度 " + st.pageType.score });
    tiles.push({ k: "规模", v: st.elementCount + " 个元素", s: "约 " + st.textLength + " 字 · 密度 " + st.density });
    tiles.push({
      k: "现有配色",
      v: r.confident ? (r.isDark ? "深色" : "浅色") : "未确定",
      s: r.confident ? "背景 " + r.bg + " · 文字 " + r.ink + (r.accent ? " · 强调 " + r.accent : "") : r.reason
    });
    tiles.push({
      k: "正文对比度",
      v: r.contrast ? r.contrast + ":1" : "—",
      s: r.contrast ? (r.contrast >= 4.5 ? "已达 AA" : "未达 AA，适配会修正") : "未能计算"
    });
    tiles.push({
      k: "交互元素",
      v: (st.interactive.buttons + st.interactive.inputs + st.interactive.selects + st.interactive.textareas) + " 个控件",
      s: st.interactive.buttons + " 按钮 · " + st.interactive.inputs + " 输入 · " + st.interactive.links + " 链接" +
        (st.interactive.tables ? " · " + st.interactive.tables + " 表格" : "")
    });
    tiles.push({
      k: "动效",
      v: (d.keyframes + (d.transitions ? 1 : 0)) > 0 ? "有" : "无",
      s: d.keyframes + " 个关键帧 · " + d.transitions + " 处过渡"
    });

    var html = '<p class="adapt-summary">' + esc(pt) + '</p><div class="adapt-tiles">' +
      tiles.map(function (t) {
        return '<div class="adapt-tile"><span class="adapt-tile-k">' + esc(t.k) + '</span>' +
          '<b class="adapt-tile-v">' + esc(t.v) + '</b>' +
          '<span class="adapt-tile-s">' + esc(t.s) + '</span></div>';
      }).join("") + '</div>';

    if (an.constraints && an.constraints.length) {
      html += '<div class="adapt-constraints"><h3>我看到的约束</h3>' +
        an.constraints.map(function (c) {
          var lvl = c.level === "high" ? "is-high" : c.level === "medium" ? "is-mid" : "is-low";
          return '<div class="adapt-constraint ' + lvl + '">' +
            '<b>' + esc(c.title) + '</b><p>' + esc(c.detail) + '</p>' +
            (c.selectors && c.selectors.length ? '<code>' + esc(c.selectors.join("  ")) + '</code>' : '') +
          '</div>';
        }).join("") + '</div>';
    }
    box.innerHTML = html;
  }

  function renderEssence() {
    var box = u.qs("#adapt-essence");
    var m = state.match;
    if (!box || !m) return;
    box.innerHTML = '<h3 class="adapt-h3">' + esc(m.style.zh) + ' 的核心是什么</h3>' +
      '<div class="adapt-essence-list">' +
      m.essence.map(function (e) {
        return '<div class="adapt-essence-item">' +
          '<b>' + esc(e.title) + '</b>' +
          '<p>' + esc(e.text) + '</p>' +
          '<p class="adapt-realize">' + esc(e.realize) + '</p>' +
        '</div>';
      }).join("") + '</div>' +
      '<p class="adapt-headline">' + esc(m.headline) + '</p>';
  }

  var VERDICT = {
    apply: { mark: "✓", label: "直接应用", cls: "is-apply" },
    consider: { mark: "?", label: "由你决定", cls: "is-consider" },
    restrain: { mark: "×", label: "建议克制", cls: "is-restrain" }
  };

  function renderDecisions() {
    var box = u.qs("#adapt-decisions");
    var m = state.match;
    if (!box || !m) return;
    box.innerHTML = m.decisions.map(function (d) {
      var v = VERDICT[d.verdict] || VERDICT.consider;
      return '<article class="adapt-decision ' + v.cls + '">' +
        '<header><span class="adapt-verdict">' + v.mark + '</span>' +
          '<b>' + esc(d.what) + '</b>' +
          '<span class="adapt-cat">' + esc(d.category) + '</span>' +
          '<span class="adapt-risk">风险 ' + esc(d.risk) + '</span></header>' +
        '<p class="adapt-how">' + esc(d.how) + '</p>' +
        '<p class="adapt-why"><em>为什么：</em>' + esc(d.why) + '</p>' +
        (d.evidence ? '<p class="adapt-evidence"><em>依据：</em>' + esc(d.evidence) + '</p>' : '') +
      '</article>';
    }).join("");
  }

  function renderPreserve() {
    var box = u.qs("#adapt-preserve");
    var m = state.match;
    if (!box || !m) return;
    box.innerHTML = '<h3 class="adapt-h3">我没有动的</h3><ul class="adapt-preserve-list">' +
      m.preserve.map(function (p) {
        return '<li><b>' + esc(p.what) + '</b><span>' + esc(p.why) + '</span></li>';
      }).join("") + '</ul>';
  }

  /* ---------- 预览 ---------- */

  function buildDoc(withOverlay) {
    var style = currentStyle();
    var css = state.css + (withOverlay && state.gen && state.gen.ok ? "\n" + state.gen.css : "");
    var body = state.html || "";
    /* 去掉外层壳，只留 body 内容与 head 里的 style */
    var headStyles = "";
    var m = body.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    if (m) {
      headStyles = (m[1].match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || [])
        .map(function (s) { return s.replace(/<\/?style[^>]*>/gi, ""); }).join("\n");
    }
    var inner = body
      .replace(/<!doctype[^>]*>/gi, "")
      .replace(/<\/?html[^>]*>/gi, "")
      .replace(/<head[^>]*>[\s\S]*?<\/head>/i, "")
      .replace(/<\/?body[^>]*>/gi, "");
    if (!inner.trim() && state.css.trim()) inner = '<p style="padding:24px">（只有 CSS，没有 HTML 结构）</p>';

    return '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<style>html,body{margin:0}' + state.css + "\n" + headStyles + "\n" + css + '</style>' +
      '</head><body>' + inner + '</body></html>';
  }

  function renderPreview() {
    var stage = u.qs("#adapt-stage");
    var note = u.qs("#adapt-preview-note");
    if (!stage) return;

    var frame = function (doc, label) {
      return '<figure class="adapt-frame"><figcaption>' + esc(label) + '</figcaption>' +
        '<iframe sandbox="" srcdoc="' + esc(doc) + '" title="' + esc(label) + '" loading="lazy"></iframe></figure>';
    };

    if (state.view === "before") {
      stage.innerHTML = frame(buildDoc(false), "原始");
    } else if (state.view === "after") {
      stage.innerHTML = frame(buildDoc(true), "适配后 · " + currentStyle().name.zh);
    } else {
      stage.innerHTML = frame(buildDoc(false), "原始") + frame(buildDoc(true), "适配后 · " + currentStyle().name.zh);
    }
    stage.className = "adapt-stage adapt-stage--" + state.view;

    if (note) {
      var tips = [];
      tips.push("预览里的脚本不会执行（沙箱），只看视觉。");
      if (/\ssrc=["'](?!data:)/i.test(state.html)) tips.push("你的 HTML 里有图片或外链资源，iframe 里可能加载不出来 —— 不影响生成的 CSS。");
      if (state.gen && state.gen.warnings && state.gen.warnings.length) tips.push(state.gen.warnings[0]);
      note.textContent = tips.join(" ");
    }
  }

  /* ---------- 导出 ---------- */

  function aiPrompt() {
    var m = state.match, an = state.analysis, g = state.gen;
    if (!m || !g) return "";
    return [
      "# 任务：把「" + m.style.zh + "」风格应用到我的网站",
      "",
      "我有一个网站，结构与样式见下。请**只**输出一个 CSS 文件（yige-adapt.css），不要改我的 HTML。",
      "",
      "## 你需要知道的前提",
      "- 我的网站是" + (AN.PAGE_LABEL[m.pageType] || m.pageType) + "，" + an.structure.elementCount + " 个元素",
      "- 现有配色：背景 " + (an.roles.bg || "未知") + " / 文字 " + (an.roles.ink || "未知") + " / 强调 " + (an.roles.accent || "未定"),
      "- " + m.intensity.label + "适配（" + m.intensity.why + "）",
      "",
      "## 这个风格的核心",
      m.essence.map(function (e) { return "- **" + e.title + "**：" + e.text; }).join("\n"),
      "",
      "## 必须遵守",
      m.apply.map(function (d) { return "- " + d.what + "：" + d.how; }).join("\n"),
      "",
      "## 需要克制的",
      m.restrain.map(function (d) { return "- " + d.what + "：" + d.why; }).join("\n"),
      "",
      "## 绝对不要动",
      m.preserve.map(function (p) { return "- " + p.what + "：" + p.why; }).join("\n"),
      "",
      "## 硬约束",
      "- 不改 display / position / width / height / margin / padding / border-width（改这些会让布局跳动）",
      "- 正文对背景 ≥ 4.5:1，控件边界 ≥ 3:1",
      "- 所有循环动效提供 prefers-reduced-motion 降级",
      "- 只用 --yige-* 命名空间，不覆盖我已有的 CSS 变量",
      "",
      "## 参考实现（可直接使用，也可按上面的约束重写）",
      "```css",
      g.css,
      "```"
    ].join("\n");
  }

  function renderExport() {
    var out = u.qs("#adapt-css-out");
    if (out && state.gen && state.gen.ok) out.textContent = state.gen.css;
    updateBookmarklet();
  }

  function download() {
    if (!state.gen || !state.gen.ok) return;
    var blob = new Blob([state.gen.css], { type: "text/css;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "yige-adapt.css";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    u.toast("已下载 yige-adapt.css");
  }

  function copyText(text, label) {
    if (A.share && A.share.copy) {
      A.share.copy(text).then(function (ok) {
        u.toast(ok ? label + "已复制" : "复制失败，请手动选中复制");
      });
    }
  }

  /* ---------- 书签工具：在任何网页上一键套用 ----------
     书签就是一段 javascript: URL：点一下往当前页注入 <style>，再点一下移除。
     为了让书签尽量短，先把生成 CSS 的注释与空白压掉（语义不变）。 */

  function compactCSS(css) {
    return String(css || "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*([{};])\s*/g, "$1")
      .replace(/;\s*}/g, "}")
      .trim();
  }

  function bookmarkletCode(css, label) {
    var compact = compactCSS(css);
    var code = "(function(){" +
      "var id='yige-adapt-style',h='yige-adapt-hint',o=document.getElementById(id);" +
      "if(o){o.remove();var t=document.getElementById(h);if(t)t.remove();return;}" +
      "var s=document.createElement('style');s.id=id;s.textContent=" + JSON.stringify(compact) + ";" +
      "(document.head||document.documentElement).appendChild(s);" +
      "var d=document.createElement('div');d.id=h;d.textContent=" +
        JSON.stringify("已用「" + label + "」改造，再点书签恢复") + ";" +
      "d.style.cssText='position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;" +
        "padding:8px 16px;border-radius:999px;background:#161616;color:#fff;font:12px/1.5 system-ui,sans-serif;" +
        "box-shadow:0 10px 30px rgba(0,0,0,.35);pointer-events:none;opacity:.94';" +
      "document.documentElement.appendChild(d);" +
      "setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2600);" +
      "})();";
    return "javascript:" + encodeURIComponent(code);
  }

  function updateBookmarklet() {
    var a = u.qs("#adapt-bookmarklet");
    var note = u.qs("#adapt-bookmark-note");
    var st = u.qs("#adapt-bookmark-style");
    if (!a || !state.gen || !state.gen.ok) return;
    var name = currentStyle().name.zh;
    var href = bookmarkletCode(state.gen.css, name);
    a.setAttribute("href", href);
    a.setAttribute("data-label", name);
    if (st) st.textContent = name;
    if (note) {
      note.textContent = "拖不动？复制书签代码，新建一个书签，把地址粘贴进去即可。少数带严格 CSP 的页面会禁止 javascript: 书签，这是浏览器安全策略，正常现象。";
    }
  }

  /* ---------- 一键体验：载入示例 + 套用风格 + 滚到结果 ---------- */

  function runDemo(sid) {
    if (sid && A.data.byId[sid]) state.styleId = sid;
    else if (!state.styleId) state.styleId = "ukiyo-e";
    renderCurrent();
    renderStyleList(u.qs("#adapt-style-search") ? u.qs("#adapt-style-search").value : "");
    loadSample("landing");
    var res = u.qs("#adapt-result");
    if (res && res.scrollIntoView) {
      var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
      global.setTimeout(function () { res.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }, 120);
    }
  }

  /* ---------- 事件 ---------- */

  function init() {
    var root = u.qs("#view-adapt");
    if (!root) return;

    root.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      if (t.closest("#adapt-demo")) { runDemo(); return; }

      var sample = t.closest("[data-sample]");
      if (sample) { loadSample(sample.getAttribute("data-sample")); return; }

      var pick = t.closest("[data-style]");
      if (pick) {
        state.styleId = pick.getAttribute("data-style");
        renderCurrent();
        renderStyleList(u.qs("#adapt-style-search") ? u.qs("#adapt-style-search").value : "");
        if (hasInput()) analyze();
        return;
      }

      var tab = t.closest(".adapt-tab");
      if (tab) {
        state.view = tab.getAttribute("data-view");
        root.querySelectorAll(".adapt-tab").forEach(function (b) {
          var on = b === tab;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        renderPreview();
        return;
      }

      if (t.closest("#adapt-clear")) {
        var h = u.qs("#adapt-html"), c = u.qs("#adapt-css");
        if (h) h.value = "";
        if (c) c.value = "";
        setStatus("已清空。");
        hideResult();
        return;
      }
      if (t.closest("#adapt-download")) { download(); return; }
      if (t.closest("#adapt-copy")) { if (state.gen && state.gen.ok) copyText(state.gen.css, "CSS "); return; }
      if (t.closest("#adapt-copy-link")) { copyText('<link rel="stylesheet" href="yige-adapt.css">', "<link> 代码"); return; }
      if (t.closest("#adapt-copy-bookmarklet")) {
        var bmA = u.qs("#adapt-bookmarklet");
        if (bmA && bmA.getAttribute("href") && bmA.getAttribute("href") !== "#") copyText(bmA.getAttribute("href"), "书签代码");
        else u.toast("先生成适配结果，再复制书签代码");
        return;
      }
      if (t.closest("#adapt-bookmarklet")) {
        /* 这个链接是给拖拽用的；在当前页直接点会对自己注入样式，拦掉并提示 */
        e.preventDefault();
        u.toast("拖到浏览器书签栏；或点「复制书签代码」新建书签");
        return;
      }
      if (t.closest("#adapt-copy-ai")) { copyText(aiPrompt(), "给 AI 的指令"); return; }
    });

    /* 输入变化后自动重新分析（防抖） */
    var timer = null;
    var retrigger = function () {
      clearTimeout(timer);
      timer = setTimeout(function () { analyze(); }, 450);
    };
    ["#adapt-html", "#adapt-css"].forEach(function (sel) {
      var el = u.qs(sel);
      if (el) el.addEventListener("input", retrigger);
    });

    var file = u.qs("#adapt-file");
    if (file) file.addEventListener("change", function () { handleFiles(file.files); file.value = ""; });

    var search = u.qs("#adapt-style-search");
    if (search) search.addEventListener("input", function () { renderStyleList(search.value); });

    ["keep-font", "keep-brand", "shadow", "rhythm"].forEach(function (k) {
      var el = u.qs("#opt-" + k);
      if (!el) return;
      el.addEventListener("change", function () {
        var map = { "keep-font": "keepFont", "keep-brand": "keepBrand", shadow: "on_shadow", rhythm: "on_rhythm" };
        state.opts[map[k]] = el.checked;
        if (hasInput()) analyze();
      });
    });

    /* URL 里的 s 参数 */
    readHash();
  }

  function readHash() {
    var q = new URLSearchParams((global.location.hash || "").split("?")[1] || "");
    var sid = q.get("s");
    if (sid && A.data.byId[sid]) state.styleId = sid;
    return q;
  }

  function render() {
    var q = readHash();
    renderCurrent();
    renderStyleList(u.qs("#adapt-style-search") ? u.qs("#adapt-style-search").value : "");
    /* #/adapt?demo=landing&s=ukiyo-e：分享出去就是「一键体验」的深链接 */
    var demo = q.get("demo");
    if (demo) {
      loadSample(SAMPLES[demo] ? demo : "landing");
      return;
    }
    if (hasInput()) analyze();
  }

  A.views.adapt = { init: init, render: render };
})(window);
