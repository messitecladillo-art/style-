/* AI 交接层（AI Handoff）
   把一条风格编译成「模型能直接引用」的约束，而不是让模型看着截图猜。

   对应调研的四个缺口：
     1 没有单一事实源 → Design Intent + 禁用清单 + token / 组件契约 + 多格式规则包
     2 约束没有前置   → 10 类状态矩阵 + 可勾选验收清单（含 WCAG 硬门槛）
     3 没有渲染闭环   → CSS 回贴比对：解析 AI 产出的变量，逐项算色差 / 数值偏差 / 硬编码 / 跨屏漂移
     4 验证成本       → 判断线由 airisk.js 给出，验收清单可下载

   纯 ES5、零依赖、不发起任何请求，file:// 直接可用。 */

(function (global) {
  var A = global.ART_ATLAS;
  var esc = A.util.esc;

  /* ============================================================
     一、19 族各自的「设计意图」
     feels / never 各三词，signature 是一个只有这个族会做的具体动作。
     ban 是这个族最容易被 AI 用通用组件糊弄过去的地方。
     ============================================================ */
  var INTENT_LIB = {
    sacred: {
      feels: ["肃穆", "金底平面", "仪式感"], never: ["轻快", "扁平无框", "科技蓝"],
      signature: "英雄区上方悬一枚玫瑰窗，标题两侧压烛台细线，金箔流光 11 秒扫过一次。",
      ban: ["把彩窗简化成三张等宽圆角卡片", "用紫色渐变替代金箔平面", "去掉尖拱端头，改成通用 pill 按钮"]
    },
    classical: {
      feels: ["均衡", "有纵深", "克制"], never: ["跳弹", "霓虹", "满版出血"],
      signature: "主视觉按三角构图偏右，底部一条横向檐线收口，卡片套双层画框。",
      ban: ["用大投影和玻璃拟态造纵深", "把标题做成超大渐变字", "给所有卡片加统一 16px 圆角"]
    },
    eastasian: {
      feels: ["留白", "线描", "卷轴"], never: ["网格密排", "重阴影", "横排大标题"],
      signature: "标题竖排于右侧栏线外，画面自右向左展开，落款盖一枚朱印。",
      ban: ["把竖排标题改成横排居中", "用阴影卡片代替「只留一线」的边界", "用网格线分栏代替留白分栏"]
    },
    organic: {
      feels: ["生长", "曲线", "手作"], never: ["直角切割", "模块格", "硬切动效"],
      signature: "鞭索曲线从边角生长并环绕英雄区，轮廓像被一笔描出。",
      ban: ["用 borderRadius: 999px 冒充有机曲线", "把卷须装饰删掉只留椭圆卡片", "用 steps() 硬切入场"]
    },
    deco: {
      feels: ["对称", "放射", "金黑高反差"], never: ["随意", "低对比", "柔和 pastel"],
      signature: "顶部放射日芒，英雄区呈摩天楼阶梯轮廓，按钮一律切斜角。",
      ban: ["只用一张渐变背景代表装饰艺术", "按钮改回标准圆角", "把阶梯收分压平成一排等高卡"]
    },
    construct: {
      feels: ["硬边", "原色", "非对称均衡"], never: ["柔和", "渐变", "装饰曲线"],
      signature: "粗黑线把英雄区一分为二，编号 01 落在左上角，色块只有三原色。",
      ban: ["加入柔和阴影与过渡", "把非对称网格改成居中三卡", "擅自增加调色板之外的高亮色"]
    },
    swiss: {
      feels: ["网格", "左对齐", "极度克制"], never: ["纹理", "弹跳", "装饰性插画"],
      signature: "严格栏线定位、字号对比极大，交互是 180ms 硬切到位，不产生位移。",
      ban: ["加任何阴影、纹理或渐变", "把左对齐改成居中英雄区", "给按钮加悬停放大回弹"]
    },
    brutal: {
      feels: ["粗野", "暴露结构", "生硬"], never: ["精致", "圆润", "顺滑"],
      signature: "原始边框与错位抖动保留可见，组件像未打磨的混凝土块。",
      ban: ["把粗边框磨成细线", "替用户「修好」刻意的错位", "用统一缓动把硬切抹平"]
    },
    pop: {
      feels: ["明快", "网点", "通俗"], never: ["寡淡", "极简", "低饱和"],
      signature: "印刷网点与回弹放大入场，悬停时轻微歪斜。",
      ban: ["把网点删成纯色块", "用低饱和莫兰迪色替代原色", "去掉所有回弹只留淡入"]
    },
    psychedelic: {
      feels: ["漩涡", "互补振动", "密集"], never: ["冷静", "留白过多", "单色"],
      signature: "旋转放大入场，互补色以 8 秒一轮振动，标题随弧线变形。",
      ban: ["简化成一张紫色渐变海报", "把互补色压成同色系", "关闭循环动效当作静态处理"]
    },
    neon: {
      feels: ["暗底", "发光", "扫描线"], never: ["暖纸", "柔光浅底", "哑光"],
      signature: "深底上叠色差错位，扫描线 6 秒一轮下移，悬停抖字。",
      ban: ["把深底改成浅色卡片", "用普通阴影替代光晕", "为了可读性把发光全删掉（应改为提高文字对比度）"]
    },
    pixel: {
      feels: ["硬像素", "逐格", "低分辨率"], never: ["抗锯齿柔化", "流体曲线", "渐变"],
      signature: "steps(5) 逐格拼出，所有边缘硬对齐，4 秒一轮闪烁。",
      ban: ["用 CSS 圆角与阴影柔化边缘", "引入半透明渐变层", "把阶梯图形改成平滑 SVG 曲线"]
    },
    textile: {
      feels: ["织纹", "横向连续", "手工"], never: ["纯色平面", "随机排布", "极简无纹"],
      signature: "纹样带用 clip-path 从左织到右，12 秒一轮循环推移。",
      ban: ["把织纹换成一张普通背景图", "打散连续纹样的周期", "用通用卡片网格替代菱形母题"]
    },
    collage: {
      feels: ["拼贴", "错位", "多来源"], never: ["整齐", "统一圆角", "单一样式"],
      signature: "各组件带不同角度旋转落位，落定后不再动。",
      ban: ["把所有元素对齐到同一栅格", "统一成一种卡片样式", "抹掉纸张撕边与叠压关系"]
    },
    cinema: {
      feels: ["遮幅", "颗粒", "叙事"], never: ["明亮仪表盘", "密集控件", "高饱和按钮"],
      signature: "上下黑边拉开露出版面，颗粒 1.2 秒一轮细微闪烁。",
      ban: ["去掉遮幅只留普通 hero", "把颗粒滤镜关掉", "用标准 SaaS 仪表盘布局替代宽银幕比例"]
    },
    type: {
      feels: ["字体主导", "编排", "无装饰"], never: ["插画", "图标堆砌", "彩色卡片"],
      signature: "steps(18) 逐字排版显现，信息层级完全靠字号与栏线。",
      ban: ["加入装饰性插画或 emoji 图标", "用彩色状态卡替代字重层级", "把等宽编号换成圆点列表"]
    },
    glass: {
      feels: ["通透", "层叠", "柔光"], never: ["硬边", "高对比粗线", "平面无层次"],
      signature: "由模糊到清晰浮起，背后光斑 13 秒一轮缓慢漂移。",
      ban: ["用不透明实色卡替代层叠", "删掉背景光斑只留描边", "把文字对比度压到 4.5:1 以下"]
    },
    platform: {
      feels: ["规范", "一致", "可预测"], never: ["即兴", "装饰溢出", "自造组件"],
      signature: "严格复用平台既有组件与 token，340ms 轻微上浮，不做任何自定义仪式。",
      ban: ["另造一套按钮与输入组件", "引入平台色板之外的强调色", "用自绘 SVG 替代官方图标集"]
    },
    primal: {
      feels: ["粗粝", "手印", "原始"], never: ["精密", "光滑", "数字感"],
      signature: "按印式带回弹缩放，颗粒 2 秒一轮轻微浮动，边缘保留不规则。",
      ban: ["把不规则边缘修成矢量圆角", "换成干净的无衬线系统字体", "用细线网格替代手绘感分隔"]
    }
  };

  /* 跨族通用的反同质化禁令：直接对应「Zombie UI / AI slop」的公开归纳 */
  var UNIVERSAL_BAN = [
    "紫色 / 靛蓝渐变 hero 与三张等宽圆角卡片（AI 生成界面的默认中位数）",
    "未经本规则包定义的十六进制色值；所有颜色必须引用 var(--*)",
    "12px 以下正文、低于 4.5:1 的正文对比度、低于 3:1 的控件边界",
    "<div onClick> 冒充按钮；缺键盘焦点态、缺 aria-label 的图标按钮",
    "只有成功路径：缺错误、空、加载、禁用、重试与权限分支",
    "!important 与行内样式覆盖、绝对定位硬编码坐标",
    "为所有页面套同一套「模板仪表盘 KPI 三卡」",
    "循环动效不提供 prefers-reduced-motion 降级",
    "把占位符文案、假数据与假图表当作成品交付",
    "自定义组件却不复用项目已有组件库（组件召回缺失）"
  ];

  /* 调研证据：每个功能对应哪一条公开结论，固化在产品里而不是只写在报告里 */
  var EVIDENCE = [
    { n: "62%", text: "设计师把「输出不一致 / 不可靠」列为首要挑战", src: "AI in Design 2026 · 900+ 设计师", hit: "规则包" },
    { n: "32%", text: "只有三成多人能直接依赖 AI 输出", src: "Figma 2025 AI Report · 2,500 人", hit: "验收清单" },
    { n: "66%", text: "最大痛点是「几乎对、但差一点」", src: "Stack Overflow 2025 · 49,009 份", hit: "回贴比对" },
    { n: "95.9%", text: "主流首页存在可检测 WCAG 失败", src: "WebAIM Million 2026", hit: "无障碍门槛" }
  ];

  /* ============================================================
     二、Design Intent
     ============================================================ */
  function intent(style) {
    var g = A.motif.resolve(style);
    var L = A.uiLang.resolve(style, false);
    var d = A.uiLang.describe(style, "landing", L);
    var lib = INTENT_LIB[g.key] || INTENT_LIB.platform;
    return {
      id: style.id,
      zh: style.name.zh,
      en: style.name.en,
      period: style.periodText,
      grammar: g.label,
      language: d.label,
      motion: L.motion.label,
      summary: style.summary,
      traits: (style.traits || []).slice(0, 4),
      feels: lib.feels,
      never: lib.never,
      signature: lib.signature,
      ritual: d.ritual,
      rules: d.rules,
      ban: lib.ban.concat(UNIVERSAL_BAN),
      sourceNote: "由条目的视觉语法族与设计语言族确定性推导；可在数据层用 grammar 字段覆盖。"
    };
  }

  /* ============================================================
     三、10 类状态矩阵（AI 默认只给第 1 类）
     ============================================================ */
  function stateMatrix(style) {
    var g = A.motif.resolve(style);
    var L = A.uiLang.resolve(style, false);
    var t = A.uiPreview.tokens(style, "auto");
    var sp = A.uiPreview.spec(style, "auto");
    var err = sp.scale["700"], ok = sp.scale["600"];
    var def = [
      { key: "default", label: "默认", req: "按钮、输入、卡片、导航按组件契约实现，颜色只取 var(--*)", a11y: "语义元素 / 可见文字 / 名称完整", note: g.note },
      { key: "hover", label: "悬停", req: "只做「" + L.motion.hover + "」这一动作，不引入新颜色或新圆角", a11y: "指针与键盘两条路径都要有反馈", note: "动效族：" + L.motion.label },
      { key: "focus", label: "键盘聚焦", req: "独立 :focus-visible 样式，用 --line 或 --accent 加 2px 外环", a11y: "对比度 ≥3:1，不得 outline:none 后不补样式", note: "描边基准：" + t.border },
      { key: "disabled", label: "禁用", req: "使用 --text-muted 与 --surface-2，保留形状、降低对比", a11y: "aria-disabled / 真实 disabled，不可只改颜色", note: "弱化色：" + t.muted },
      { key: "loading", label: "加载", req: "骨架占位保持最终尺寸，避免布局跳动", a11y: "aria-busy 与 role=status，动效需可关闭", note: "入场节奏：" + L.motion.dur + " / " + L.motion.stagger },
      { key: "empty", label: "空状态", req: "说明「为什么空」并给一个明确主行动", a11y: "标题层级正确，CTA 是可聚焦 button", note: "版式：" + g.layout + "，不要塞满占位图" },
      { key: "error", label: "错误", req: "内联错误文字 + 字段级提示，颜色取 " + err, a11y: "role=alert / aria-invalid / aria-describedby", note: "不得只用红色边框表示错误" },
      { key: "success", label: "成功", req: "结果确认 + 可撤销入口，颜色取 " + ok, a11y: "role=status，不自动抢焦点", note: "与错误态必须形状可区分，不仅靠颜色" },
      { key: "retry", label: "重试 / 取消", req: "保留用户已输入内容，提供重试与取消两条出口", a11y: "重复提交要禁用按钮并说明原因", note: "取消动作不可破坏性执行" },
      { key: "permission", label: "权限分支", req: "按角色给出可见 / 隐藏 / 只读三种形态", a11y: "隐藏项不得留在 Tab 顺序里", note: "不要把权限判断只放在前端样式上" }
    ];
    return def;
  }

  /* ============================================================
     四、验收清单（把约束前置，而不是事后审计）
     ============================================================ */
  function checklist(style, theme) {
    var it = intent(style), sp = A.uiPreview.spec(style, theme || "auto");
    var t = sp.tokens, sum = A.a11y.summary(sp.audit);
    var fails = sp.audit.filter(function (r) { return !r.pass; });
    var lines = [];
    var h = function (s) { lines.push("", "## " + s, ""); };
    var c = function (s) { lines.push("- [ ] " + s); };

    lines.push("# 验收清单 · " + it.zh + " (" + it.en + ")");
    lines.push("");
    lines.push("生成者：________　审阅者：________　日期：________");
    lines.push("");
    lines.push("> 本清单由艺格按「" + it.grammar + " / " + it.language + "」确定性生成。逐项勾选后再合并，未勾选项写明原因。");
    lines.push("> 主题：" + (t.dark ? "dark" : "light") + "；令牌基线见随包 tokens.css。");

    h("1 意图与风格识别");
    c("界面气质符合「" + it.feels.join(" / ") + "」，没有出现「" + it.never.join(" / ") + "」");
    c("签名细节已实现：" + it.signature);
    c("页面仪式已实现：" + it.ritual);
    c("未出现通用紫色渐变 hero / 三张等宽圆角卡片 / 模板 KPI 三卡");

    h("2 视觉还原（渲染闭环）");
    c("在目标视口截图与参考样张叠图比对，间距误差 ≤1px、色值误差 ≤1 色阶");
    c("字号、字重、行高、字距与规格阶梯一致（display " + sp.typography.display.size + " / body " + sp.typography.body.size + " / tracking " + t.tracking + "）");
    c("圆角 " + t.radius + "、边框 " + t.border + "、阴影 " + t.shadow + " 未被「差不多」的值替换");
    c("色值全部引用 var(--*)；硬编码 hex 数量 = 0；!important 数量 = 0");

    h("3 令牌与跨屏一致性");
    c("桌面 / 平板 / 手机三个断点下同一 token 取值相同，无跨断点漂移");
    c("320px、390px、834px、1180px 四个视口无横向溢出、无内容裁切");
    c("断点之间内容连续适配，不是在断点处突然换一套布局");
    c("浅色与深色主题各自独立审计，未复用对方的文字色");

    h("4 状态与异常（快乐路径之外）");
    stateMatrix(style).forEach(function (s) {
      c(s.label + "：" + s.req + "；" + s.a11y);
    });

    h("5 无障碍硬门槛");
    c("正文与辅助文字对比度 ≥4.5:1，控件边界 ≥3:1（WCAG 2.1 AA）");
    c("全键盘可达，焦点环可见，无焦点陷阱；图标按钮有可访问名称");
    c("图片有 alt，表单有可见 label，根元素有 lang");
    c("所有循环动效提供 prefers-reduced-motion 降级");
    if (fails.length) {
      c("本主题基线尚有 " + fails.length + " 组对比度未达标，需按规格页建议修正后再验收：");
      fails.forEach(function (r) {
        c("　· " + r.label + " 当前 " + r.ratio.toFixed(2) + ":1 / 目标 " + r.target + ":1" +
          (r.fix ? "，建议 " + r.fix.color : "，需更换背景组合"));
      });
    } else {
      c("本主题基线 " + sum.total + " 组对比度全部达标（" + sum.aaa + " 组 AAA）");
    }

    h("6 代码与交接");
    c("复用项目现有组件，未重复造轮子；新增组件有文档与状态覆盖");
    c("数据绑定对接真实接口契约，不是假数据 / 假列表 / 假分页");
    c("生成物已通过浏览器实跑，不是「模型声称已实现」");
    c("把实际 CSS 贴回工作台「回贴比对」，漂移检查无 red 项");

    h("7 判断线");
    var risk = A.aiRisk.forStyle(style);
    c("本风格 AI 友好度 " + risk.score + " 分（" + risk.verdict + "，经验返工 " + risk.rework + "）");
    c("若实际改动超过 50%，停止迭代，改为手写核心视觉层（METR 经验判断线，非测量值）");
    c("记录实现 / 审查 / 返工三项耗时，用于下次判断是否仍值得交给 AI");
    lines.push("", "---", "", risk.disclaimer, "");
    return lines.join("\n");
  }

  /* ============================================================
     五、多格式规则包
     ============================================================ */
  function tokenBlock(style, theme) {
    var f = A.uiPreview.themeFormats(style, theme || "auto");
    for (var i = 0; i < f.length; i++) if (f[i].key === "css") return f[i].text;
    return "";
  }

  function contractLines(style) {
    var it = intent(style), t = A.uiPreview.tokens(style, "auto"), sp = A.uiPreview.spec(style, "auto");
    return [
      "令牌基线：bg " + t.bg + " / surface " + t.surface + " / text " + t.ink +
        " / muted " + t.muted + " / line " + t.line + " / accent " + t.accent +
        " / accent-contrast " + t.accentInk,
      "形状基线：radius " + t.radius + " / border " + t.border + " / shadow " + t.shadow,
      "字体基线：" + t.font + " / mono " + t.mono + " / tracking " + t.tracking,
      "间距阶梯：" + Object.keys(sp.spacing).map(function (k) { return k + " " + sp.spacing[k]; }).join(", "),
      ""
    ].concat(it.rules.map(function (r, i) { return (i + 1) + ". " + r.name + "：" + r.text; }));
  }

  function stateLines(style) {
    return stateMatrix(style).map(function (s) {
      return "- **" + s.label + "** — " + s.req + "；" + s.a11y;
    });
  }

  function banLines(style) {
    return intent(style).ban.map(function (b) { return "- " + b; });
  }

  /* 条目级变体：把 uilang 派生的十个维度翻译成可执行的实现要求，
     否则模型只会照着族级规则写，217 条里同族的会长得一模一样。 */
  var VARIANT_LABEL = {
    skel: "英雄区骨架", btn: "按钮形态", card: "卡片框形", title: "标题处理",
    density: "间距密度", media: "主视觉框形", decor: "装饰层位置", bars: "图表编排",
    nav: "导航形态", stat: "统计块形态"
  };
  var VARIANT_DESC = {
    skel: { columns: "文案与主视觉左右分栏", reverse: "主视觉在左、文案在右", stack: "文案在上、主视觉在下", wide: "文案栏明显更宽", tight: "主视觉栏更宽" },
    btn: { square: "直角矩形", pill: "胶囊形", arch: "上缘拱起", cut: "对角切角", ghost: "无填充、仅描边" },
    card: { line: "单线边框", double: "内嵌双层画框", lift: "无边框、靠投影浮起", bare: "无边框无底色，只留顶部细线" },
    title: { normal: "常规字距与字重", wide: "加大字距、减轻字重", italic: "斜体", caps: "宽字距粗体" },
    density: { tight: "紧凑（约为标准的 0.7 倍）", normal: "标准", loose: "舒展（约为标准的 1.4 倍）" },
    media: { rect: "直角", round: "正圆", arch: "上缘尖拱", tilt: "左右斜切", letterbox: "宽银幕遮幅" },
    decor: { tl: "左上角", tr: "右上角", bl: "左下角", br: "右下角" },
    bars: { asc: "由低到高递增", desc: "由高到低递减", wave: "起伏波动", flat: "大致平齐" },
    nav: { inline: "纯文字行内排列", pills: "胶囊底色，当前项用强调色", underline: "当前项用强调色下划线" },
    stat: { plain: "无框", boxed: "带边框与底色", ruled: "顶部一条强调线", accent: "数字用强调色" }
  };

  function variantLines(style) {
    var v = A.uiLang.variant(style);
    return A.uiLang.VARIANT_KEYS.map(function (k) {
      return "- **" + VARIANT_LABEL[k] + "**：" + (VARIANT_DESC[k][v[k]] || v[k]);
    });
  }

  function rules(style, theme, key) {
    var it = intent(style), risk = A.aiRisk.forStyle(style);
    var css = tokenBlock(style, theme);
    var head = "# " + it.zh + " · AI 设计交接规则\n\n" +
      "> 风格 " + it.en + "（" + it.period + "） / 视觉语法 " + it.grammar +
      " / 设计语言 " + it.language + " / 动效 " + it.motion + "\n" +
      "> " + it.summary + "\n";

    if (key === "intent") {
      return head + "\n## Design intent\n\n" +
        "- **Feels like**：" + it.feels.join("、") + "\n" +
        "- **Never feels like**：" + it.never.join("、") + "\n" +
        "- **一个只有我们会做的细节**：" + it.signature + "\n" +
        "- **页面仪式**：" + it.ritual + "\n\n" +
        "## 可观察特征\n\n" + it.traits.map(function (x) { return "- " + x; }).join("\n") + "\n\n" +
        "## 为什么不是「干净的现代感」\n\n" + it.grammar + "：" + A.motif.resolve(style).note + "\n\n" +
        "> " + it.sourceNote + "\n";
    }

    if (key === "acceptance") return checklist(style, theme);

    if (key === "figma") {
      return head + "\n## Figma 文件结构要求（MCP / Code Connect 前置条件）\n\n" +
        "截图只告诉模型「长什么样」，结构化数据才告诉它「是什么」。交给编码 Agent 之前，设计文件必须满足：\n\n" +
        "- 所有重复元素做成 **发布库组件**，并用 Code Connect 映射到代码组件；不要有 detached instance\n" +
        "- 颜色、间距、圆角、字号全部用 **variables**，并为 Web 填写 code syntax（如 `--accent`）\n" +
        "- 列表 / 栅格 / 行列一律用 **auto layout**，禁止绝对定位硬编码坐标\n" +
        "- 图层用意图命名：`CardContainer` / `CTA_Button` / `ProductImage`，不要 `Frame1337` / `Group5`\n" +
        "- 为主要断点各建一个 frame，让响应式行为显式可见\n" +
        "- 用 annotations 写清状态与交互：悬停、聚焦、错误、空、加载、权限分支\n\n" +
        "## 组件映射\n\n" + contractLines(style).join("\n") + "\n\n" +
        "## 交给 Agent 的话术\n\n" +
        "```\n用 get_design_context 读取选中 frame，get_variable_defs 取 token。\n" +
        "只使用 src/components/ui 下的组件与随包 tokens.css 的 var(--*)，不要新建组件，不要硬编码色值。\n" +
        "实现本页全部 10 类状态，并通过随包 acceptance.md 后再回报完成。\n```\n\n" +
        "## 本风格特有禁令\n\n" + banLines(style).join("\n") + "\n";
    }

    if (key === "cursor") {
      return "---\n" +
        "description: " + it.zh + " (" + it.en + ") 前端设计语言约束\n" +
        "globs: \"**/*.{css,scss,tsx,jsx,vue,svelte,html}\"\n" +
        "alwaysApply: true\n" +
        "---\n\n" + head +
        "\n## 必须遵守\n\n" + contractLines(style).join("\n") + "\n\n" +
        "## 条目级变体（这条风格独有）\n\n" + variantLines(style).join("\n") + "\n\n" +
        "## 状态与异常\n\n" + stateLines(style).join("\n") + "\n\n" +
        "## 禁止\n\n" + banLines(style).join("\n") + "\n\n" +
        "## 验收\n\n- 参考 acceptance.md 逐项勾选后才算完成\n" +
        "- 不要声称「已实现响应式 / 已处理异常」而不实际运行检查\n" +
        "- AI 生成友好度 " + risk.score + " 分，策略：" + risk.verdict + "\n";
    }

    /* 默认：CLAUDE.md */
    return head +
      "\n## 1. Design intent\n\n" +
      "- **Feels like**：" + it.feels.join("、") + "\n" +
      "- **Never feels like**：" + it.never.join("、") + "\n" +
      "- **签名细节**：" + it.signature + "\n" +
      "- **页面仪式**：" + it.ritual + "\n\n" +
      "形容词会产生「中位数审美」。以上四条是硬约束，不要用「干净 / 现代 / 高级」代替。\n\n" +
      "## 2. 唯一事实源：设计令牌\n\n" +
      "所有颜色、圆角、字体、间距必须引用下列变量，**禁止硬编码**：\n\n```css\n" + css + "\n```\n\n" +
      "## 3. 组件契约\n\n" + contractLines(style).join("\n") + "\n\n" +
      "## 4. 条目级变体（这条风格独有，必须逐项落实）\n\n" +
      "同一个语法族里有几十条风格，靠下面十项彼此区分。**不要按族级通例写**——照通例写出来的会和同族其它风格一模一样：\n\n" +
      variantLines(style).join("\n") + "\n\n" +
      "## 5. 状态与异常（默认只做第 1 条是不够的）\n\n" + stateLines(style).join("\n") + "\n\n" +
      "## 6. 禁止清单\n\n" + banLines(style).join("\n") + "\n\n" +
      "## 7. 无障碍硬门槛\n\n" +
      "- 正文 ≥4.5:1、控件边界 ≥3:1；正文不小于 16px（本项目规格见 acceptance.md）\n" +
      "- 使用原生 button / input / label；图标按钮必须有可访问名称；焦点环可见\n" +
      "- 所有循环动效提供 `prefers-reduced-motion` 降级\n\n" +
      "## 8. 验证闭环\n\n" +
      "写完 CSS 后**必须**在浏览器里渲染并截图，与参考样张叠图比对；\n" +
      "模型看不到自己写的结果，这一步不能省略，也不能用「看起来没问题」代替。\n" +
      "把最终 CSS 贴回艺格工作台的「回贴比对」逐项核对后再回报完成。\n\n" +
      "## 9. 判断线\n\n" +
      "- 本风格 AI 友好度 " + risk.score + " 分 → " + risk.verdict + "（经验返工 " + risk.rework + "）\n" +
      "- " + risk.decision + "\n" +
      "- 若实际改动超过 50%，停止迭代改手写。\n\n" +
      "> " + risk.disclaimer + "\n";
  }

  function packReadme(style) {
    var it = intent(style), risk = A.aiRisk.forStyle(style);
    return "# " + it.zh + " · AI 交接包\n\n" +
      "生成自「艺格 · 世界艺术风格图谱」，零构建、可直接放进项目。\n\n" +
      "## 文件用途\n\n" +
      "| 文件 | 放到哪里 | 作用 |\n|---|---|---|\n" +
      "| `CLAUDE.md` | 项目根目录 | Claude Code 的项目级约束 |\n" +
      "| `.cursor/rules/" + it.id + ".mdc` | Cursor 规则目录 | Cursor 的 alwaysApply 规则 |\n" +
      "| `figma-mcp-rules.md` | 交给设计师 / 放进设计系统仓库 | Figma 文件结构与 MCP 话术 |\n" +
      "| `design-intent.md` | 评审会材料 | 一页纸意图，给非技术成员 |\n" +
      "| `tokens.css` | 样式入口 | 唯一事实源，四种格式另见工作台 |\n" +
      "| `acceptance.md` | PR 模板 / 验收单 | 逐项勾选后再合并 |\n\n" +
      "## 建议顺序\n\n" +
      "1. 先放 tokens.css，再放规则文件，最后让模型开始写页面。\n" +
      "2. 生成后把实际 CSS 贴回工作台「回贴比对」，检查色差与硬编码。\n" +
      "3. 按 acceptance.md 补齐 10 类状态并逐项勾选。\n\n" +
      "## 本风格判断\n\n" +
      "- AI 生成友好度 **" + risk.score + "/100** → " + risk.verdict + "\n" +
      "- 最弱两项：" + risk.weakest.map(function (d) { return d.label + " " + d.score; }).join("、") + "\n" +
      "- " + risk.decision + "\n\n" +
      "> " + risk.disclaimer + "\n";
  }

  var FORMATS = [
    { key: "claude", label: "CLAUDE.md", ext: "md", name: "CLAUDE.md", type: "text/markdown;charset=utf-8" },
    { key: "cursor", label: "Cursor rules", ext: "mdc", name: ".cursor/rules", type: "text/markdown;charset=utf-8" },
    { key: "figma", label: "Figma MCP 规则", ext: "md", name: "figma-mcp-rules.md", type: "text/markdown;charset=utf-8" },
    { key: "intent", label: "Design intent", ext: "md", name: "design-intent.md", type: "text/markdown;charset=utf-8" },
    { key: "acceptance", label: "验收清单", ext: "md", name: "acceptance.md", type: "text/markdown;charset=utf-8" },
    { key: "tokens", label: "tokens.css", ext: "css", name: "tokens.css", type: "text/css;charset=utf-8" },
    { key: "readme", label: "包说明", ext: "md", name: "README.md", type: "text/markdown;charset=utf-8" }
  ];

  function pack(style, theme) {
    var it = intent(style);
    return FORMATS.map(function (f) {
      var text = f.key === "tokens" ? tokenBlock(style, theme) :
        f.key === "readme" ? packReadme(style) : rules(style, theme, f.key);
      var name = f.key === "cursor" ? ".cursor/rules/" + it.id + ".mdc" : f.name;
      return { key: f.key, label: f.label, name: name, ext: f.ext, type: f.type, text: text };
    });
  }

  /* ============================================================
     六、CSS 回贴比对（渲染闭环的人工替代）
     解析 AI 产出的 CSS 变量，与期望令牌逐项比对。
     ============================================================ */
  function hex2rgb(hex) { return A.a11y.hex2rgb(hex); }
  function srgbToLinear(v) { return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }

  function oklab(hex) {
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

  function deltaE(a, b) {
    var x = oklab(a), y = oklab(b);
    return Math.sqrt(Math.pow((x.L - y.L) * 100, 2) + Math.pow((x.a - y.a) * 100, 2) + Math.pow((x.b - y.b) * 100, 2));
  }

  function normColor(v) {
    var s = String(v || "").trim().toLowerCase();
    var m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})\b/);
    if (m) {
      var h = m[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return "#" + h;
    }
    var rgb = s.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
    if (rgb) {
      var f = function (n) { var t = Math.max(0, Math.min(255, +n)).toString(16); return t.length === 1 ? "0" + t : t; };
      return "#" + f(rgb[1]) + f(rgb[2]) + f(rgb[3]);
    }
    return null;
  }

  function num(v) {
    var m = String(v || "").match(/-?\d+(\.\d+)?/);
    if (!m) return null;
    var n = parseFloat(m[0]);
    if (/rem/.test(String(v))) n *= 16;
    return n;
  }

  function expected(style, theme) {
    var sp = A.uiPreview.spec(style, theme || "auto");
    var t = sp.tokens;
    var E = function (label, kind, v, required) {
      return { label: label, kind: kind, value: String(v), required: required !== false };
    };
    var out = {
      "--bg": E("背景", "color", t.bg),
      "--surface": E("卡片表面", "color", t.surface),
      "--surface-2": E("次级表面", "color", t.surface2),
      "--text": E("正文", "color", t.ink),
      "--text-muted": E("弱化文字", "color", t.muted),
      "--line": E("描边", "color", t.line),
      "--accent": E("强调色", "color", t.accent),
      "--accent-contrast": E("按钮文字", "color", t.accentInk),
      "--radius": E("圆角", "dim", t.radius),
      "--tracking": E("字距", "text", t.tracking),
      "--font-sans": E("字体", "text", t.font),
      "--space-md": E("中间距", "dim", sp.spacing.md, false),
      "--space-lg": E("大间距", "dim", sp.spacing.lg, false),
      "--radius-md": E("中圆角", "dim", sp.radii.md, false),
      "--text-body": E("正文字号", "dim", sp.typography.body.size, false)
    };
    return out;
  }

  function parseVars(css) {
    var found = {}, re = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+)[;]?/g, m;
    while ((m = re.exec(css)) !== null) {
      var k = m[1], v = m[2].trim().replace(/\/\*[\s\S]*?\*\//g, "").trim();
      if (!found[k]) found[k] = [];
      if (found[k].indexOf(v) < 0) found[k].push(v);
    }
    return found;
  }

  function compare(expectedMap, found) {
    var rows = [];
    Object.keys(expectedMap).forEach(function (k) {
      var e = expectedMap[k], vals = found[k];
      if (!vals || !vals.length) {
        rows.push({ key: k, label: e.label, expected: e.value, actual: "—", delta: "缺失", tone: e.required ? "bad" : "warn" });
        return;
      }
      var actual = vals[0];
      var tone = "ok", delta = "一致";
      if (e.kind === "color") {
        var a = normColor(actual), b = normColor(e.value);
        if (!a) { tone = "warn"; delta = "格式无法解析"; }
        else {
          var de = deltaE(a, b);
          delta = "ΔE " + de.toFixed(2);
          tone = de < 2 ? "ok" : de < 6 ? "warn" : "bad";
          actual = a;
        }
      } else if (e.kind === "dim") {
        var x = num(actual), y = num(e.value);
        if (x === null || y === null) { tone = "warn"; delta = "格式无法解析"; }
        else {
          var diff = Math.abs(x - y);
          delta = (diff === 0 ? "一致" : "差 " + diff.toFixed(1).replace(/\.0$/, "") + "px");
          tone = diff <= 1 ? "ok" : diff <= 2 ? "warn" : "bad";
        }
      } else {
        var clean = function (s) { return String(s).replace(/["']/g, "").replace(/\s+/g, "").toLowerCase(); };
        if (clean(actual) !== clean(e.value)) { tone = "bad"; delta = "不一致"; }
      }
      rows.push({ key: k, label: e.label, expected: e.value, actual: actual, delta: delta, tone: tone,
        drift: vals.length > 1 ? vals.length : 0 });
    });
    var order = { bad: 0, warn: 1, ok: 2 };
    rows.sort(function (a, b) { return order[a.tone] - order[b.tone]; });
    return rows;
  }

  function flags(css, found, rows, expectedMap) {
    var stripped = css
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/--[a-zA-Z0-9_-]+\s*:\s*[^;{}]+[;]?/g, "");
    var hardcoded = stripped.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
    var drifted = Object.keys(found).filter(function (k) { return found[k].length > 1 && expectedMap[k]; });
    var out = [];
    var add = function (tone, label, detail) { out.push({ tone: tone, label: label, detail: detail }); };
    add(hardcoded.length ? "bad" : "ok", "硬编码色值 " + hardcoded.length + " 处",
      hardcoded.length ? "未走 var(--*)：" + hardcoded.slice(0, 4).join("、") : "所有颜色都引用了令牌");
    var important = (css.match(/!important/g) || []).length;
    add(important ? "warn" : "ok", "!important " + important + " 处", important ? "通常是覆盖式补丁，会掩盖真实层级" : "无覆盖式补丁");
    var absolute = (css.match(/position\s*:\s*absolute/g) || []).length;
    add(absolute > 3 ? "warn" : "ok", "绝对定位 " + absolute + " 处", absolute > 3 ? "偏多，响应式最容易在此崩塌" : "在合理范围");
    add(drifted.length ? "bad" : "ok", "跨断点令牌漂移 " + drifted.length + " 项",
      drifted.length ? "同一变量被赋了不同值：" + drifted.join("、") : "各断点取值一致");
    var missing = rows.filter(function (r) { return r.delta === "缺失" && expectedMap[r.key].required; });
    add(missing.length ? "bad" : "ok", "缺失必需令牌 " + missing.length + " 项",
      missing.length ? missing.map(function (r) { return r.key; }).join("、") : "基线完整");
    var media = (css.match(/@media/g) || []).length;
    add(media ? "ok" : "warn", "响应式断点 " + media + " 处", media ? "已声明断点" : "未见任何 @media，需确认移动端路径");
    add(/prefers-reduced-motion/.test(css) ? "ok" : "warn", "减少动效偏好",
      /prefers-reduced-motion/.test(css) ? "已提供降级" : "未声明 prefers-reduced-motion");
    add(/:focus-visible|:focus\b/.test(css) ? "ok" : "warn", "键盘焦点样式",
      /:focus-visible|:focus\b/.test(css) ? "已声明" : "未见 :focus-visible，键盘用户可能失去定位");
    return out;
  }

  function driftCheck(style, theme, css) {
    var text = String(css || "");
    var emap = expected(style, theme);
    var found = parseVars(text);
    var rows = compare(emap, found);
    var fl = flags(text, found, rows, emap);
    var bad = rows.filter(function (r) { return r.tone === "bad"; }).length + fl.filter(function (f) { return f.tone === "bad"; }).length;
    var warn = rows.filter(function (r) { return r.tone === "warn"; }).length + fl.filter(function (f) { return f.tone === "warn"; }).length;
    var score = Math.max(0, 100 - bad * 9 - warn * 4);
    return {
      rows: rows, flags: fl, score: score, bad: bad, warn: warn,
      tone: bad ? "bad" : warn ? "warn" : "ok",
      verdict: bad ? "存在实质漂移，需回到令牌基线修正" : warn ? "基本对齐，仍有可优化项" : "与令牌基线一致"
    };
  }

  function driftReport(style, theme, r) {
    var it = intent(style);
    var L = ["# 回贴比对报告 · " + it.zh, "",
      "> 主题：" + theme + "　结果：" + r.verdict + "　一致性评分 " + r.score + "/100",
      "> 这是令牌级静态比对，不替代浏览器截图叠图。AI 没有渲染反馈回路，视觉层仍需实跑确认。", "",
      "## 令牌逐项比对", "",
      "| 变量 | 含义 | 期望 | 实际 | 偏差 | 判定 |", "|---|---|---|---|---|---|"];
    r.rows.forEach(function (x) {
      L.push("| `" + x.key + "` | " + x.label + " | `" + x.expected + "` | `" + x.actual + "` | " + x.delta + " | " +
        ({ ok: "通过", warn: "轻微", bad: "漂移" }[x.tone]) + " |" + (x.drift ? "（跨块 " + x.drift + " 个取值）" : ""));
    });
    L.push("", "## 结构性检查", "");
    r.flags.forEach(function (f) {
      L.push("- [" + ({ ok: "通过", warn: "注意", bad: "需修" }[f.tone]) + "] **" + f.label + "** — " + f.detail);
    });
    L.push("", "## 下一步", "",
      "- 把 bad 项改回 `tokens.css` 的取值，不要在原处打补丁。",
      "- 补齐 acceptance.md 中「状态与异常」「无障碍硬门槛」两节。",
      "- 在 320 / 390 / 834 / 1180px 四个视口实跑截图，确认断点之间连续适配。", "");
    return L.join("\n");
  }

  /* 演示用：从真实基线故意制造几处典型漂移，让使用者立刻看到检查器能抓到什么 */
  /* 正确基线 = 令牌文件 + 验收清单要求的最小结构声明。
     单独贴 tokens.css 会因缺少焦点 / 断点 / 减少动效声明被判「仍有可优化项」，
     这里补上示范，让「填入正确基线」确实展示检查器的全绿结果。 */
  function baselineCSS(style, theme) {
    return tokenBlock(style, theme) +
      "\n/* --- 结构层：验收清单要求的最小声明 --- */\n" +
      ":focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n" +
      "@media (max-width: 640px) {\n  .card { padding: 12px; }\n}\n" +
      "@media (prefers-reduced-motion: reduce) {\n" +
      "  *, *::before, *::after { animation-duration: 0.01ms; }\n}\n";
  }

  function sampleCSS(style, theme) {
    var t = A.uiPreview.tokens(style, theme);
    var lines = [
      "  --bg: " + A.a11y.mix(t.bg, "#6d28d9", 0.16) + "; /* AI 把背景往紫色偏了 */",
      "  --surface: " + t.surface + ";",
      "  --surface-2: " + t.surface2 + ";",
      "  --text: " + t.ink + ";",
      "  --text-muted: " + t.muted + ";",
      "  --line: " + t.line + ";",
      "  --accent: " + t.accent + ";",
      "  --accent-contrast: " + t.accentInk + ";",
      "  --radius: 18px; /* 圆角被「差不多」地改掉了 */",
      "  --tracking: " + t.tracking + ";",
      "  --font-sans: " + t.font + ";",
      "  --space-md: 12px;",
      "  --text-body: 11px;"
    ];
    return ":root {\n" + lines.join("\n") + "\n}\n\n" +
      ".card { background: #ffffff; color: #6b7280 !important; position: absolute; }\n\n" +
      "@media (max-width: 640px) {\n  :root { --bg: #f3f0ff; --radius: 14px; }\n}\n";
  }

  A.aiHandoff = {
    intent: intent,
    stateMatrix: stateMatrix,
    checklist: checklist,
    rules: rules,
    formats: FORMATS,
    pack: pack,
    packReadme: packReadme,
    driftCheck: driftCheck,
    driftReport: driftReport,
    baselineCSS: baselineCSS,
    sampleCSS: sampleCSS,
    evidence: EVIDENCE,
    universalBan: UNIVERSAL_BAN,
    intentLib: INTENT_LIB
  };
})(window);
