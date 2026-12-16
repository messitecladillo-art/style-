/* 界面演示引擎
   把任意一条风格记录翻译成一套可用的设计令牌（design tokens），
   再用同一套组件骨架渲染三种界面：落地页 / 仪表盘 / 表单。
   目的不是复刻历史，而是回答“如果按这种风格做前端，会长什么样”。 */

(function (global) {
  var A = global.ART_ATLAS;
  var esc = A.util.esc;

  var SERIF = '"Songti SC","STSong","SimSun",Georgia,serif';
  var SANS = '"PingFang SC","Microsoft YaHei","Helvetica Neue",Arial,sans-serif';
  var MONO = '"SF Mono",Menlo,Consolas,"Courier New",monospace';
  var GROTESK = '"Helvetica Neue",Helvetica,Arial,sans-serif';

  /* ---------- 颜色工具 ---------- */
  function hex2rgb(hex) {
    var h = String(hex || "#888888").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (!isFinite(n)) return { r: 136, g: 136, b: 136 };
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

  function luminance(hex) {
    var c = hex2rgb(hex);
    var f = function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  function saturation(hex) {
    var c = hex2rgb(hex);
    var max = Math.max(c.r, c.g, c.b), min = Math.min(c.r, c.g, c.b);
    return max === 0 ? 0 : (max - min) / max;
  }

  function rgba(hex, a) {
    var c = hex2rgb(hex);
    return "rgba(" + c.r + "," + c.g + "," + c.b + "," + a + ")";
  }

  function readable(bg) {
    return luminance(bg) > 0.55 ? "#141414" : "#ffffff";
  }

  /* ---------- 风格 → 令牌 ---------- */
  var ROUND_WORDS = /圆|弧|柔和|细胞|有机|流线|软|膨胀/;
  var HARD_WORDS = /硬边|直角|网格|矩形|像素|模块|粗野|无衬线|机械/;
  var GLOW_WORDS = /霓虹|发光|荧光|赛博|光晕|铬/;

  function webPreset(style) {
    var r = style.preview && style.preview.recipe;
    var map = (A.specimen && A.specimen.webRecipes) || {};
    return r && map[r] ? map[r] : null;
  }

  function fontFor(style, mood) {
    var id = style.id;
    if (/brutal|glitch|terminal|pixel/.test(id)) return MONO;
    if (/swiss|bauhaus|international/.test(id)) return GROTESK;
    if (/y2k|frutiger|vaporwave/.test(id)) return '"Trebuchet MS",' + SANS;
    if (/deco|classic|renaissance|baroque|rococo|neoclassic|gothic|byzantine|sacred|icon|thangka|manuscript/.test(id)) return SERIF;
    if (mood === "classical") return SERIF;
    if (mood === "digital") return SANS;
    return SANS;
  }

  function tokens(style, theme) {
    var p = (style.palette && style.palette.length ? style.palette : ["#f4f1ea", "#1b1b1b", "#b23a2c", "#8a8174", "#e8ddc8"]).slice();
    while (p.length < 5) p.push(p[p.length - 1]);

    var sorted = p.slice().sort(function (a, b) { return luminance(a) - luminance(b); });
    var dark = sorted[0], light = sorted[sorted.length - 1];
    var accent = p.slice().sort(function (a, b) { return saturation(b) - saturation(a); })[0];

    var year = style.period ? style.period.start : 1900;
    var mood = year < 1400 ? "classical" : year < 1900 ? "historic" : year < 2000 ? "modern" : "digital";
    if (style.category === "digital" || style.category === "design") mood = mood === "classical" ? "modern" : mood;

    var wantDark = theme === "dark" || (theme === "auto" && luminance(dark) < 0.12 && luminance(light) < 0.45);

    var bg, surface, surface2, ink, muted, line, accentInk;
    if (wantDark) {
      bg = mix(dark, "#000000", 0.18);
      surface = mix(dark, light, 0.12);
      surface2 = mix(dark, light, 0.2);
      ink = mix(light, "#ffffff", 0.35);
      muted = mix(ink, bg, 0.42);
      line = mix(ink, bg, 0.78);
      accentInk = readable(accent);
    } else {
      bg = mix(light, "#ffffff", 0.45);
      surface = mix(light, "#ffffff", 0.8);
      surface2 = mix(light, "#ffffff", 0.62);
      ink = mix(dark, "#000000", 0.15);
      muted = mix(ink, bg, 0.45);
      line = mix(ink, bg, 0.82);
      accentInk = readable(accent);
    }

    var radius = "6px";
    if (year < 1500) radius = "0px";
    else if (year < 1900) radius = "2px";
    else if (year < 1945) radius = "3px";
    else if (year < 1980) radius = "8px";
    else if (year < 2000) radius = "10px";
    else radius = "14px";
    var traitText = (style.traits || []).join(" ");
    if (ROUND_WORDS.test(traitText) || /glass|y2k|frutiger|corporate|material|organic/.test(style.id)) radius = "20px";
    if (HARD_WORDS.test(traitText) || /brutal|swiss|pixel|memphis|de-stijl|suprematism|constructivism/.test(style.id)) radius = "0px";
    if (style.id === "web-brutalism" || style.id === "brutalism") radius = "0px";

    var shadow = "none";
    if (wantDark || mood === "digital") shadow = "0 18px 48px " + rgba("#000000", 0.28);
    else if (year >= 1945) shadow = "0 10px 30px " + rgba(ink, 0.08);
    if (/brutal/.test(style.id)) shadow = "6px 6px 0 " + ink;
    if (/glass/.test(style.id)) shadow = "0 20px 60px " + rgba("#000000", 0.35);

    var border = "1px solid " + line;
    if (/brutal/.test(style.id)) border = "2px solid " + ink;
    if (/memphis|de-stijl/.test(style.id)) border = "2px solid " + ink;

    var tracking = mood === "classical" ? "0.02em" : "-0.02em";
    if (/swiss|bauhaus/.test(style.id)) tracking = "-0.045em";
    if (/deco|vaporwave|y2k/.test(style.id)) tracking = "0.04em";

    var glow = GLOW_WORDS.test(traitText) || /cyberpunk|vaporwave|neon|glitch/.test(style.id);
    var preset = webPreset(style);

    var out = {
      bg: bg, surface: surface, surface2: surface2, ink: ink, muted: muted, line: line,
      accent: accent, accentInk: accentInk, radius: radius, shadow: shadow, border: border,
      font: fontFor(style, mood), mono: MONO, tracking: tracking,
      upper: mood === "classical" || /deco|brutal/.test(style.id),
      glow: glow, dark: wantDark, mood: mood,
      pattern: mood === "classical" ? "none" : (/digital|memphis/.test(style.id) ? "dots" : "none"),
      presetKicker: preset ? preset.kicker : "",
      swatches: p.slice(0, 5)
    };

    // 生态类条目可以带 ui 覆盖：颜色按浅色给，深色模式仍按色板推导
    var custom = style.ui;
    if (custom && typeof custom === "object") {
      var shapeKeys = ["radius", "font", "tracking", "shadow", "border", "upper", "glow", "pattern"];
      shapeKeys.forEach(function (k) {
        if (custom[k] !== undefined) out[k] = custom[k];
      });
      if (!wantDark) {
        ["bg", "surface", "surface2", "ink", "muted", "line", "accent", "accentInk"].forEach(function (k) {
          if (custom[k]) out[k] = custom[k];
        });
      }
      out.swatches = [out.accent, out.bg, out.surface2, out.ink, custom.line || out.line];
    }

    return out;
  }

  function language(style, opts) {
    return A.uiLang.resolve(style, !!(opts && opts.motif === false));
  }

  function rootStyle(t, opts, L, motionOn) {
    var w = opts && opts.width ? opts.width : 1180;
    var vars = [
      "--u-bg:" + t.bg,
      "--u-surface:" + t.surface,
      "--u-surface2:" + t.surface2,
      "--u-ink:" + t.ink,
      "--u-muted:" + t.muted,
      "--u-line:" + t.line,
      "--u-accent:" + t.accent,
      "--u-accent-ink:" + t.accentInk,
      "--u-radius:" + t.radius,
      "--u-shadow:" + t.shadow,
      "--u-border:" + t.border,
      "--u-font:" + t.font,
      "--u-mono:" + t.mono,
      "--u-tracking:" + t.tracking,
      "--u-glow:" + (t.glow ? "0 0 22px " + rgba(t.accent, 0.55) : "none"),
      "--u-width:" + w + "px"
    ];
    if (L && motionOn) vars.push(A.uiLang.motionVars(L));
    return vars.join(";").replace(/"/g, "'");
  }

  /* ---------- 组件片段 ---------- */
  function brand(style, t) {
    return '<div class="uip-brand"><span class="uip-mark">艺</span><span class="uip-brandname">' +
      esc(style.name.zh) + '</span></div>';
  }

  function artComposition(t, cls) {
    var c = t.swatches;
    return '<div class="uip-art-block ' + (cls || "") + '">' +
      '<i class="uip-shape uip-shape-a" style="background:' + c[2] + '"></i>' +
      '<i class="uip-shape uip-shape-b" style="background:' + c[3] + '"></i>' +
      '<i class="uip-shape uip-shape-c" style="background:' + c[4] + '"></i>' +
    '</div>';
  }

  /* ---------- 视觉证据：用该风格自己的作品 / 程序样张，而不是抽象色块 ---------- */
  function mediaHTML(style, g) {
    // web 类样张本身就是用该平台真实令牌渲染的迷你站点，比抽象母题更有辨识度
    return A.specimen.render(style, { eager: true });
  }

  function visualArt(style, g, t, cls, crop) {
    return '<div class="uip-art-block uip-evidence ' + (cls || "") + '" data-frame="' + g.frame +
      '" data-crop="' + (crop || 0) + '">' +
      '<div class="uip-media">' + mediaHTML(style, g) + '</div>' +
      '<div class="uip-corner-wrap">' + A.motif.cornerSVG(g) + '</div>' +
      '<span class="uip-evidence-tag">' + (style.hasImage ? "馆藏原作" : "程序样张") + '</span>' +
    '</div>';
  }

  function thumbArt(style, g, t, i) {
    return '<div class="uip-thumb uip-evidence" data-frame="' + g.frame + '" data-crop="' + (i % 3) + '">' +
      '<div class="uip-media">' + mediaHTML(style, g) + '</div>' +
      '<div class="uip-corner-wrap">' + A.motif.cornerSVG(g) + '</div>' +
    '</div>';
  }

  function grammarTag(g) {
    return '<span class="uip-grammar-tag">视觉语法 · ' + esc(g.label) + '</span>';
  }

  function divider(g) {
    return '<div class="uip-divider" data-rule="' + g.rule + '">' + A.motif.dividerSVG(g) + '</div>';
  }

  function swatches(t) {
    return '<div class="uip-swatches">' + t.swatches.map(function (c) {
      return '<i style="background:' + c + '"></i>';
    }).join("") + '</div>';
  }

  function landing(style, t, g, plain, L, view) {
    var kicker = t.presetKicker || (style.name.en + " · " + style.periodText);
    var art = plain ? artComposition(t, "uip-art-hero") : visualArt(style, g, t, "uip-art-hero", 0);
    var cards = [0, 1, 2].map(function (i) {
      var thumb = plain ? '<div class="uip-thumb"></div>' : thumbArt(style, g, t, i);
      return '<article class="uip-card uip-fx" style="--u-i:' + (5 + i) + '">' + thumb +
        '<h3>' + esc(style.traits[i] || "组件示例") + '</h3>' +
        '<p>用该风格的间距、边框与色阶组织信息。</p>' +
        '<span class="uip-link">了解更多 →</span></article>';
    }).join("");
    return '' +
      '<div class="uip-screen uip-landing">' +
        A.uiLang.decor(style, view, L) +
        '<header class="uip-nav uip-fx" style="--u-i:0">' + brand(style, t) +
          '<nav class="uip-links"><span>作品</span><span>方法</span><span>价格</span><span>文档</span></nav>' +
          '<span class="uip-btn uip-btn-sm">开始使用</span>' +
        '</header>' +
        '<section class="uip-hero">' +
          '<div class="uip-hero-copy">' +
            (plain ? '' : grammarTag(g)) +
            '<span class="uip-kicker">' + esc(kicker) + '</span>' +
            '<h1 class="uip-h1 uip-fx" style="--u-i:1">' + esc(style.summary) + '</h1>' +
            '<p class="uip-lead uip-fx" style="--u-i:2">' + esc(style.traits.slice(0, 3).join(' · ')) + '。以这套视觉语言搭建的产品界面。</p>' +
            '<div class="uip-actions uip-fx" style="--u-i:3">' +
              '<span class="uip-btn">查看方案</span>' +
              '<span class="uip-btn uip-btn-ghost">对比风格</span>' +
            '</div>' +
            '<div class="uip-meta">' + swatches(t) + '<span>' + esc(style.periodText) + '</span></div>' +
          '</div>' +
          '<div class="uip-hero-art uip-fx" style="--u-i:2">' + art +
            '<div class="uip-art-caption">' + esc(style.categoryLabel) + ' / ' + esc((style.regionLabels || [])[0] || "") + '</div>' +
          '</div>' +
        '</section>' +
        (plain ? '' : divider(g)) +
        '<section class="uip-stats uip-fx" style="--u-i:4">' +
          ['12', '48', '96%'].map(function (v, i) {
            return '<div class="uip-stat"><b>' + v + '</b><span>' + ['组件', '页面', '一致性'][i] + '</span></div>';
          }).join("") +
        '</section>' +
        '<section class="uip-cards">' + cards + '</section>' +
        '<footer class="uip-foot"><span>' + esc(style.name.zh) + ' · 界面演示</span><span>Art Atlas</span></footer>' +
      '</div>';
  }

  function dashboard(style, t, g, plain, L, view) {
    var avatar = plain ? 'Y' : '<span class="uip-avatar-media">' + mediaHTML(style, g) + '</span>';
    var sideMotif = plain ? '' : '<div class="uip-side-motif">' + A.motif.cornerSVG(g) + '</div>';
    return '' +
      '<div class="uip-screen uip-dash">' +
        A.uiLang.decor(style, view, L) +
        '<aside class="uip-side uip-fx" style="--u-i:0">' + brand(style, t) +
          '<nav class="uip-side-nav">' +
            ['总览', '项目', '素材', '设置'].map(function (x, i) {
              return '<span class="' + (i === 0 ? "is-active" : "") + '">' + x + '</span>';
            }).join("") +
          '</nav>' + sideMotif +
          '<div class="uip-side-foot">' + esc(style.name.zh) + '</div>' +
        '</aside>' +
        '<main class="uip-main">' +
          '<div class="uip-topbar uip-fx" style="--u-i:1"><b>总览</b><div class="uip-search">搜索项目、素材…</div><span class="uip-avatar">' + avatar + '</span></div>' +
          (plain ? '' : '<div class="uip-dash-divider">' + A.motif.dividerSVG(g) + '</div>') +
          '<div class="uip-kpis uip-fx" style="--u-i:2">' +
            [['活跃项目', '18', '+3'], ['本周新增', '26', '+12%'], ['平均时长', '4m 32s', '-8%']].map(function (k) {
              return '<div class="uip-kpi"><span>' + k[0] + '</span><b>' + k[1] + '</b><em>' + k[2] + '</em></div>';
            }).join("") +
          '</div>' +
          '<div class="uip-panels uip-fx" style="--u-i:3">' +
            '<div class="uip-panel uip-chart"><h4>近七日活动</h4>' +
              A.uiLang.chart(style, [42, 66, 38, 78, 54, 88, 62], L) + '</div>' +
            '<div class="uip-panel uip-list"><h4>最近条目</h4>' +
              ['结构梳理', '配色校准', '组件归档'].map(function (x, i) {
                return '<div class="uip-row"><span class="uip-dot"></span><span>' + x + '</span><em>' + (i + 1) + ' 天前</em></div>';
              }).join("") + '</div>' +
          '</div>' +
          '<div class="uip-panel uip-table uip-fx" style="--u-i:4"><h4>项目列表</h4>' +
            '<table><thead><tr><th>名称</th><th>负责人</th><th>状态</th><th>更新</th></tr></thead><tbody>' +
            [['视觉规范', 'Lin', '进行中', '今天'], ['组件库', 'Yao', '已完成', '昨天'], ['落地页', 'Chen', '待开始', '2 天前']].map(function (r) {
              return '<tr>' + r.map(function (c, i) {
                return i === 2 ? '<td><span class="uip-tag">' + c + '</span></td>' : '<td>' + c + '</td>';
              }).join("") + '</tr>';
            }).join("") +
            '</tbody></table>' +
          '</div>' +
        '</main>' +
      '</div>';
  }

  function form(style, t, g, plain, L, view) {
    var sideArt = plain ? artComposition(t, "uip-art-sm") : visualArt(style, g, t, "uip-art-sm", 1);
    return '' +
      '<div class="uip-screen uip-form">' +
        A.uiLang.decor(style, view, L) +
        '<div class="uip-form-card uip-fx" style="--u-i:1">' + brand(style, t) +
          (plain ? '' : grammarTag(g)) +
          '<h2>' + esc(style.name.zh) + ' · 登录</h2>' +
          '<p class="uip-lead">用该风格的输入框、按钮与提示样式。</p>' +
          '<label class="uip-field"><span>邮箱</span><i>you@example.com</i></label>' +
          '<label class="uip-field"><span>密码</span><i>••••••••</i></label>' +
          '<label class="uip-check"><i></i><span>记住这台设备</span></label>' +
          '<span class="uip-btn uip-btn-block">继续</span>' +
          '<div class="uip-alt">或使用 SSO 登录</div>' +
          '<div class="uip-foot-note">' + esc(style.traits[0] || "") + '</div>' +
        '</div>' +
        '<div class="uip-form-side uip-fx" style="--u-i:2">' + sideArt +
          '<div class="uip-quote">“' + esc(style.summary) + '”</div>' +
          '<div class="uip-meta">' + swatches(t) + '</div>' +
          (plain ? '' : '<div class="uip-form-motif">' + A.motif.cornerSVG(g) + '</div>') +
        '</div>' +
      '</div>';
  }

  /* ==========================================================
     组件画廊：原生控件 + 令牌驱动，真实状态与快照状态同屏对照
     ========================================================== */
  function galleryBody(style, t, g, plain, L, view) {
    var gi = 0;
    var section = function (title, note, body) {
      var i = gi++;
      return '<section class="uip-g-card uip-fx" style="--u-i:' + (i + 1) + '">' +
        '<div class="uip-g-head"><h4>' + esc(title) + '</h4>' +
        '<span>' + esc(note) + '</span></div>' + body + '</section>';
    };
    var buttons = section("按钮", "默认 / 悬停 / 聚焦 / 禁用",
      '<div class="uip-g-row">' +
        '<button type="button" class="uip-g-btn">主要操作</button>' +
        '<button type="button" class="uip-g-btn is-hover">悬停快照</button>' +
        '<button type="button" class="uip-g-btn is-focus">聚焦快照</button>' +
        '<button type="button" class="uip-g-btn" disabled>禁用</button>' +
      '</div>' +
      '<div class="uip-g-row">' +
        '<button type="button" class="uip-g-btn uip-g-btn-ghost">次要操作</button>' +
        '<button type="button" class="uip-g-btn uip-g-btn-ghost" disabled>次要禁用</button>' +
        '<button type="button" class="uip-g-btn uip-g-btn-sm">小按钮</button>' +
      '</div>' +
      '<p class="uip-g-hint">试试真实交互：鼠标悬停、Tab 聚焦、点击「打开弹窗」。</p>' +
      '<div class="uip-g-row"><button type="button" class="uip-g-btn uip-g-live" data-uip-open>打开弹窗</button></div>');

    var inputs = section("输入框", "默认 / 聚焦 / 禁用 / 错误",
      '<div class="uip-g-fields">' +
        '<label class="uip-g-field"><span>邮箱</span><input type="email" class="uip-g-input" placeholder="name@example.com"></label>' +
        '<label class="uip-g-field"><span>聚焦快照</span><input type="text" class="uip-g-input is-focus" value="已聚焦"></label>' +
        '<label class="uip-g-field"><span>禁用</span><input type="text" class="uip-g-input" value="不可编辑" disabled></label>' +
        '<label class="uip-g-field"><span>校验错误</span><input type="text" class="uip-g-input is-error" value="格式不正确"><em>请输入有效邮箱</em></label>' +
      '</div>');

    var tags = section("标签与状态", "语义色只做轻量区分",
      '<div class="uip-g-row">' +
        ['<span class="uip-g-tag">默认</span>', '<span class="uip-g-tag is-accent">进行中</span>',
         '<span class="uip-g-tag is-ok">已完成</span>', '<span class="uip-g-tag is-warn">待审核</span>'].join("") +
      '</div>' +
      '<div class="uip-g-row"><label class="uip-g-check"><input type="checkbox" checked><span>接收更新</span></label>' +
      '<label class="uip-g-check"><input type="checkbox"><span>仅看差异</span></label></div>');

    var alerts = section("提示条", "role=status / alert",
      '<div class="uip-g-alert" role="status"><b>提示</b><span>设计令牌已更新，组件会自动跟随。</span></div>' +
      '<div class="uip-g-alert is-ok" role="status"><b>成功</b><span>主题包已导出。</span></div>' +
      '<div class="uip-g-alert is-warn" role="alert"><b>注意</b><span>当前对比度低于 AA，建议调整文字颜色。</span></div>');

    var table = section("数据表格", "边框、密度与斑马纹",
      '<table class="uip-g-table"><thead><tr><th>条目</th><th>类型</th><th>状态</th><th>数值</th></tr></thead><tbody>' +
      [["色彩", "color", "已通过", "12"], ["排版", "type", "已通过", "6"], ["间距", "dimension", "待复核", "8"],
       ["投影", "shadow", "已通过", "3"]].map(function (r) {
        return "<tr><td>" + r[0] + "</td><td>" + r[1] + '</td><td><span class="uip-g-tag ' +
          (r[2] === "已通过" ? "is-ok" : "is-warn") + '">' + r[2] + "</span></td><td>" + r[3] + "</td></tr>";
      }).join("") + '</tbody></table>');

    var swatchBar = '<div class="uip-g-scale">' + t.swatches.map(function (c) {
      return '<i style="background:' + c + '"></i>';
    }).join("") + '</div>';

    return '<div class="uip-screen uip-gallery">' +
      A.uiLang.decor(style, view, L) +
      '<header class="uip-gallery-head uip-fx" style="--u-i:0">' + brand(style, t) +
        (plain ? '' : grammarTag(g)) +
        '<span class="uip-kicker">Component Gallery · ' + esc(style.name.en) + '</span>' + swatchBar +
        (plain ? '' : '<div class="uip-gallery-motif">' + A.motif.cornerSVG(g) + '</div>') +
      '</header>' +
      '<div class="uip-gallery-grid">' + buttons + inputs + tags + alerts + table + '</div>' +
      '<footer class="uip-foot"><span>' + esc(style.name.zh) + ' · 组件画廊</span><span>Tab 可达 / Esc 关闭弹窗</span></footer>' +
      '<div class="uip-g-modal" id="uip-gallery-modal" hidden>' +
        '<div class="uip-g-modal-card" role="dialog" aria-modal="true" aria-label="示例弹窗">' +
          '<h3>' + esc(style.name.zh) + ' · 对话框</h3>' +
          '<p class="uip-lead">这是一张由同一套令牌渲染的弹窗，用来检查遮罩、圆角、投影与按钮层级。</p>' +
          '<div class="uip-g-row uip-g-row-end">' +
            '<button type="button" class="uip-g-btn uip-g-btn-ghost" data-uip-close>取消</button>' +
            '<button type="button" class="uip-g-btn" data-uip-close>确认</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function rootAttrs(t, band, g, plain, view, L, motionOn, style) {
    var V = L.variant || {};
    /* 风格签名：由 uidna.js 从这条风格自己的 traits / 关键词提炼，见 views.css 的 data-dna-* 层 */
    var dna = (!plain && style && A.uiDna) ? A.uiDna.attrs(style) : "";
    return ' data-theme="' + (t.dark ? "dark" : "light") + '" data-w="' + band +
      '" data-pattern="' + (t.pattern || "none") + '"' +
      (plain ? ' data-grammar="none"' :
        ' data-grammar="' + g.key + '" data-texture="' + g.texture +
        '" data-layout="' + g.layout + '" data-frame="' + g.frame +
        '" data-rule="' + g.rule + '"') +
      ' data-skin="' + L.key + '" data-view="' + view +
      '" data-motion="' + L.motionKey + '" data-seed="' + L.params.seed +
      '" data-motion-on="' + (motionOn ? "1" : "0") + '"' +
      /* 条目级设计变体：同族条目靠这十个维度彼此区分；纯令牌模式下不加 */
      (plain ? "" :
        ' data-v-skel="' + V.skel + '" data-v-btn="' + V.btn + '" data-v-card="' + V.card +
        '" data-v-title="' + V.title + '" data-v-density="' + V.density +
        '" data-v-media="' + V.media + '" data-v-decor="' + V.decor +
        '" data-v-bars="' + V.bars + '" data-v-nav="' + V.nav + '" data-v-stat="' + V.stat + '"' + dna);
  }

  function motifBackdrop(g, plain) {
    return plain ? '' : '<div class="uip-motif-bg" aria-hidden="true">' + A.motif.cornerSVG(g) + '</div>';
  }

  function gallery(style, opts) {
    opts = opts || {};
    var t = tokens(style, opts.theme || "auto");
    var L = language(style, opts);
    var plain = L.plain, g = L.grammar;
    var motionOn = opts.motion !== false && !plain;
    var w = opts.width || 1180;
    var band = opts.band || (w <= 480 ? "phone" : w <= 900 ? "tablet" : "desktop");
    return '<div class="uip-root"' + rootAttrs(t, band, g, plain, "gallery", L, motionOn, style) +
      ' style="width:100%;' + rootStyle(t, opts, L, motionOn) + '">' +
      motifBackdrop(g, plain) + galleryBody(style, t, g, plain, L, "gallery") + '</div>';
  }

  var LAYOUTS = { landing: landing, dashboard: dashboard, form: form };

  function render(style, opts) {
    opts = opts || {};
    var t = tokens(style, opts.theme || "auto");
    var L = language(style, opts);
    var plain = L.plain, g = L.grammar;
    var motionOn = opts.motion !== false && !plain;
    var view = LAYOUTS[opts.layout] ? opts.layout : "landing";
    var w = (opts.width || 1180);
    var band = w <= 480 ? "phone" : w <= 900 ? "tablet" : "desktop";
    return '<div class="uip-root"' + rootAttrs(t, band, g, plain, view, L, motionOn, style) +
      ' style="' + rootStyle(t, opts, L, motionOn) + '">' +
      motifBackdrop(g, plain) + LAYOUTS[view](style, t, g, plain, L, view) + '</div>';
  }

  /* ---------- 令牌导出 ---------- */
  function cssVars(style, theme) {
    var t = tokens(style, theme || "auto");
    return [
      "/* " + style.name.zh + " · " + style.name.en + " */",
      ":root {",
      "  --bg: " + t.bg + ";",
      "  --surface: " + t.surface + ";",
      "  --surface-2: " + t.surface2 + ";",
      "  --text: " + t.ink + ";",
      "  --text-muted: " + t.muted + ";",
      "  --line: " + t.line + ";",
      "  --accent: " + t.accent + ";",
      "  --accent-contrast: " + t.accentInk + ";",
      "  --radius: " + t.radius + ";",
      "  --border: " + t.border + ";",
      "  --shadow: " + t.shadow + ";",
      "  --font-sans: " + t.font + ";",
      "  --font-mono: " + t.mono + ";",
      "  --tracking: " + t.tracking + ";",
      "}"
    ].join("\n");
  }

  function jsonTokens(style, theme) {
    var t = tokens(style, theme || "auto");
    return JSON.stringify({
      style: { id: style.id, zh: style.name.zh, en: style.name.en },
      theme: t.dark ? "dark" : "light",
      color: { bg: t.bg, surface: t.surface, surface2: t.surface2, text: t.ink, muted: t.muted, line: t.line, accent: t.accent, accentContrast: t.accentInk },
      shape: { radius: t.radius, border: t.border, shadow: t.shadow },
      type: { family: t.font, mono: t.mono, tracking: t.tracking },
      swatches: t.swatches
    }, null, 2);
  }

  /* ==========================================================
     设计规格：色阶、排版、间距、圆角、阴影阶梯
     全部由现有令牌确定性推导，不需要为 217 条新增字段。
     ========================================================== */

  /* sRGB ↔ OKLab（Björn Ottosson 的系数），用于保持色相地拉伸亮度 */
  function srgbToLinear(v) {
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }

  function linearToSrgb(v) {
    return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  }

  function hex2oklab(hex) {
    var c = hex2rgb(hex);
    var r = srgbToLinear(c.r / 255), g = srgbToLinear(c.g / 255), b = srgbToLinear(c.b / 255);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return {
      L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    };
  }

  function oklab2hex(o) {
    var l_ = o.L + 0.3963377774 * o.a + 0.2158037573 * o.b;
    var m_ = o.L - 0.1055613458 * o.a - 0.0638541728 * o.b;
    var s_ = o.L - 0.0894841775 * o.a - 1.2914855480 * o.b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    var r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    var g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    var b = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    return rgb2hex({
      r: Math.max(0, Math.min(1, linearToSrgb(r))) * 255,
      g: Math.max(0, Math.min(1, linearToSrgb(g))) * 255,
      b: Math.max(0, Math.min(1, linearToSrgb(b))) * 255
    });
  }

  /* 50 最浅、500 保留原色、900 最深；亮度严格单调 */
  function colorScale(accent) {
    var lab = hex2oklab(accent);
    var L = Math.max(0.06, Math.min(0.97, lab.L));
    var up = [0.94, 0.84, 0.68, 0.48, 0.22];   // 50 → 400，向白端插值
    var down = [0.20, 0.40, 0.58, 0.76];        // 600 → 900，向黑端插值
    var steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    var out = {};
    var make = function (targetL) {
      var span = Math.max(L, 1 - L, 0.01);
      var proximity = Math.max(0.04, 1 - Math.abs(targetL - L) / span);
      var chroma = 0.12 + 0.88 * proximity;
      return oklab2hex({ L: targetL, a: lab.a * chroma, b: lab.b * chroma });
    };
    steps.forEach(function (k, i) {
      if (i < 5) out[k] = make(L + (1 - L) * up[i]);
      else if (i === 5) out[k] = accent;
      else out[k] = make(L * (1 - down[i - 6]));
    });

    // 用 WCAG 相对亮度复核：极端的 a/b 可能让亮度倒挂，向白/黑微调修回来
    var lum = global.ART_ATLAS.a11y ? global.ART_ATLAS.a11y.luminance : luminance;
    for (var i = steps.length - 1; i > 0; i--) {
      var darker = out[steps[i]], lighter = out[steps[i - 1]];
      var guard = 0;
      while (lum(darker) >= lum(lighter) && guard < 12) {
        darker = mix(darker, "#000000", 0.08);
        guard++;
      }
      out[steps[i]] = darker;
    }
    return out;
  }

  function typography(t) {
    var classical = t.mood === "classical" || t.mood === "historic";
    var sizes = { display: 44, h1: 34, h2: 26, h3: 20, body: 14, caption: 11.5 };
    var weights = { display: 600, h1: 600, h2: 600, h3: 500, body: 400, caption: 400 };
    var out = {};
    Object.keys(sizes).forEach(function (k) {
      var size = sizes[k];
      if (t.mood === "digital" && k === "display") size = 40;
      out[k] = {
        size: size + "px",
        lineHeight: k === "display" ? "1.1" : k === "h1" ? "1.18" : k === "body" ? "1.62" : "1.42",
        weight: weights[k] + (classical && weights[k] >= 600 ? 100 : 0),
        tracking: k === "caption" ? "0.02em" : t.tracking
      };
    });
    return out;
  }

  function spacing() {
    return { xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", "2xl": "32px", "3xl": "48px", "4xl": "64px" };
  }

  function radii(t) {
    var base = parseFloat(t.radius) || 0;
    var px = function (v) { return Math.round(v) + "px"; };
    return { none: "0px", sm: px(base * 0.5), md: px(base), lg: px(base * 1.75), pill: "999px" };
  }

  function shadows(t) {
    var ink = t.dark ? "#000000" : t.ink;
    return {
      sm: "0 1px 2px " + rgba(ink, 0.08),
      md: "0 6px 18px " + rgba(ink, 0.12),
      lg: "0 18px 48px " + rgba(ink, 0.2)
    };
  }

  function spec(style, theme) {
    var t = tokens(style, theme || "auto");
    return {
      meta: {
        id: style.id,
        zh: style.name.zh,
        en: style.name.en,
        theme: t.dark ? "dark" : "light"
      },
      tokens: t,
      scale: colorScale(t.accent),
      typography: typography(t),
      spacing: spacing(),
      radii: radii(t),
      shadows: shadows(t),
      audit: global.ART_ATLAS.a11y ? global.ART_ATLAS.a11y.audit(t) : []
    };
  }

  /* ==========================================================
     主题导出：CSS / SCSS / Tailwind / W3C Design Tokens
     ========================================================== */

  function q(v) { return '"' + String(v).replace(/"/g, '\\"') + '"'; }

  function themeCSS(sp) {
    var t = sp.tokens, lines = [
      "/* " + sp.meta.zh + " · " + sp.meta.en + " · " + sp.meta.theme + " */",
      ":root {",
      "  --bg: " + t.bg + ";",
      "  --surface: " + t.surface + ";",
      "  --surface-2: " + t.surface2 + ";",
      "  --text: " + t.ink + ";",
      "  --text-muted: " + t.muted + ";",
      "  --line: " + t.line + ";",
      "  --accent: " + t.accent + ";",
      "  --accent-contrast: " + t.accentInk + ";",
      "  --radius: " + t.radius + ";",
      "  --border: " + t.border + ";",
      "  --shadow: " + t.shadow + ";",
      "  --font-sans: " + t.font + ";",
      "  --font-mono: " + t.mono + ";",
      "  --tracking: " + t.tracking + ";",
      ""
    ];
    Object.keys(sp.scale).forEach(function (k) { lines.push("  --accent-" + k + ": " + sp.scale[k] + ";"); });
    lines.push("");
    Object.keys(sp.typography).forEach(function (k) {
      var ty = sp.typography[k];
      lines.push("  --text-" + k + ": " + ty.size + ";");
      lines.push("  --leading-" + k + ": " + ty.lineHeight + ";");
    });
    lines.push("");
    Object.keys(sp.spacing).forEach(function (k) { lines.push("  --space-" + k + ": " + sp.spacing[k] + ";"); });
    Object.keys(sp.radii).forEach(function (k) { lines.push("  --radius-" + k + ": " + sp.radii[k] + ";"); });
    Object.keys(sp.shadows).forEach(function (k) { lines.push("  --shadow-" + k + ": " + sp.shadows[k] + ";"); });
    lines.push("}");
    return lines.join("\n");
  }

  function themeSCSS(sp) {
    var lines = ["// " + sp.meta.zh + " · " + sp.meta.en, "$art-atlas: (", '  "color": ('];
    var colors = {
      bg: sp.tokens.bg, surface: sp.tokens.surface, "surface-2": sp.tokens.surface2,
      text: sp.tokens.ink, muted: sp.tokens.muted, line: sp.tokens.line,
      accent: sp.tokens.accent, "accent-contrast": sp.tokens.accentInk
    };
    Object.keys(colors).forEach(function (k) { lines.push("    " + q(k) + ": " + colors[k] + ","); });
    lines.push('  ),', '  "accent-scale": (');
    Object.keys(sp.scale).forEach(function (k) { lines.push("    " + q(k) + ": " + sp.scale[k] + ","); });
    lines.push('  ),', '  "space": (');
    Object.keys(sp.spacing).forEach(function (k) { lines.push("    " + q(k) + ": " + sp.spacing[k] + ","); });
    lines.push('  ),', '  "radius": (');
    Object.keys(sp.radii).forEach(function (k) { lines.push("    " + q(k) + ": " + sp.radii[k] + ","); });
    lines.push('  ),', '  "shadow": (');
    Object.keys(sp.shadows).forEach(function (k) { lines.push("    " + q(k) + ": (" + sp.shadows[k] + "),"); });
    lines.push("  )", ");", "", "// 用法：color: map-get(map-get($art-atlas, \"color\"), \"accent\");");
    return lines.join("\n");
  }

  function themeTailwind(sp) {
    var lines = [
      "/** " + sp.meta.zh + " · " + sp.meta.en + " — Tailwind theme extension */",
      "/** @type {import('tailwindcss').Config} */",
      "module.exports = {",
      "  theme: { extend: {",
      "    colors: {",
      "      canvas: " + q(sp.tokens.bg) + ",",
      "      surface: " + q(sp.tokens.surface) + ",",
      "      ink: " + q(sp.tokens.ink) + ",",
      "      muted: " + q(sp.tokens.muted) + ",",
      "      line: " + q(sp.tokens.line) + ",",
      "      accent: {"
    ];
    Object.keys(sp.scale).forEach(function (k) {
      lines.push("        " + q(k) + ": " + q(sp.scale[k]) + ",");
    });
    lines.push('        DEFAULT: ' + q(sp.tokens.accent) + ",", "        contrast: " + q(sp.tokens.accentInk), "      }", "    },", "    borderRadius: {");
    Object.keys(sp.radii).forEach(function (k) { lines.push("      " + q(k) + ": " + q(sp.radii[k]) + ","); });
    lines.push("    },", "    spacing: {");
    Object.keys(sp.spacing).forEach(function (k) { lines.push("      " + q(k) + ": " + q(sp.spacing[k]) + ","); });
    lines.push("    },", "    boxShadow: {");
    Object.keys(sp.shadows).forEach(function (k) { lines.push("      " + q(k) + ": " + q(sp.shadows[k]) + ","); });
    lines.push("    },", "    fontFamily: { sans: [" + q(sp.tokens.font) + "], mono: [" + q(sp.tokens.mono) + "] },", "    fontSize: {");
    Object.keys(sp.typography).forEach(function (k) {
      var ty = sp.typography[k];
      lines.push("      " + q(k) + ": [" + q(ty.size) + ", { lineHeight: " + q(ty.lineHeight) + ", fontWeight: " + q(ty.weight) + " }], ");
    });
    lines.push("    }", "  } }", "};");
    return lines.join("\n");
  }

  function themeW3C(sp) {
    var color = function (v, desc) {
      return { $type: "color", $value: v, $description: desc || "" };
    };
    var dim = function (v) { return { $type: "dimension", $value: v }; };
    var out = {
      $description: sp.meta.zh + " (" + sp.meta.en + ") · " + sp.meta.theme + " · generated by Art Atlas",
      color: {
        bg: color(sp.tokens.bg), surface: color(sp.tokens.surface),
        "surface-2": color(sp.tokens.surface2), text: color(sp.tokens.ink),
        muted: color(sp.tokens.muted), line: color(sp.tokens.line),
        "accent-contrast": color(sp.tokens.accentInk),
        accent: { $type: "color", $description: "强调色梯度", $value: {} }
      },
      dimension: { spacing: {}, radius: {} },
      typography: {},
      shadow: {}
    };
    Object.keys(sp.scale).forEach(function (k) { out.color.accent.$value[k] = color(sp.scale[k]); });
    out.color.accent.$value.DEFAULT = color(sp.tokens.accent);
    Object.keys(sp.spacing).forEach(function (k) { out.dimension.spacing[k] = dim(sp.spacing[k]); });
    Object.keys(sp.radii).forEach(function (k) { out.dimension.radius[k] = dim(sp.radii[k]); });
    Object.keys(sp.typography).forEach(function (k) {
      var ty = sp.typography[k];
      out.typography[k] = {
        $type: "typography",
        $value: {
          fontFamily: sp.tokens.font,
          fontSize: ty.size,
          fontWeight: String(ty.weight),
          lineHeight: ty.lineHeight,
          letterSpacing: ty.tracking
        }
      };
    });
    Object.keys(sp.shadows).forEach(function (k) {
      out.shadow[k] = { $type: "shadow", $value: sp.shadows[k] };
    });
    return JSON.stringify(out, null, 2);
  }

  function themeFormats(style, theme) {
    var sp = spec(style, theme);
    return [
      { key: "css", label: "CSS 变量", ext: "css", type: "text/css;charset=utf-8", text: themeCSS(sp) },
      { key: "scss", label: "SCSS map", ext: "scss", type: "text/plain;charset=utf-8", text: themeSCSS(sp) },
      { key: "tailwind", label: "Tailwind config", ext: "js", type: "text/javascript;charset=utf-8", text: themeTailwind(sp) },
      { key: "w3c", label: "W3C Design Tokens", ext: "json", type: "application/json;charset=utf-8", text: themeW3C(sp) }
    ];
  }

  A.uiPreview = {
    tokens: tokens,
    render: render,
    cssVars: cssVars,
    jsonTokens: jsonTokens,
    spec: spec,
    colorScale: colorScale,
    themeFormats: themeFormats,
    gallery: gallery,
    grammar: function (style) { return A.motif.resolve(style); },
    language: language,
    layouts: ["landing", "dashboard", "form"]
  };
})(window);
