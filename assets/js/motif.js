/* 视觉语法引擎
   把一条风格翻译成界面的「构图与装饰规则」，而不只是颜色与圆角。

   推断优先级：grammar 显式覆盖 > preview.recipe 样张配方 > id 校正表
              > traits / summary / 类别关键词打分 > 年代与类别兜底。
   每条风格最终归入一个「视觉语法族」，族决定：
     texture 背景纹理 / layout 版式 / frame 主视觉框形 / rule 分隔线
     corner 角饰母题 / divider 横向分隔装饰
   所有母题都是程序生成的 SVG，不引用外部资源，file:// 下可用。 */

(function (global) {
  var A = global.ART_ATLAS;

  /* ---------- 族定义 ---------- */
  var FAMILIES = {
    sacred: {
      label: "金底与尖拱",
      note: "取消纵深、居中对称，把画面当祭坛：金色平面、尖拱框、细密边框。",
      texture: "foil", layout: "center", frame: "arch", rule: "double",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.5">' +
        '<path d="M14 116V52Q14 8 60 8T106 52V116"/>' +
        '<path d="M26 116V54Q26 20 60 20T94 54V116"/>' +
        '<circle cx="60" cy="62" r="13"/><path d="M60 38V86M36 62H84"/>' +
        '<path d="M4 116H116" stroke-width="2.4"/></g>',
      divider: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.2">' +
        '<path d="M0 20H800M0 26H800"/><path d="M400 6l14 14-14 14-14-14z"/>' +
        '<circle cx="340" cy="20" r="5"/><circle cx="460" cy="20" r="5"/></g>'
    },
    classical: {
      label: "对称与纵深",
      note: "稳定三角构图、统一光源，界面用双层画框与均衡分栏呼应。",
      texture: "canvas", layout: "split", frame: "frame", rule: "double",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.3">' +
        '<rect x="8" y="8" width="104" height="104"/><rect x="16" y="16" width="88" height="88"/>' +
        '<path d="M8 34Q28 8 44 20M112 34Q92 8 76 20M8 86Q28 112 44 100M112 86Q92 112 76 100"/>' +
        '<circle cx="60" cy="60" r="8"/></g>',
      divider: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.1">' +
        '<path d="M0 20H800M0 25H800"/>' +
        '<path d="M380 20q20-16 40 0-20 16-40 0z"/></g>'
    },
    eastasian: {
      label: "平涂与留白",
      note: "不用阴影造纵深，靠留白、平涂色块与线描；标题竖排，配朱印式标记。",
      texture: "paper", layout: "vertical", frame: "scroll", rule: "hair",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.5">' +
        '<path d="M0 84q15-22 30 0t30 0t30 0t30 0M0 100q15-22 30 0t30 0t30 0t30 0"/>' +
        '<path d="M14 8V72M106 8V72"/></g>' +
        '<rect x="86" y="84" width="24" height="24" rx="2" style="fill:var(--u-accent);opacity:.85"/>',
      divider: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.3">' +
        '<path d="M0 20q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0"/>' +
        '<path d="M0 30H800" stroke-width=".5"/></g>'
    },
    organic: {
      label: "曲线与藤蔓",
      note: "鞭索式曲线主导，装饰从边角生长，框形偏圆，避免直角切割。",
      texture: "paper", layout: "split", frame: "oval", rule: "ornament",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:2;stroke-linecap:round">' +
        '<path d="M8 116C36 96 18 54 58 44S92 12 112 24"/>' +
        '<path d="M22 92q18-16 26 4M62 40q14-18 30-6"/></g>' +
        '<g style="fill:var(--u-accent);opacity:.65">' +
        '<ellipse cx="60" cy="30" rx="7" ry="16"/><ellipse cx="60" cy="30" rx="7" ry="16" transform="rotate(60 60 30)"/>' +
        '<ellipse cx="60" cy="30" rx="7" ry="16" transform="rotate(120 60 30)"/></g>',
      divider: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.6">' +
        '<path d="M0 20q40-22 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0"/></g>'
    },
    deco: {
      label: "放射与阶梯",
      note: "对称放射线、阶梯收分与金黑对比，界面呈中轴对称的摩天楼式轮廓。",
      texture: "rays", layout: "center", frame: "notch", rule: "ornament",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.3">' +
        '<path d="M60 116V12M60 116L12 30M60 116L30 12M60 116L90 12M60 116L108 30"/>' +
        '<path d="M20 116h80M30 104h60M40 92h40" stroke-width="3"/></g>' +
        '<path d="M40 62L60 30L80 62Z" style="fill:var(--u-accent);opacity:.7"/>',
      divider: '<g style="fill:var(--u-accent);opacity:.8">' +
        '<path d="M0 20h800v2H0z"/><path d="M380 8h40l-8 12h-24z"/>' +
        '<path d="M340 26h120v3H340z"/></g>'
    },
    construct: {
      label: "几何构成",
      note: "只用圆、方、三角与三原色，非对称均衡、粗线分割，拒绝装饰性曲线。",
      texture: "grid", layout: "grid", frame: "rect", rule: "heavy",
      corner: '<g style="fill:var(--u-accent)">' +
        '<circle cx="36" cy="36" r="26" opacity=".85"/>' +
        '<rect x="62" y="62" width="50" height="50" opacity=".8"/>' +
        '<path d="M8 112L60 8L112 112Z" opacity=".5"/></g>' +
        '<g style="stroke:var(--u-ink);stroke-width:3;fill:none"><path d="M0 60H120M60 0V120"/></g>',
      divider: '<g style="fill:var(--u-accent)"><path d="M0 14h800v7H0z"/>' +
        '<path d="M0 30h120v5H0z"/></g>'
    },
    swiss: {
      label: "网格与克制",
      note: "严格栏线、左对齐、大字重对比，不用纹理与装饰，靠留白建立秩序。",
      texture: "hairgrid", layout: "split", frame: "rect", rule: "hair",
      corner: '<g style="fill:none;stroke:var(--u-ink);stroke-width:.8;opacity:.5">' +
        '<path d="M0 30H120M0 60H120M0 90H120M30 0V120M60 0V120M90 0V120"/></g>' +
        '<g style="fill:var(--u-accent)"><rect x="0" y="0" width="60" height="9"/>' +
        '<rect x="0" y="16" width="38" height="5"/></g>' +
        '<g style="fill:var(--u-ink)"><rect x="0" y="98" width="120" height="3"/></g>',
      divider: '<g style="fill:var(--u-ink)"><path d="M0 18h800v2H0z"/>' +
        '<path d="M0 26h260v1H0z"/></g>'
    },
    brutal: {
      label: "粗野与暴露",
      note: "结构外露、粗黑边界、硬阴影与刻意错位，拒绝柔化与圆角。",
      texture: "concrete", layout: "offset", frame: "rect", rule: "heavy",
      corner: '<g style="fill:var(--u-ink)"><rect x="6" y="6" width="70" height="70"/>' +
        '<rect x="44" y="44" width="70" height="70" opacity=".55"/></g>' +
        '<g style="fill:none;stroke:var(--u-accent);stroke-width:4"><path d="M0 0L120 120"/></g>',
      divider: '<g style="fill:var(--u-ink)"><path d="M0 8h800v14H0z"/>' +
        '<path d="M560 24h240v4H560z"/></g>'
    },
    pop: {
      label: "网点与重复",
      note: "高饱和平涂、粗描边、网点与图像重复，把商业印刷的机械感搬进界面。",
      texture: "dots", layout: "grid", frame: "circle", rule: "dashed",
      corner: '<g style="fill:var(--u-accent);opacity:.8">' +
        '<circle cx="20" cy="20" r="7"/><circle cx="50" cy="20" r="7"/><circle cx="80" cy="20" r="7"/>' +
        '<circle cx="20" cy="50" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="80" cy="50" r="7"/>' +
        '<circle cx="20" cy="80" r="7"/><circle cx="50" cy="80" r="7"/><circle cx="80" cy="80" r="7"/></g>' +
        '<path d="M60 2l10 26 26-10-16 24 26 10-28 4 8 26-20-20-20 20 8-26-28-4 26-10-16-24 26 10z" style="fill:var(--u-ink);opacity:.75"/>',
      divider: '<g style="fill:var(--u-accent)"><path d="M0 18h800v5H0z" opacity=".5"/>' +
        '<circle cx="60" cy="20" r="9"/><circle cx="140" cy="20" r="9"/><circle cx="220" cy="20" r="9"/>' +
        '<circle cx="300" cy="20" r="9"/><circle cx="380" cy="20" r="9"/></g>'
    },
    psychedelic: {
      label: "漩涡与视幻",
      note: "同心波纹、互补色振动与满版构图，让背景本身产生运动错觉。",
      texture: "waves", layout: "fullbleed", frame: "circle", rule: "ornament",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:2.4;opacity:.85">' +
        '<circle cx="60" cy="60" r="12"/><circle cx="60" cy="60" r="24"/>' +
        '<circle cx="60" cy="60" r="36"/><circle cx="60" cy="60" r="48"/>' +
        '<circle cx="60" cy="60" r="60"/></g>',
      divider: '<g style="fill:none;stroke:var(--u-accent);stroke-width:2.4">' +
        '<path d="M0 20q25-18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0"/>' +
        '<path d="M0 30q25 18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0"/></g>'
    },
    neon: {
      label: "辉光与扫描线",
      note: "深底、霓虹描边、扫描线与地平网格，叠加轻微色差错位。",
      texture: "scan", layout: "fullbleed", frame: "notch", rule: "dashed",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:1.4;opacity:.9">' +
        '<path d="M0 90h120M0 100h120M0 110h120"/>' +
        '<path d="M60 20V90M60 20L10 90M60 20L110 90M60 20L34 90M60 20L86 90"/>' +
        '<circle cx="60" cy="20" r="7"/></g>' +
        '<g style="fill:var(--u-accent);opacity:.5"><rect x="0" y="42" width="46" height="4"/><rect x="74" y="60" width="46" height="4"/></g>',
      divider: '<g style="stroke:var(--u-accent);stroke-width:1;opacity:.7">' +
        '<path d="M0 10H800M0 18H800M0 26H800M0 34H800"/>' +
        '<path d="M0 40H800" stroke-width="2.4"/></g>'
    },
    pixel: {
      label: "像素与硬边",
      note: "一切边缘对齐到方格，用有限色阶与阶梯状轮廓，禁止抗锯齿式的柔和。",
      texture: "checker", layout: "grid", frame: "rect", rule: "dashed",
      corner: '<g style="fill:var(--u-accent)" shape-rendering="crispEdges">' +
        '<rect x="10" y="10" width="20" height="20"/><rect x="50" y="10" width="20" height="20"/>' +
        '<rect x="30" y="30" width="20" height="20"/><rect x="70" y="30" width="20" height="20"/>' +
        '<rect x="10" y="50" width="20" height="20"/><rect x="50" y="50" width="20" height="20"/>' +
        '<rect x="30" y="70" width="20" height="20"/><rect x="90" y="70" width="20" height="20"/>' +
        '<rect x="70" y="90" width="20" height="20"/></g>',
      divider: '<g style="fill:var(--u-accent)" shape-rendering="crispEdges">' +
        '<path d="M0 16h800v8H0z"/><rect x="20" y="8" width="16" height="8" fill="var(--u-ink)"/>' +
        '<rect x="60" y="8" width="16" height="8" fill="var(--u-ink)"/>' +
        '<rect x="100" y="8" width="16" height="8" fill="var(--u-ink)"/></g>'
    },
    textile: {
      label: "纹样与织带",
      note: "连续纹样环绕内容，菱形与回纹作边框带，重复单元取代透视纵深。",
      texture: "weave", layout: "center", frame: "frame", rule: "ornament",
      corner: '<g style="fill:none;stroke:var(--u-accent);stroke-width:2">' +
        '<path d="M60 6L114 60L60 114L6 60Z"/><path d="M60 26L94 60L60 94L26 60Z"/>' +
        '<path d="M60 46L74 60L60 74L46 60Z"/></g>' +
        '<g style="fill:var(--u-accent);opacity:.7"><rect x="0" y="0" width="120" height="5"/>' +
        '<rect x="0" y="115" width="120" height="5"/></g>',
      divider: '<g style="fill:var(--u-accent);opacity:.85">' +
        '<path d="M0 12h800v4H0zM0 28h800v4H0z"/>' +
        '<path d="M20 20l12-8 12 8-12 8zM60 20l12-8 12 8-12 8zM100 20l12-8 12 8-12 8zM140 20l12-8 12 8-12 8zM180 20l12-8 12 8-12 8zM220 20l12-8 12 8-12 8zM260 20l12-8 12 8-12 8zM300 20l12-8 12 8-12 8zM340 20l12-8 12 8-12 8zM380 20l12-8 12 8-12 8zM420 20l12-8 12 8-12 8zM460 20l12-8 12 8-12 8zM500 20l12-8 12 8-12 8zM540 20l12-8 12 8-12 8zM580 20l12-8 12 8-12 8zM620 20l12-8 12 8-12 8zM660 20l12-8 12 8-12 8zM700 20l12-8 12 8-12 8zM740 20l12-8 12 8-12 8z"/></g>'
    },
    collage: {
      label: "拼贴与错位",
      note: "纸片叠层、旋转与撕边，理性网格被刻意打断，主视觉斜置。",
      texture: "grain", layout: "offset", frame: "tilt", rule: "heavy",
      corner: '<g style="fill:var(--u-accent);opacity:.72">' +
        '<rect x="6" y="12" width="70" height="88" transform="rotate(-9 41 56)"/>' +
        '<rect x="40" y="24" width="72" height="66" transform="rotate(11 76 57)" opacity=".7"/></g>' +
        '<g style="fill:none;stroke:var(--u-ink);stroke-width:2"><path d="M2 104l22-6 18 8 24-10 22 8 26-10"/></g>',
      divider: '<g style="fill:var(--u-ink);opacity:.8"><path d="M0 14l800 6v8L0 22z"/></g>'
    },
    cinema: {
      label: "颗粒与宽幅",
      note: "宽幅遮幅、暗角与胶片齿孔，界面像一帧被裁切的影像。",
      texture: "grain", layout: "fullbleed", frame: "letterbox", rule: "hair",
      corner: '<g style="fill:var(--u-ink);opacity:.8">' +
        '<rect x="0" y="0" width="120" height="14"/><rect x="0" y="106" width="120" height="14"/>' +
        '<rect x="10" y="3" width="10" height="8" fill="var(--u-bg)"/><rect x="40" y="3" width="10" height="8" fill="var(--u-bg)"/>' +
        '<rect x="70" y="3" width="10" height="8" fill="var(--u-bg)"/><rect x="100" y="3" width="10" height="8" fill="var(--u-bg)"/>' +
        '<rect x="10" y="109" width="10" height="8" fill="var(--u-bg)"/><rect x="40" y="109" width="10" height="8" fill="var(--u-bg)"/>' +
        '<rect x="70" y="109" width="10" height="8" fill="var(--u-bg)"/><rect x="100" y="109" width="10" height="8" fill="var(--u-bg)"/></g>' +
        '<g style="fill:none;stroke:var(--u-accent);stroke-width:2"><path d="M12 26v-8h8M100 26v-8h8M12 94v8h8M100 94v8h8"/></g>',
      divider: '<g style="fill:var(--u-ink);opacity:.85"><path d="M0 4h800v6H0zM0 32h800v6H0z"/></g>'
    },
    type: {
      label: "字母与栏线",
      note: "字号与栏线承担全部视觉层级，字母本身就是图形，不用插图。",
      texture: "lines", layout: "split", frame: "rect", rule: "double",
      corner: '<text x="4" y="96" style="font-family:Georgia,serif;font-size:96px;font-weight:700;fill:var(--u-accent);opacity:.8">Aa</text>' +
        '<g style="fill:var(--u-ink)"><rect x="0" y="104" width="120" height="3"/>' +
        '<rect x="0" y="112" width="72" height="1.5"/></g>',
      divider: '<g style="fill:var(--u-ink)"><path d="M0 14h800v2H0zM0 24h800v2H0z"/>' +
        '<text x="8" y="12" style="font-family:Georgia,serif;font-size:11px;fill:var(--u-accent)">§</text></g>'
    },
    glass: {
      label: "层叠与透光",
      note: "半透明层、柔和光斑与大圆角，靠前后叠压而非描边建立层级。",
      texture: "glow", layout: "center", frame: "oval", rule: "hair",
      corner: '<g style="fill:var(--u-accent);opacity:.35">' +
        '<circle cx="40" cy="40" r="34"/><circle cx="82" cy="76" r="28"/></g>' +
        '<g style="fill:none;stroke:var(--u-ink);stroke-width:1;opacity:.35">' +
        '<rect x="16" y="16" width="76" height="76" rx="18"/>' +
        '<rect x="30" y="30" width="76" height="76" rx="18"/></g>',
      divider: '<g style="fill:var(--u-accent);opacity:.35"><rect x="0" y="16" width="800" height="8" rx="4"/></g>'
    },
    platform: {
      label: "组件与秩序",
      note: "真实设计系统：干净的卡片层、克制的描边与一致的间距，差异主要来自令牌本身。",
      texture: "none", layout: "split", frame: "rect", rule: "hair",
      corner: '<g style="fill:var(--u-accent);opacity:.7">' +
        '<rect x="8" y="8" width="104" height="24" rx="5"/>' +
        '<rect x="8" y="42" width="48" height="66" rx="5" opacity=".6"/>' +
        '<rect x="64" y="42" width="48" height="30" rx="5" opacity=".8"/>' +
        '<rect x="64" y="80" width="48" height="28" rx="5" opacity=".45"/></g>',
      divider: '<g style="fill:var(--u-line)"><path d="M0 20h800v1H0z"/></g>'
    },
    primal: {
      label: "岩面与手痕",
      note: "粗颗粒底、赭色手印与刻痕，边缘不齐，保留材料本身的粗糙。",
      texture: "grain", layout: "center", frame: "rect", rule: "heavy",
      corner: '<g style="fill:var(--u-accent);opacity:.72">' +
        '<path d="M34 108q-16-18-10-38 4-14 16-12 4-16 12-16 6 0 8 12 8-10 16 0 8-6 12 6 10 0 10 18 0 22-14 30z"/>' +
        '<circle cx="18" cy="26" r="4"/><circle cx="96" cy="20" r="3"/><circle cx="108" cy="58" r="4"/>' +
        '<circle cx="14" cy="66" r="2.5"/></g>' +
        '<g style="fill:none;stroke:var(--u-ink);stroke-width:2;opacity:.5"><path d="M0 112l20-8 18 6 22-10 24 8 20-8"/></g>',
      divider: '<g style="fill:var(--u-accent);opacity:.7"><path d="M0 14l80 5 90-4 110 6 120-6 110 5 120-5 90 4 80-4v8H0z"/></g>'
    }
  };

  /* ---------- 样张配方 → 族 ---------- */
  var RECIPE_MAP = {
    bauhaus: "construct", construct: "construct", abstract: "psychedelic",
    deco: "deco", organic: "organic", psychedelic: "psychedelic",
    pop: "pop", neon: "neon", pixel: "pixel", lowpoly: "pixel",
    collage: "collage", surreal: "collage", colorfield: "psychedelic",
    motif: "textile", textile: "textile", sacred: "sacred",
    terminal: "neon", render3d: "glass", type: "type", editorial: "type",
    typology: "type", minimal: "swiss", cinema: "cinema",
    swiss: "swiss", brutalist: "brutal", glass: "glass", flat: "platform",
    material: "glass", skeuo: "glass", y2k: "neon", frutiger: "glass",
    memphis: "pop", corporate: "platform",
    apple: "platform", fluent: "platform", carbon: "platform",
    spectrum: "platform", primer: "platform", polaris: "platform",
    ant: "platform", tdesign: "platform", arco: "platform", oneui: "platform"
  };

  /* ---------- 少数条目的显式校正 ---------- */
  var ID_MAP = {
    "ukiyo-e": "eastasian", "shin-hanga": "eastasian", "sosaku-hanga": "eastasian",
    "chinese-literati": "eastasian", "ink-wash": "eastasian",
    "gothic": "sacred", "byzantine": "sacred", "icon-painting": "sacred",
    "stained-glass": "sacred", "illuminated-manuscript": "sacred",
    "swiss-style": "swiss", "international-typographic": "swiss",
    "art-nouveau": "organic", "vienna-secession": "organic",
    "art-deco": "deco", "de-stijl": "construct", "suprematism": "construct",
    "constructivism": "construct", "bauhaus": "construct",
    "brutalism": "brutal", "web-brutalism": "brutal",
    "pop-art": "pop", "op-art": "psychedelic",
    "mannerism": "classical", "rococo": "classical",
    "cyberpunk": "neon", "vaporwave": "neon", "glitch-art": "neon",
    "batik": "textile", "kente": "textile", "cloisonne": "textile",
    "islamic-geometric": "textile", "celtic-art": "textile",
    "romanticism": "classical", "futurism": "construct",
    "polish-poster": "type", "y2k": "neon",
    "american-regionalism": "classical"
  };

  /* ---------- 关键词打分 ---------- */
  var RULES = [
    { key: "sacred", w: 6, re: /金底|圣像|彩窗|尖拱|拜占庭|哥特|细密画|手抄本|宗教|祭坛|镶嵌画|光环|教堂|经卷|曼陀罗|唐卡|圣坛|宗教画|faith|icon|gothic|byzantin/gi },
    { key: "eastasian", w: 6, re: /水墨|浮世绘|留白|卷轴|平涂|线描|云纹|波浪纹|狩野|琳派|南画|皴法|写意|工笔|朱印|大和绘|版画.*(日本|中国)|东方绘画|ukiyo|ink wash|woodblock/gi },
    { key: "primal", w: 6, re: /岩画|史前|洞穴|手印|原始|部落|土著|岩面|刻痕|巨石|彩陶|prehistoric|cave|petroglyph/gi },
    { key: "textile", w: 6, re: /纹样|编织|纺织|蜡染|回纹|菱形纹|几何装饰|景泰蓝|伊斯兰|凯尔特|地毯|刺绣|染织|连续图案|textile|batik|weav/gi },
    { key: "cinema", w: 6, re: /摄影|胶片|暗角|颗粒感|纪实|镜头|电影|宽幅|快照|银盐|photograph|cinema|film/gi },
    { key: "neon", w: 6, re: /霓虹|赛博|发光|荧光|故障|扫描线|终端|蒸汽波|未来主义|数字|网络|铬|全息|cyber|neon|glitch|vaporwave/gi },
    { key: "pixel", w: 5, re: /像素|8-bit|低多边形|体素|方块|马赛克|算法|生成艺术|pixel|low.?poly|voxel/gi },
    { key: "psychedelic", w: 6, re: /迷幻|漩涡|视幻|欧普|波纹|同心圆|扭曲|光效应|致幻|色域|抽象表现|psychedelic|op art|color field/gi },
    { key: "pop", w: 6, re: /波普|网点|漫画|重复排列|高饱和平涂|高饱和色块|大众文化|安迪|孟菲斯|戏谑|丝网印刷|pop art|halftone/gi },
    { key: "brutal", w: 6, re: /粗野|暴露|混凝土|硬边|反设计|野蛮|粗黑|错位|未完成|brutal/gi },
    { key: "collage", w: 6, re: /拼贴|达达|超现实|挪用|撕贴|蒙太奇|现成品|拼贴画|collage|dada|surreal/gi },
    { key: "deco", w: 6, re: /放射|阶梯|扇形|装饰艺术|几何奢华|金黑|摩天楼|速度感|art deco/gi },
    { key: "organic", w: 6, re: /藤蔓|曲线|有机|新艺术|花卉|鞭索|植物纹|穆夏|流动线条|art nouveau|whiplash/gi },
    { key: "construct", w: 5, re: /几何|原色|构成|网格|矩形|直角|非对称|包豪斯|风格派|至上主义|蒙德里安|模块|bauhaus|constructiv/gi },
    { key: "swiss", w: 5, re: /瑞士|国际主义|栅格|无衬线|极简|克制|清晰|客观|留白|swiss|grid|minimal/gi },
    { key: "type", w: 6, re: /字体|排版|编辑设计|书籍|印刷|栏线|字母|铅字|版面|typograph|editorial|letterpress/gi },
    { key: "glass", w: 5, re: /玻璃|半透明|磨砂|材质|拟物|层叠|界面设计|设计系统|组件库|glass|skeuomorph/gi },
    { key: "classical", w: 4, re: /透视|解剖|明暗|写实|罩染|古典|对称|理想美|学院|巴洛克|洛可可|文艺复兴|新古典|湿壁画|肖像|renaissance|baroque|rococo/gi }
  ];

  /* 类别约束：关键词再像，也不能把古埃及判成东亚竖排、把桥社判成粗野主义。
     recipe / id 显式信号优先于本表；本表只约束关键词打分阶段。 */
  var CATEGORY_ALLOWED = {
    ancient: ["primal", "classical", "textile"],
    sacred: ["sacred", "classical", "textile"],
    painting: ["classical", "eastasian", "organic", "psychedelic", "swiss", "textile"],
    modern: ["construct", "organic", "deco", "psychedelic", "classical", "collage", "textile"],
    contemporary: ["collage", "psychedelic", "pop", "construct", "swiss", "brutal", "classical", "cinema"],
    design: ["swiss", "construct", "type", "platform", "glass", "pop", "deco", "organic", "brutal"],
    architecture: ["construct", "organic", "classical", "brutal", "glass", "deco"],
    "photo-film": ["cinema", "classical", "collage"],
    craft: ["textile", "organic", "primal", "classical", "deco"],
    digital: ["neon", "pixel", "glass", "platform", "collage", "pop", "psychedelic"],
    school: ["classical", "organic", "construct", "psychedelic", "collage", "sacred", "eastasian", "swiss"]
  };
  var CATEGORY_DEFAULT = {
    ancient: "primal", sacred: "sacred", painting: "classical",
    modern: "construct", contemporary: "collage", design: "swiss",
    architecture: "construct", "photo-film": "cinema", craft: "textile",
    digital: "neon", school: "classical"
  };

  function family(key) { return FAMILIES[key] || FAMILIES.classical; }

  /* 从 traits 里挑出真正命中的可观察规则，用于界面解释 */
  function evidence(style, key) {
    var r = RULES.filter(function (x) { return x.key === key; })[0];
    if (!r) return [];
    var list = (style.traits || []).filter(function (t) {
      r.re.lastIndex = 0;
      return r.re.test(t);
    });
    return (list.length ? list : (style.traits || [])).slice(0, 3);
  }

  function resolve(style) {
    var key = "", basis = "";
    var allowed = CATEGORY_ALLOWED[style.category] || Object.keys(FAMILIES);

    if (style.grammar && FAMILIES[style.grammar]) {
      key = style.grammar; basis = "条目显式指定";
    }
    if (!key && style.preview && style.preview.recipe && RECIPE_MAP[style.preview.recipe]) {
      var fromRecipe = RECIPE_MAP[style.preview.recipe];
      // 配方越过类别约束时不采信，交给关键词打分
      if (allowed.indexOf(fromRecipe) >= 0) {
        key = fromRecipe; basis = "样张配方 · " + style.preview.recipe;
      }
    }
    if (!key && ID_MAP[style.id]) {
      key = ID_MAP[style.id]; basis = "条目特征校正";
    }

    if (!key) {
      var text = [
        style.name.zh, style.name.en, (style.traits || []).join(" "),
        style.summary, style.categoryLabel, style.origin,
        (style.keywords || []).join(" ")
      ].join(" ").toLowerCase();
      var cat = style.category;
      var permit = function (k) { return allowed.indexOf(k) >= 0; };
      var score = {}, hits = {};
      RULES.forEach(function (r) {
        if (!permit(r.key)) return;
        var m = text.match(r.re);
        if (m) { score[r.key] = (score[r.key] || 0) + r.w * m.length; hits[r.key] = m.length; }
      });
      var hint = CATEGORY_DEFAULT[cat];
      if (hint && permit(hint)) score[hint] = (score[hint] || 0) + 2;
      if (style.period && style.period.start < -1000 && permit("primal")) score.primal = (score.primal || 0) + 3;
      if (cat === "digital" && permit("neon")) score.neon = (score.neon || 0) + 2;
      if (style.ui && permit("platform")) score.platform = (score.platform || 0) + 4;

      var best = 0;
      Object.keys(score).forEach(function (k) {
        if (score[k] > best) { best = score[k]; key = k; }
      });
      if (best >= 5) {
        basis = "视觉特征关键词（命中 " + (hits[key] || 0) + " 次）";
      } else {
        key = hint || "classical";
        basis = "类别与年代兜底";
      }
    }

    var f = family(key);
    return {
      key: key,
      label: f.label,
      note: f.note,
      basis: basis,
      texture: f.texture,
      layout: f.layout,
      frame: f.frame,
      rule: f.rule,
      corner: f.corner,
      divider: f.divider,
      evidence: evidence(style, key)
    };
  }

  /* 生成可嵌入的角饰 / 分隔装饰 SVG */
  function cornerSVG(g) {
    return '<svg class="uip-corner" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      g.corner + '</svg>';
  }

  function dividerSVG(g) {
    return '<svg class="uip-divider-svg" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">' +
      g.divider + '</svg>';
  }

  A.motif = {
    resolve: resolve,
    family: family,
    families: FAMILIES,
    cornerSVG: cornerSVG,
    dividerSVG: dividerSVG
  };
})(window);
