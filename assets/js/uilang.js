/* 设计语言层（UI Language）
   motif.js 决定「背景与构图」，这一层决定「组件形态、页面仪式与动效」。

   三个维度共同回答「按这种风格做前端，界面到底怎么表现」：
     skin   —— 按钮 / 卡片 / 导航 / 输入 / 标签 / 表格 / 图表 / 弹窗的形状与结构
     ritual —— 同一个族在落地页、仪表盘、表单、组件画廊四个页面里各自不同的处理
     motion —— 入场编排、悬停反馈、循环氛围；19 族各有一套符合气质的配方

   另外从 style.id 派生稳定种子，让同一族内的不同条目在装饰数量、旋转、
   相位上也不相同——「每一种风格」都有自己的参数，而不是共用一张皮。
   纯 ES5、零依赖、不引用外部资源，file:// 直接可用。 */

(function (global) {
  var A = global.ART_ATLAS;
  var esc = A.util.esc;

  /* ============================================================
     一、19 个视觉语法族的组件语言
     rules: 按钮 / 卡片与导航 / 输入与标签 / 数据与图表
     views: 四个页面各自的「页面仪式」
     ============================================================ */
  var SKINS = {
    sacred: {
      motion: "consecrate", decor: "rose", chart: "arch",
      rules: [
        "按钮做成尖拱端头，金线双描边，悬停时金箔自左向右流过",
        "卡片双层画框、四角饰玫瑰窗；导航居中一字排开并压细金线",
        "输入框内衬金线，聚焦时亮起柔和光晕；标签用菱形徽记",
        "数据柱改尖拱列，表格以细金线分栏，数字用衬线体"
      ],
      views: {
        landing: "英雄区作祭坛式居中对称，主视觉上方悬玫瑰窗，标题两侧饰烛台线",
        dashboard: "侧栏变彩窗格，KPI 排成三连拱，图表是逐格升起的尖拱列",
        form: "表单收窄居中如祭台，落款处按一枚朱金印章，输入框上下加双金线",
        gallery: "组件外套细金框，按钮组按唱诗班席位对称排布，弹窗呈玫瑰窗开合"
      }
    },
    classical: {
      motion: "compose", decor: "canvasmark", chart: "column",
      rules: [
        "按钮为规整矩形配细描边，悬停只作轻微明暗推移，不做弹跳",
        "卡片双层画框、四角卷叶；导航左对齐并留宽边距",
        "输入框用内凹浅影，聚焦时描边加深；标签是小号斜体",
        "柱状图带基座与投影，表格横向细线，强调纵深而非平面"
      ],
      views: {
        landing: "三角构图：主视觉居右、文字居左，底部横向檐线收口",
        dashboard: "侧栏做画框式收边，KPI 带台座阴影，图表柱体有统一光源",
        form: "表单如装裱小品居中，标题下方一条渐隐檐线",
        gallery: "组件按均衡分栏陈列，卡片四角贴卷叶饰，弹窗双层框"
      }
    },
    eastasian: {
      motion: "unroll", decor: "seal", chart: "wave",
      rules: [
        "按钮是朱印式方块，悬停时印色加深、轻微下按",
        "卡片无阴影只留细线，导航竖排于右侧栏线外，落款带印章",
        "输入框只留底边一线，聚焦时线由左向右延展；标签为竖排小字",
        "数据改青海波折线，表格用留白分栏，不用网格线"
      ],
      views: {
        landing: "卷轴自右向左展开，标题竖排，主视觉作挂轴，右侧落朱印",
        dashboard: "侧栏竖排导航，KPI 作三格账簿，图表是连续波线",
        form: "表单像一页题跋：竖排标签、只留底线的输入、末尾盖章",
        gallery: "组件间以留白分隔，按钮作印、标签作帖，弹窗如推拉卷轴"
      }
    },
    organic: {
      motion: "grow", decor: "vine", chart: "stem",
      rules: [
        "按钮为胶囊与叶形端头，悬停时像藤蔓一样轻微摆转",
        "卡片椭圆收边、角上生长卷须；导航沿弧线排布",
        "输入框弧形描边，聚焦时描边如线条被一笔描出；标签是花苞点",
        "图表为弯曲茎干与叶片，表格行首用藤蔓圆点"
      ],
      views: {
        landing: "鞭索曲线从边角生长并环绕英雄区，标题随弧线倾斜",
        dashboard: "侧栏弯曲收边，KPI 是三枚花瓣卡，图表为生长曲线",
        form: "表单卡呈椭圆，输入框沿弧排列，角落垂下卷须",
        gallery: "组件外框为椭圆，装饰沿边缘生长，弹窗如花瓣张开"
      }
    },
    deco: {
      motion: "radiate", decor: "rays", chart: "step",
      rules: [
        "按钮切斜角、金黑高反差，悬停时放射线自中心张开",
        "卡片做阶梯收分与扇形角；导航中轴对称，字号层层收小",
        "输入框上下压阶梯线，聚焦时亮起金色扇光；标签为菱形阶梯",
        "图表是逐级升起的阶梯柱，表格用粗细交替的横线"
      ],
      views: {
        landing: "英雄区呈摩天楼式阶梯轮廓，顶部放射日芒，标题居中对称",
        dashboard: "侧栏作阶梯收分，KPI 三阶递升，图表为阶梯柱",
        form: "表单卡层层收窄，按钮切角，底部压三道渐短金线",
        gallery: "组件扇形角与阶梯边，弹窗从中心向外展开"
      }
    },
    construct: {
      motion: "assemble", decor: "numeral", chart: "block",
      rules: [
        "按钮是硬边原色方块，悬停直接平移出硬阴影，不用渐变",
        "卡片按网格切分并编号；导航是粗黑分割的格子，非对称均衡",
        "输入框只留直角粗框，聚焦时填入原色块；标签是编号小方块",
        "图表为三原色方块柱，表格用粗线分格，拒绝圆角与装饰"
      ],
      views: {
        landing: "英雄区一分为二，粗黑线切割，编号 01 落在左上角",
        dashboard: "侧栏变模块格，KPI 是三块原色面，图表为方块柱",
        form: "表单拆成错位方格，输入框与按钮硬切对齐，编号 03 收尾",
        gallery: "组件按网格编号陈列，弹窗是带粗边框的原色方块"
      }
    },
    swiss: {
      motion: "align", decor: "numeral", chart: "bar",
      rules: [
        "按钮是无装饰矩形，悬停仅反色，动作短促到几乎不可察",
        "卡片无边框只靠栏线定位；导航严格左对齐、字号对比极大",
        "输入框只用一条底栏线，聚焦时线变粗；标签是纯文字编号",
        "图表为等宽细条，表格大量留白，不用任何纹理与阴影"
      ],
      views: {
        landing: "严格三栏网格，标题左对齐超大字重，右侧只留一张图",
        dashboard: "侧栏是窄栏线导航，KPI 三栏等宽，图表为细条",
        form: "表单左对齐单栏，标签贴左、输入贴栏线，无卡片外框",
        gallery: "组件沿栏线排布，字号建立层级，弹窗是一块无装饰白面"
      }
    },
    brutal: {
      motion: "slam", decor: "concrete", chart: "block",
      rules: [
        "按钮粗黑边界加硬投影，悬停时整块斜向砸下",
        "卡片结构外露、刻意错位叠压；导航是裸露的大字块",
        "输入框粗框无圆角，聚焦时抖一下错位；标签为黑底反白",
        "图表是实心黑块柱，表格用粗黑分隔，毫无柔化"
      ],
      views: {
        landing: "英雄区文字与图互相压叠，粗黑条横切版面，标题外露",
        dashboard: "侧栏如裸露混凝土板，KPI 错位叠放，图表是黑块",
        form: "表单卡硬边偏移，输入框粗框，按钮带硬阴影",
        gallery: "组件粗框错位排布，弹窗是一块直接拍上的黑板"
      }
    },
    pop: {
      motion: "bounce", decor: "halftone", chart: "dot",
      rules: [
        "按钮粗描边高饱和，悬停时弹跳放大并轻微歪斜",
        "卡片圆框加网点底；导航是重复排列的色块按钮",
        "输入框粗黑描边，聚焦时网点加密；标签是爆炸形徽章",
        "图表是重复圆点阵，表格用虚线分栏，颜色明快"
      ],
      views: {
        landing: "英雄区重复同一图形四次，网点铺底，标题粗描边套色",
        dashboard: "侧栏是色块按钮列，KPI 三枚圆章，图表为点阵",
        form: "表单带爆炸形标签，按钮弹跳，底部网点带滚动",
        gallery: "组件圆形化并重复陈列，弹窗带套色错位"
      }
    },
    psychedelic: {
      motion: "swirl", decor: "spiral", chart: "ring",
      rules: [
        "按钮为同心波纹圆，悬停时旋转并产生互补色振动",
        "卡片边缘起伏成波纹；导航沿弧线绕排",
        "输入框轮廓波动，聚焦时颜色互补闪烁；标签是漩涡点",
        "图表是同心圆环，表格行距呈波纹起伏"
      ],
      views: {
        landing: "满版同心波纹铺底，标题随波纹弯曲，文字与背景互补振动",
        dashboard: "侧栏波纹收边，KPI 三枚同心环，图表为环阵",
        form: "表单卡边缘起伏，输入框波动描边，按钮缓慢旋转",
        gallery: "组件轮廓波纹化，弹窗从中心漩涡放大出现"
      }
    },
    neon: {
      motion: "glitch", decor: "scanbar", chart: "beam",
      rules: [
        "按钮霓虹描边切斜角，悬停时出现色差错位与故障闪烁",
        "卡片深色半透、边缘发光；导航是终端式等宽字加提示符",
        "输入框只留发光底线，聚焦时扫描线扫过；标签带闪烁光标",
        "图表是发光竖束，表格为终端行，数字用等宽体"
      ],
      views: {
        landing: "满版深底叠霓虹字，扫描线持续下移，地平网格延伸至远处",
        dashboard: "侧栏是终端菜单，KPI 带光晕数字，图表为发光束",
        form: "表单像登录终端，输入行带 > 提示符，按钮故障闪烁",
        gallery: "组件霓虹描边，弹窗以扫描线由上至下刷出"
      }
    },
    pixel: {
      motion: "blit", decor: "pixels", chart: "stair",
      rules: [
        "按钮是阶梯状硬边方块，悬停时整格平移，无抗锯齿",
        "卡片对齐到方格，角上带像素阶；导航由等宽像素块组成",
        "输入框为方格边框，聚焦时逐格点亮；标签是像素小图标",
        "图表为阶梯柱，表格用点阵分隔，色阶有限"
      ],
      views: {
        landing: "英雄区按方格切块，标题像素化描边，阶梯角标在右上角",
        dashboard: "侧栏是像素块菜单，KPI 显示像素数字，图表为阶梯",
        form: "表单卡逐格点亮出现，输入框方格化，按钮硬切",
        gallery: "组件方格对齐，弹窗按格逐块拼出"
      }
    },
    textile: {
      motion: "weave", decor: "lozenge", chart: "diamond",
      rules: [
        "按钮是菱形织片，悬停时纹样带横向织入",
        "卡片外加连续回纹边框；导航被菱形纹带环绕",
        "输入框四边压织带，聚焦时菱形逐个亮起；标签为织片",
        "图表为菱形纹样柱，表格行间夹细纹带"
      ],
      views: {
        landing: "内容被连续纹样环绕，主视觉双层画框，标题居中",
        dashboard: "侧栏织带收边，KPI 三枚菱章，图表为菱形列",
        form: "表单卡四周回纹，输入框压织带，底部菱形带收口",
        gallery: "组件外框加纹带，弹窗从两侧向中间织合"
      }
    },
    collage: {
      motion: "drop", decor: "torn", chart: "strip",
      rules: [
        "按钮像撕下的纸片带毛边，悬停时再歪一点",
        "卡片旋转叠压、投影生硬；导航是错位的纸签",
        "输入框边缘不齐，聚焦时纸片被重新贴正；标签是胶带条",
        "图表为错位的纸条柱，表格行有轻微旋转"
      ],
      views: {
        landing: "英雄区主视觉斜置压在文字上，纸片层层叠贴",
        dashboard: "侧栏如贴纸墙，KPI 三张斜贴卡，图表是错位纸条",
        form: "表单卡斜贴，输入框撕边，按钮带胶带痕",
        gallery: "组件各自旋转不同角度，弹窗像被甩进画面"
      }
    },
    cinema: {
      motion: "project", decor: "perforation", chart: "frame",
      rules: [
        "按钮是宽幅矩形，悬停时像换帧一样轻微跳一下",
        "卡片上下压黑遮幅；导航是片头字幕式细字",
        "输入框留暗角，聚焦时颗粒变细；标签是场次编号",
        "图表是一格格胶片帧，表格用遮幅横线"
      ],
      views: {
        landing: "满版影像叠字，上下齿孔条与暗角，标题作片名字幕",
        dashboard: "侧栏如场记板，KPI 是三帧画面，图表为胶片格",
        form: "表单像一帧被裁切的影像，输入框带暗角，底部场次号",
        gallery: "组件带遮幅与颗粒，弹窗随遮幅拉开出现"
      }
    },
    type: {
      motion: "typeset", decor: "folio", chart: "rule",
      rules: [
        "按钮就是一段带下划线的文字，悬停时字距缓缓拉开",
        "卡片无框，靠栏线与首字下沉建立层级；导航是目录行",
        "输入框只有一条基线，聚焦时如打字机逐字显现；标签是页码",
        "图表为粗细栏线，表格是纯排版的数字栏"
      ],
      views: {
        landing: "整页由字号与栏线构成，首字下沉，不用任何插图",
        dashboard: "侧栏是目录，KPI 用特大号数字，图表为栏线",
        form: "表单如一页校样，标签是页码，输入沿基线排",
        gallery: "组件以字号区分层级，弹窗是一张排版校样"
      }
    },
    glass: {
      motion: "drift", decor: "glowmark", chart: "blob",
      rules: [
        "按钮是半透明大圆角，悬停时像浮起一层",
        "卡片模糊透底、层叠压放；导航是漂浮的胶囊条",
        "输入框无硬边只有柔光，聚焦时光斑靠近；标签是半透小丸",
        "图表为柔和光斑体，表格行间几乎无边界"
      ],
      views: {
        landing: "多层半透明面板叠压，背后光斑缓慢漂移，标题居中",
        dashboard: "侧栏为浮起玻璃板，KPI 三片透明卡，图表为光斑",
        form: "表单卡浮于背景之上，输入框只有柔光，按钮轻浮",
        gallery: "组件半透叠层，弹窗由模糊到清晰浮现"
      }
    },
    platform: {
      motion: "settle", decor: "gridmark", chart: "bar",
      rules: [
        "按钮遵循真实设计系统：一致高度、克制的圆角与描边",
        "卡片单层浅影，导航是标准侧栏 / 顶栏结构",
        "输入框标准边框与聚焦环，标签是语义色胶囊",
        "图表为等宽数据条，表格有清晰的斑马纹与表头"
      ],
      views: {
        landing: "标准产品落地页：导航、英雄区、指标、卡片，差异全来自令牌",
        dashboard: "标准后台骨架：侧栏、KPI、图表、表格，组件状态齐全",
        form: "标准登录卡：品牌、字段、主按钮、次级入口",
        gallery: "标准组件库：按钮 / 输入 / 标签 / 提示 / 表格逐项陈列"
      }
    },
    primal: {
      motion: "imprint", decor: "hand", chart: "mark",
      rules: [
        "按钮是粗糙的赭色块，悬停时像被按实一点",
        "卡片边缘不齐、带刻痕；导航是手印式粗符号",
        "输入框是刻在岩面上的一道槽，聚焦时赭色加深；标签是刻痕点",
        "图表为手印与刻痕列，表格边线抖动"
      ],
      views: {
        landing: "岩面粗颗粒底，标题如刻痕，主视觉四周散布手印点",
        dashboard: "侧栏如岩壁，KPI 三处刻痕，图表为手印列",
        form: "表单像一块刻写面，输入框是凹槽，末尾按下手印",
        gallery: "组件边缘不齐，弹窗像被拓印出来"
      }
    }
  };

  /* ============================================================
     二、19 套动效配方
     enter 入场原语 / amb 循环氛围 / hover 悬停变换 / stagger 编排节奏
     ============================================================ */
  var MOTIONS = {
    consecrate: { label: "庄严肃启", note: "元素自下缓缓升起，金箔流光以 11 秒一轮扫过，节奏刻意放慢。", enter: "uip-rise", dur: "1.05s", ease: "cubic-bezier(.16,.8,.3,1)", stagger: ".14s", amb: "uip-amb-shimmer", ambDur: "11s", hover: "translateY(-2px)" },
    compose: { label: "均衡落定", note: "短促上浮淡入，无循环动画——稳定感来自「不动」。", enter: "uip-rise", dur: ".72s", ease: "ease-out", stagger: ".06s", amb: "none", ambDur: "0s", hover: "translateY(-1px)" },
    unroll: { label: "卷轴徐展", note: "画面以 clip-path 自右向左展开，青海波以 14 秒一轮横向推移，朱印最后落下。", enter: "uip-unfold", dur: "1.1s", ease: "cubic-bezier(.25,.1,.2,1)", stagger: ".16s", amb: "uip-amb-wave", ambDur: "14s", hover: "translateX(3px)" },
    grow: { label: "藤蔓描生", note: "轮廓像被一笔描出，藤蔓以 9 秒一轮缓慢摆转。", enter: "uip-draw", dur: "1.15s", ease: "ease-in-out", stagger: ".13s", amb: "uip-amb-sway", ambDur: "9s", hover: "rotate(-1.5deg)" },
    radiate: { label: "放射张启", note: "元素自中心旋转落位，日芒以 16 秒一轮缓慢转过。", enter: "uip-spin-in", dur: ".8s", ease: "cubic-bezier(.2,.8,.2,1)", stagger: ".08s", amb: "uip-amb-rays", ambDur: "16s", hover: "scale(1.04)" },
    assemble: { label: "模块硬切", note: "steps() 逐块硬切拼装，完全不用缓动，呼应机械构成。", enter: "uip-hardcut", dur: ".42s", ease: "steps(3,end)", stagger: ".09s", amb: "none", ambDur: "0s", hover: "translate(3px,3px)" },
    align: { label: "瞬时对齐", note: "180ms 硬切到位、无位移无循环——克制本身就是瑞士派的表达。", enter: "uip-hardcut", dur: ".18s", ease: "steps(1,end)", stagger: ".03s", amb: "none", ambDur: "0s", hover: "none" },
    slam: { label: "粗野砸落", note: "硬切加错位抖动，2.4 秒一轮的轻微抖动拒绝被驯化。", enter: "uip-hardcut", dur: ".26s", ease: "steps(2,end)", stagger: ".05s", amb: "uip-amb-jitter", ambDur: "2.4s", hover: "translate(4px,4px)" },
    bounce: { label: "网点弹跳", note: "带回弹的放大入场，网点以 3 秒一轮呼吸，悬停歪斜。", enter: "uip-pop", dur: ".55s", ease: "cubic-bezier(.34,1.56,.64,1)", stagger: ".07s", amb: "uip-amb-pulse", ambDur: "3s", hover: "scale(1.08) rotate(-2deg)" },
    swirl: { label: "漩涡旋转", note: "旋转放大入场，互补色以 8 秒一轮振动，制造视幻。", enter: "uip-spin-in", dur: "1.25s", ease: "ease-in-out", stagger: ".1s", amb: "uip-amb-vibe", ambDur: "8s", hover: "rotate(6deg) scale(1.05)" },
    glitch: { label: "故障闪现", note: "steps() 色差错位入场，扫描线 6 秒一轮下移，悬停抖字。", enter: "uip-glitch", dur: ".7s", ease: "steps(6,end)", stagger: ".11s", amb: "uip-amb-scan", ambDur: "6s", hover: "translateX(2px)" },
    blit: { label: "逐格点亮", note: "steps(5) 逐格拼出，4 秒一轮闪烁，边缘始终硬对齐。", enter: "uip-hardcut", dur: ".3s", ease: "steps(5,end)", stagger: ".06s", amb: "uip-amb-blink", ambDur: "4s", hover: "translate(2px,-2px)" },
    weave: { label: "横向织入", note: "纹样带以 clip-path 从左织到右，12 秒一轮循环推移。", enter: "uip-unfold", dur: "1s", ease: "linear", stagger: ".12s", amb: "uip-amb-slide", ambDur: "12s", hover: "scale(1.02)" },
    drop: { label: "纸片甩落", note: "各组件带不同角度旋转落位，落定后不再动。", enter: "uip-tilt", dur: ".68s", ease: "cubic-bezier(.2,.9,.3,1)", stagger: ".1s", amb: "none", ambDur: "0s", hover: "rotate(2deg)" },
    project: { label: "遮幅放映", note: "上下黑边拉开露出版面，颗粒以 1.2 秒一轮细微闪烁。", enter: "uip-wipe", dur: ".9s", ease: "cubic-bezier(.3,0,.2,1)", stagger: ".08s", amb: "uip-amb-grain", ambDur: "1.2s", hover: "translateY(-1px)" },
    typeset: { label: "逐字排版", note: "steps(18) 像打字机一样逐字显现，没有任何装饰性运动。", enter: "uip-type", dur: ".9s", ease: "steps(18,end)", stagger: ".12s", amb: "none", ambDur: "0s", hover: "none" },
    drift: { label: "柔光浮现", note: "由模糊到清晰地浮起，背后光斑 13 秒一轮缓慢漂移。", enter: "uip-drift-in", dur: ".95s", ease: "cubic-bezier(.2,.7,.2,1)", stagger: ".1s", amb: "uip-amb-drift", ambDur: "13s", hover: "scale(1.03)" },
    settle: { label: "标准落位", note: "340ms 轻微上浮淡入，现代设计系统的默认节奏。", enter: "uip-rise", dur: ".34s", ease: "cubic-bezier(.2,.7,.2,1)", stagger: ".045s", amb: "none", ambDur: "0s", hover: "translateY(-1px)" },
    imprint: { label: "手印拓按", note: "带回弹的按印式缩放，颗粒 2 秒一轮轻微浮动。", enter: "uip-stamp", dur: ".78s", ease: "cubic-bezier(.3,1.4,.5,1)", stagger: ".15s", amb: "uip-amb-grain", ambDur: "2s", hover: "scale(.98)" }
  };

  /* ---------- 条目级稳定种子 ---------- */
  function params(style) {
    var h = seedOf(style);
    return {
      seed: h % 1000,
      rot: ((h % 17) - 8),
      n: 3 + ((h >> 4) % 5),
      shift: (h >> 8) % 36,
      phase: (h >> 12) % 100
    };
  }

  /* ============================================================
     条目级设计变体
     19 个族只决定「这类视觉语言长什么样」，同族条目仍需彼此区分
     （classical 有 46 条、construct 22 条）。每个维度用「条目 id + 维度名」
     独立哈希，避免维度之间相关；组合数 115 万，远超 217 条。
     变体只做族内变奏，不改变族的纹理、框形与动效配方。
     ============================================================ */
  var VARIANTS = {
    skel: ["columns", "reverse", "stack", "wide", "centered"],   // 英雄区骨架
    btn: ["square", "pill", "arch", "cut", "ghost"],            // 按钮形态
    card: ["line", "double", "lift", "bare"],                   // 卡片框形
    title: ["normal", "wide", "italic", "caps"],                // 标题处理
    density: ["tight", "normal", "loose"],                      // 间距密度
    media: ["rect", "round", "arch", "tilt", "letterbox"],      // 主视觉框形
    decor: ["tl", "tr", "bl", "br"],                            // 装饰层位置
    bars: ["asc", "desc", "wave", "flat"],                      // 图表编排
    nav: ["inline", "pills", "underline"],                      // 导航形态
    stat: ["plain", "boxed", "ruled", "accent"]                 // 统计块形态
  };
  var VARIANT_KEYS = Object.keys(VARIANTS);

  function hashStr(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      /* 必须用 Math.imul：普通乘法在 h 较大时会超出 2^53 丢失低位精度，导致取模严重偏斜 */
      h = Math.imul(h, 16777619) >>> 0;
    }
    /* 雪崩终结器（murmur3 finalizer），让低位也充分混合 */
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }

  function seedOf(style) {
    return hashStr(String(style.id || (style.name && style.name.zh) || "x"));
  }

  function variant(style) {
    var id = String(style.id || (style.name && style.name.zh) || "x");
    var out = {};
    VARIANT_KEYS.forEach(function (k) {
      out[k] = VARIANTS[k][hashStr(id + "#" + k) % VARIANTS[k].length];
    });
    out.key = VARIANT_KEYS.map(function (k) { return out[k]; }).join(".");
    return out;
  }

  /* ---------- 解析 ---------- */
  function resolve(style, plain) {
    var g = plain ? null : A.motif.resolve(style);
    var key = g ? g.key : "platform";
    var skin = SKINS[key] || SKINS.platform;
    var m = MOTIONS[skin.motion] || MOTIONS.settle;
    return {
      key: key,
      label: g ? g.label : "纯令牌",
      grammar: g,
      skin: skin,
      motion: m,
      motionKey: skin.motion,
      params: params(style),
      variant: variant(style),
      plain: !!plain
    };
  }

  /* ---------- 根节点动效变量 ---------- */
  function motionVars(L) {
    var m = L.motion, p = L.params;
    return [
      "--u-enter:" + m.enter,
      "--u-enter-dur:" + m.dur,
      "--u-enter-ease:" + m.ease,
      "--u-stagger:" + m.stagger,
      "--u-amb:" + m.amb,
      "--u-amb-dur:" + m.ambDur,
      "--u-hover:" + m.hover,
      "--u-seed-rot:" + p.rot + "deg",
      "--u-seed-n:" + p.n,
      "--u-seed-shift:" + p.shift + "px",
      "--u-seed-phase:-" + (p.phase / 10).toFixed(1) + "s"
    ].join(";");
  }

  /* ---------- 族 + 条目专属装饰层 ---------- */
  function dots(n) {
    var out = "";
    for (var i = 0; i < n; i++) out += '<i style="--u-i:' + i + '"></i>';
    return out;
  }

  function decor(style, view, L) {
    if (L.plain) return "";
    var p = L.params, d = L.skin.decor, n = p.n;
    var ch = esc(String(style.name.zh || "风").slice(0, 1));
    var tag = String(style.name.en || "").slice(0, 16);
    var inner = "";

    if (d === "seal") {
      inner = '<b>' + ch + '</b><span>' + esc(tag) + '</span>';
    } else if (d === "rose") {
      inner = '<svg viewBox="0 0 80 80" aria-hidden="true"><g style="fill:none;stroke:var(--u-accent);stroke-width:1.3">' +
        '<circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="22"/><circle cx="40" cy="40" r="9"/>' +
        '<path d="M40 6V74M6 40H74M16 16L64 64M64 16L16 64"/></g></svg>';
    } else if (d === "numeral") {
      inner = '<b>' + (view === "form" ? "03" : view === "dashboard" ? "02" : "01") + '</b><span>' + esc(tag) + '</span>';
    } else if (d === "rays") {
      inner = dots(n + 4);
    } else if (d === "halftone") {
      inner = dots(n * n);
    } else if (d === "scanbar") {
      inner = dots(n + 2);
    } else if (d === "pixels") {
      inner = dots(n * 2);
    } else if (d === "lozenge") {
      inner = dots(n + 3);
    } else if (d === "perforation") {
      inner = dots(n * 2);
    } else if (d === "vine") {
      inner = '<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M0 50C24 42 20 16 48 22S86 46 120 8" ' +
        'style="fill:none;stroke:var(--u-accent);stroke-width:2;stroke-linecap:round"/>' +
        '<circle cx="48" cy="22" r="5" style="fill:var(--u-accent)"/><circle cx="88" cy="38" r="3" style="fill:var(--u-accent)"/></svg>';
    } else if (d === "spiral") {
      inner = '<svg viewBox="0 0 80 80" aria-hidden="true"><g style="fill:none;stroke:var(--u-accent);stroke-width:1.6">' +
        '<circle cx="40" cy="40" r="8"/><circle cx="40" cy="40" r="16"/><circle cx="40" cy="40" r="24"/><circle cx="40" cy="40" r="32"/></g></svg>';
    } else if (d === "torn") {
      inner = dots(n);
    } else if (d === "folio") {
      inner = '<b>§</b><span>' + esc(tag) + '</span>';
    } else if (d === "glowmark") {
      inner = dots(n);
    } else if (d === "gridmark") {
      inner = '<span>' + esc(tag) + '</span>';
    } else if (d === "hand") {
      inner = dots(n + 2);
    } else if (d === "concrete") {
      inner = dots(n);
    } else if (d === "canvasmark") {
      inner = '<span>' + esc(tag) + '</span>';
    }

    return '<div class="uip-ritual" data-mark="' + d + '" data-view="' + view + '" aria-hidden="true">' +
      '<div class="uip-ritual-inner">' + inner + '</div></div>';
  }

  /* ---------- 仪表盘图表：形状随族变化，编排随条目变化 ---------- */
  function chart(style, values, L) {
    var d = L.plain ? "bar" : L.skin.chart;
    var mode = L.plain ? "asc" : (L.variant ? L.variant.bars : "asc");
    /* 用独立哈希而不是 params.seed：seed 值域只有 1000，217 条会撞，
       撞了的话两条的图表就完全一样 */
    var id = String(style.id || (style.name && style.name.zh) || "x");
    var h = hashStr(id + "#chart");
    var n = 5 + (h % 5); /* 5–9 根 */
    var out = [];
    for (var i = 0; i < n; i++) {
      var k = n > 1 ? i / (n - 1) : 0;
      var jitter = hashStr(id + "#bar" + i) % 9;
      var v;
      if (mode === "asc") v = 26 + k * 62 + jitter;
      else if (mode === "desc") v = 88 - k * 62 + jitter;
      else if (mode === "wave") {
        /* 相位、振幅、频率都要有自由度：只变相位的话组合数太少，54 条 wave 会大量相撞 */
        var phase = ((h >>> 8) % 360) * Math.PI / 180;
        var amp = 24 + ((h >>> 16) % 16);
        var freq = 1 + ((h >>> 4) % 2);
        v = 54 + Math.round(Math.sin(k * Math.PI * 2 * freq + phase) * amp) + jitter;
      } else v = 52 + (hashStr(id + "#flat" + i) % 22);
      out.push(Math.max(8, Math.min(96, Math.round(v))));
    }
    return '<div class="uip-bars" data-chart="' + d + '" data-v-bars="' + mode + '">' +
      out.map(function (h2, i) {
        return '<i style="height:' + h2 + '%;--u-i:' + i + ';opacity:' + (0.45 + i * 0.07).toFixed(2) + '"></i>';
      }).join("") + '</div>';
  }

  /* ---------- 说明面板数据 ---------- */
  var VIEW_LABEL = { landing: "落地页", dashboard: "仪表盘", form: "表单", gallery: "组件画廊" };
  var RULE_LABEL = ["按钮", "卡片与导航", "输入与标签", "数据与图表"];

  function describe(style, view, L) {
    var v = VIEW_LABEL[view] ? view : "landing";
    return {
      key: L.key,
      label: L.label,
      view: v,
      viewLabel: VIEW_LABEL[v],
      ritual: L.plain ? "纯令牌模式：四个页面完全同构，不做任何风格化处理。" : L.skin.views[v],
      rules: L.plain ? [] : L.skin.rules.map(function (r, i) {
        return { name: RULE_LABEL[i], text: r };
      }),
      motion: L.motion,
      motionKey: L.motionKey,
      params: L.params,
      variant: L.variant,
      seedText: String(style.id || "") + " → " + L.params.seed
    };
  }

  A.uiLang = {
    SKINS: SKINS,
    MOTIONS: MOTIONS,
    VARIANTS: VARIANTS,
    VARIANT_KEYS: VARIANT_KEYS,
    VIEW_LABEL: VIEW_LABEL,
    resolve: resolve,
    motionVars: motionVars,
    decor: decor,
    chart: chart,
    describe: describe,
    seedOf: seedOf,
    variant: variant,
    keys: Object.keys(SKINS)
  };
})(window);
