/* 风格签名 —— 每条风格从自身特征里长出来的个性处理
   0.8.0 的十条变体是哈希派生的（保证 217 条不重样，但那一手不是这条风格自己的意思）。
   这里补上语义层：读这条风格的 traits / description / keywords / 年代，
   判断它的标题气质、母题符号、线条气质、表面质感与动势，
   uipreview 把它们写到根节点 data-dna-*，由 views.css 的签名层落成真实样式。

   拿不准就不硬猜：关键词匹配不到时按年代与类别取保守默认（source: "fallback"）。 */

(function (global) {
  var A = global.ART_ATLAS || (global.ART_ATLAS = {});

  /* FNV-1a + murmur3 终结器（和 uilang 同款，避免普通乘法丢低位） */
  function hash(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }

  function textOf(style) {
    return [
      style.name && style.name.zh,
      style.name && style.name.en,
      style.summary || "",
      style.description || "",
      (style.traits || []).join(" "),
      (style.keywords || []).join(" "),
      style.origin || "",
      style.categoryLabel || "",
      style.periodText || ""
    ].join("  ");
  }

  /* ---------- 五维：每一项都有「看得见的后果」 ---------- */

  var DIMS = [
    {
      key: "head",
      label: "标题气质",
      values: {
        serif: {
          label: "衬线",
          re: /(^|[^无])衬线|宋体|明朝体|罗马|手抄|抄本|经卷|雕版|刻本|古籍|碑刻|碑铭|铅字|书籍|印刷体|Garamond|serif|roman|blackletter/gi
        },
        hand: {
          label: "书写",
          re: /书法|草书|行书|手写|手迹|笔迹|题跋|毛笔|手绘字|涂鸦|graffiti|calligraph|handwrit/gi
        },
        mono: {
          label: "等宽",
          re: /像素|点阵|等宽|终端|代码|数码|电子|机器|故障|terminal|pixel|monospace|code|8.?bit|16.?位/gi
        },
        display: {
          label: "海报展示",
          re: /海报|招贴|宣传画|标题字|粗黑|超粗|粗体|大字|展示|招牌|标语|广告|封面|pop|poster|display|headline|bold/gi
        },
        sans: {
          label: "几何无衬线",
          re: /无衬线|黑体|几何|现代主义|瑞士|网格|包豪斯|功能主义|国际主义|极简|扁平|清爽|干净|sans|geometric|helvetica|minimal/gi
        }
      },
      fallback: function (style, h) {
        var y = style.period ? style.period.start : 1900;
        var pool;
        if (style.category === "digital" || style.category === "design" || y >= 1990) pool = ["sans", "display", "mono", "sans"];
        else if (y >= 1900) pool = ["sans", "display", "serif"];
        else if (y >= 1400) pool = ["serif", "serif", "sans"];
        else pool = ["serif", "serif", "hand"];
        return pool[h % pool.length];
      }
    },
    {
      key: "mark",
      label: "母题符号",
      values: {
        seal: { label: "印", glyph: "▣", re: /印(?!象)|篆|朱文|白文|落款|图章|钤|印鉴|封泥|玺|seal|stamp/gi },
        wave: { label: "水波", glyph: "≈", re: /波|浪|水纹|涟漪|漩涡|旋涡|云纹|流线|潮|wave|ripple|current/gi },
        flora: { label: "花叶", glyph: "✿", re: /花卉|花朵|花鸟|花草|花纹|花形|卷草|忍冬|玫瑰|莲|藤|蔓|叶|植物|棕榈|竹|菊|梅|flora|flower|leaf|vine|lily|rose/gi },
        star: { label: "星芒", glyph: "✦", re: /星|芒|放射|太阳|曜|光芒|旭|sun|star|ray|radial|burst/gi },
        geo: { label: "几何", glyph: "▲", re: /几何|三角|方形|正方|菱|矩形|方块|色块|构成|条纹|格纹|基本形|原色|geometric|square|circle|triangle|grid/gi },
        line: { label: "线条", glyph: "╱", re: /线条|线描|描边|轮廓|勾勒|笔触|轮廓线|line|contour|outline|stroke/gi },
        dot: { label: "点", glyph: "●", re: /网点|点彩|斑点|圆点|点阵|珠|halftone|dot|pointill|speckle/gi },
        arch: { label: "拱", glyph: "◠", re: /拱|穹|券|柱|圆顶|穹顶|塔|殿堂|arch|dome|vault|colonn/gi },
        crest: { label: "徽章", glyph: "❖", re: /徽|纹章|盾|冠|臂|crest|emblem|shield|herald/gi },
        mask: { label: "图腾", glyph: "◉", re: /面具|图腾|兽面|神兽|脸谱|神像|mask|totem|beast|demon/gi },
        knot: { label: "结", glyph: "∞", re: /缠枝|交织|编织|编织纹|绦|带饰|knot|interlac|braid/gi },
        blade: { label: "切角", glyph: "◥", re: /刃|刀|切角|斜切|锋刃|blade|cut.?corner/gi },
        flame: { label: "火", glyph: "✸", re: /火|焰|灯|光焰|flame|fire/gi }
      },
      fallback: function (style, h) {
        var pool = ["geo", "line", "dot", "star", "wave", "flora", "arch", "crest"];
        return pool[h % pool.length];
      }
    },
    {
      key: "stroke",
      label: "线条气质",
      values: {
        brush: {
          label: "笔触",
          re: /笔触|毛笔|写意|水墨|泼墨|飞白|草书|行书|手绘|手写|笔意|墨迹|皴|brush|painterly/gi
        },
        fine: {
          label: "细线",
          re: /细线|纤细|工细|精微|细密|工笔|白描|线描|精细|细腻|细致|勾勒|thin|fine|delicate|engrav/gi
        },
        crisp: {
          label: "硬边",
          re: /硬边|锐利|直线|直角|精确|规整|清晰|分明|硬朗|几何|利落|crisp|sharp|precise|hard.?edge/gi
        },
        bold: {
          label: "厚重",
          re: /粗线|粗黑|粗体|粗重|粗野|粗犷|厚重|浓烈|强烈|块面|重彩|浓墨|饱满|bold|heavy|thick|strong/gi
        },
        soft: {
          label: "柔和",
          re: /柔和|晕染|朦胧|渐变|柔化|曲线|圆润|柔光|淡雅|soft|gentle|gradient|blur|mellow/gi
        },
        dotted: {
          label: "点断",
          re: /网点|点阵|虚线|颗粒|斑驳|点彩|dot|stipple|dash|grain|halftone/gi
        },
        broken: {
          label: "碎裂",
          re: /破碎|断裂|锯齿|撕|拼贴|碎片|故障|glitch|broken|collage|tear|fractur/gi
        }
      },
      fallback: function (style, h) {
        var pool = ["fine", "crisp", "bold", "soft", "dotted"];
        return pool[h % pool.length];
      }
    },
    {
      key: "fill",
      label: "表面质感",
      values: {
        ink: { label: "水墨", re: /水墨|墨(?!西)|晕染|洇|宣纸|纸本|留白|淡彩|写意|ink|wash|watercolou?r/gi },
        foil: { label: "金箔", re: /金箔|鎏金|贴金|金色|金底|金属|箔|镀金|光泽|gilt|gold|metallic|sheen|silver|银/gi },
        weave: { label: "细纹", re: /纹织|织物|织锦|刺绣|挂毯|编织|布面|锦缎|绣|textile|weav|tapestry|embroider|fabric|cloth/gi },
        grain: { label: "粗肌理", re: /肌理|颗粒|粗糙|斑驳|风化|混凝土|木纹|粗麻|石质|grain|rough|stone|texture/gi },
        glow: { label: "发光", re: /霓虹|发光|荧光|电子|屏幕|光晕|赛博|全息|glow|neon|screen|cyber|hologram/gi },
        flat: { label: "平涂", re: /平涂|纯色|色块|无阴影|扁平|极简|平面|flat|solid|block|plain|minimal/gi },
        print: { label: "印刷", re: /版画|木刻|蚀刻|孔版|丝网|套色|印刷|雕版|print|woodcut|etch|screenprint|litho/gi },
        collage: { label: "拼贴", re: /拼贴|拼合|蒙太奇|挪用|叠印|照片拼贴|collage|montage|assemblage/gi },
        glass: { label: "透光", re: /玻璃|透明|折射|雾面|glass|transparent|translucent/gi }
      },
      fallback: function (style, h) {
        var y = style.period ? style.period.start : 1900;
        var pool;
        if (y < 1400) pool = ["ink", "weave", "grain"];
        else if (y < 1900) pool = ["ink", "weave", "grain", "flat"];
        else if (y < 1980) pool = ["flat", "print", "flat"];
        else pool = ["flat", "glow", "glass", "flat"];
        return pool[h % pool.length];
      }
    },
    {
      key: "temper",
      label: "动势",
      values: {
        calm: { label: "沉静", re: /对称|静止|均衡|秩序|端庄|稳定|静谧|沉静|静穆|严肃|stable|balance|symmetr|calm|still|harmon/gi },
        brisk: { label: "迅动", re: /速度|动感|运动|旋转|节奏|韵律|倾斜|冲击|势能|流动|dynamic|motion|speed|rhythm|diagonal|kines|energetic/gi },
        ornate: { label: "繁复", re: /繁复|华丽|装饰|满版|布满|铺满|密集|堆叠|繁密|细密|rich|ornate|decorat|flamboyant|baroque/gi },
        raw: { label: "粗放", re: /粗野|未加工|裸露|粗放|生猛|raw|rough|brutal|unfinish|crude/gi }
      },
      fallback: function (style, h) {
        /* 繁复 / 粗放 必须有关键词支撑，拿不准只在沉静与迅动之间取 */
        return ["calm", "brisk"][h % 2];
      }
    }
  ];

  /* ---------- 抽取 ---------- */

  /* 关键词命中的否定语境过滤：
     "装饰被取消" 里的「装饰」不能当成 ornate，"无装饰" 同理。
     命中点前 6 字或后 6 字出现否定词就不计。 */
  var NEG_BEFORE = /无|不|非|没|没有|取消|去除|剥离|消解|反|拒绝|放弃|极少|免|祛|褪|不见|几乎不|摒弃|去除/;
  var NEG_AFTER = /被取消|被剥离|被去除|取消|去除|消失|降低|减少|极少|不为|让位|退场|被压缩|被削减/;

  function countMatches(text, re) {
    re.lastIndex = 0;
    var hits = [], m, guard = 0;
    while ((m = re.exec(text)) !== null && guard++ < 300) {
      if (m[0] === "") { re.lastIndex++; continue; }
      var i = m.index;
      var before = text.slice(Math.max(0, i - 6), i);
      var after = text.slice(i + m[0].length, i + m[0].length + 6);
      if (NEG_BEFORE.test(before) || NEG_AFTER.test(after)) {
        /* 注意：正则带 g，必须继续走 lastIndex，不能 break */
        continue;
      }
      hits.push(m[0]);
    }
    return hits;
  }

  function pick(dim, text, style, h) {
    var best = null, bestN = 0, bestWord = "";
    Object.keys(dim.values).forEach(function (k) {
      var def = dim.values[k];
      var hits = countMatches(text, def.re);
      var n = hits.length;
      if (n > bestN) { bestN = n; best = k; bestWord = hits[0] || ""; }
      else if (n === bestN && n > 0 && best) {
        /* 同分用哈希打破平局，保证确定性 */
        if (h % 2 === 0) { best = k; bestWord = hits[0] || ""; }
      }
    });
    if (best) return { value: best, source: "keyword", word: bestWord };
    return { value: dim.fallback(style, h), source: "fallback", word: "" };
  }

  var cache = {};

  function extract(style) {
    if (!style || !style.id) return null;
    if (cache[style.id]) return cache[style.id];

    var text = textOf(style);
    var h = hash(style.id + "|dna");
    var out = { key: "", evidence: {}, source: {}, chips: [] };

    DIMS.forEach(function (dim, i) {
      var r = pick(dim, text, style, (h + i * 7919) >>> 0);
      out[dim.key] = r.value;
      out.evidence[dim.key] = r.word;
      out.source[dim.key] = r.source;
      var def = dim.values[r.value] || {};
      out.chips.push({
        key: dim.key,
        label: dim.label,
        value: r.value,
        text: def.label || r.value,
        glyph: def.glyph || "",
        evidence: r.word
      });
    });

    out.key = DIMS.map(function (d) { return out[d.key]; }).join(".");
    cache[style.id] = out;
    return out;
  }

  /* 根节点属性串：纯令牌模式不调用它 */
  function attrs(style) {
    var d = extract(style);
    if (!d) return "";
    return ' data-dna-head="' + d.head + '" data-dna-mark="' + d.mark +
      '" data-dna-stroke="' + d.stroke + '" data-dna-fill="' + d.fill +
      '" data-dna-temper="' + d.temper + '"';
  }

  /* 一句话说明：给工作台与详情面板用 */
  function summary(style) {
    var d = extract(style);
    if (!d) return "";
    var parts = d.chips.map(function (c) { return c.label + "：" + c.text; });
    return parts.join(" · ");
  }

  A.uiDna = {
    DIMS: DIMS,
    extract: extract,
    attrs: attrs,
    summary: summary
  };
})(window);
