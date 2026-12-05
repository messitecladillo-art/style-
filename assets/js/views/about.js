/* 关于、统计与图片来源 */

(function (global) {
  var A = global.ART_ATLAS;
  var u = A.util;
  var T = global.ART_ATLAS_TAXONOMY;

  function proseHTML() {
    var stats = A.data.stats();
    var v = global.ART_ATLAS_VERSION || {};
    return '' +
      '<h2>这不是一部艺术史</h2>' +
      '<p>艺格是一份<strong>可继续生长的视觉风格资料底稿</strong>。它把“风格”当作可比较、可检索、可修订的对象，而不是封存在教科书里的定论。第一版从 150 条起步，目前收录 ' + stats.total + ' 条，覆盖从史前岩画到生成式界面的视觉语言，并刻意把绘画之外的设计、建筑、摄影、电影、纺织与数字美学放在同一张桌上。</p>' +
      '<p>每一条都尽量回答四个问题：它是什么；何时、何地出现；它看起来为什么是这样；它与哪些风格相连。写不出可靠来源的条目，宁可不收。</p>' +

      '<h2>怎么读一条目</h2>' +
      '<p><strong>一句话</strong>先给出“是什么 + 最识别性的视觉机制”，不堆形容词。<strong>说明</strong>补上历史条件、媒介条件与视觉选择的后果。<strong>视觉特征</strong>是可观察的规则，例如“金底取消纵深”“前景大胆裁切”，而不是“很有特色”。<strong>色板</strong>取自该风格的典型用色，用于快速比较，不代表全部作品。</p>' +
      '<p><strong>谱系关系</strong>分五类：源自、影响、回应、并行、分支。它们是编辑判断，不是唯一答案；同一对风格在不同艺术史写法里可能被描述成不同关系。点开关系可以继续走，这是比“背定义”更有用的读法。</p>' +

      '<h2>界面工作台怎么用</h2>' +
      '<p>“界面”一栏把每条风格当作一套设计系统的输入：从色板取最深、最浅与最高饱和三色，结合年代与视觉特征推出圆角、阴影、边框、字体与字距，再用<strong>同一套组件骨架</strong>渲染成落地页、仪表盘与表单。因为骨架不变，你看到的差异只来自风格本身，适合横向比较。</p>' +
      '<p>工作台分五个标签，依次回答前端选型的五个问题：<strong>预览</strong>看观感，可切换桌面 / 平板 / 手机三档画布与随风格 / 浅色 / 深色三套明暗；<strong>规格与导出</strong>给出 WCAG 2.1 对比度审计、强调色 50→900 色阶、排版与间距阶梯，并把同一份规格导出为 CSS 变量、SCSS map、Tailwind 配置或 W3C Design Tokens；<strong>组件画廊</strong>把按钮、输入框、标签、提示条与表格的默认、聚焦、禁用、错误状态摆在一起；<strong>并排对比</strong>最多放四条风格同屏，附令牌差异表，可只看不同项；<strong>AI 交接</strong>把这套语言编译成模型能引用的约束，并处理生成之后的验收。</p>' +
      '<p>但只看颜色与圆角认不出风格，所以预览还叠加了两层：<strong>视觉证据</strong>是这条风格自己的作品——135 条开放馆藏原作直接用本地图片，其余用程序生成的样张，主视觉与三张卡片缩略图取自同一件作品的不同局部；<strong>视觉语法</strong>由 <code>assets/js/motif.js</code> 从样张配方、视觉特征与类别年代推断出十九类语法族之一，决定背景纹理、角饰母题、标题版式与主视觉框形。于是浮世绘是竖排与青海波分隔、哥特是尖拱与金底颗粒、包豪斯是几何分格、赛博朋克是满版霓虹与扫描线。</p>' +
      '<p>推断结果写在预览页下方的<strong>视觉语法 / 设计语言</strong>说明条里，并列出依据的可观察规则与当前页面生效的组件语言；它是<strong>数据推断</strong>而非定论，个别条目可显式指定语法族修正。工具栏的「风格语法」开关能关掉这一层，回到只换令牌的同一骨架，方便逐项比对颜色与形制。</p>' +
      '<p>再往下一层才是真正决定「神似」的<strong>设计语言</strong>：<code>assets/js/uilang.js</code> 为十九个语法族各定义一套组件规则（按钮、卡片与导航、输入与标签、数据与图表）和四个页面各自的「仪式」。所以哥特的按钮是尖拱金线、KPI 排成三连拱、图表柱也是尖拱；浮世绘的导航竖排、状态是朱印、分隔线是青海波；瑞士派则刻意不加任何装饰。同一族在落地页、仪表盘、表单、组件画廊的落点各不相同，不是把一张皮套到四个页面上。</p>' +
      '<p>每条风格还配一套<strong>动效配方</strong>：入场方式、时长、缓动、错峰间隔、循环氛围与悬停反馈共十九套，由 24 个 CSS 动效原语组合——卷轴徐展、金箔流光、模块硬切、故障闪现、逐字排版、标准落位等。条目 id 派生一个稳定种子，轻微改变装饰角度、数量与动画相位，同族条目也不会完全重合。工具栏可单独开关「动效」或点「重放 ↻」再看一次；系统开启「减少动态效果」时全部动效自动停用，纯令牌模式下两个开关都会禁用。</p>' +
      '<p>可访问性审计只检查<strong>真实会用到</strong>的前景与背景组合：正文与辅助文字按 4.5:1，控件边界按 3:1，7:1 记为 AAA。未达标时给的是<strong>最小幅度的加深或提亮建议</strong>，不改动原始令牌——它提醒你在量产前复核配色，而不是替你做决定。色阶在 OKLab 空间保持色相、拉伸亮度，再用 WCAG 相对亮度复核单调性，可直接作为状态色、层级底色与图表序列。</p>' +
      '<p>设计类里另收了一组<strong>平台设计生态</strong>：苹果人机界面、微软 Fluent、IBM Carbon、Adobe Spectrum、GitHub Primer、Shopify Polaris、蚂蚁 Ant Design、腾讯 TDesign、字节 Arco、三星 One UI。这些条目带真实令牌（色值、圆角、字体、投影），所以在界面工作台里看到的就是各家的实际观感，而不是从色板推测出来的近似值。</p>' +
      '<p>第五个标签<strong>AI 交接</strong>来自一次针对「AI 时代前端设计痛点」的调研：行业数据里，输出不稳定、审美收敛、只给 happy path、缺少渲染反馈闭环，比「不会用」更常见。于是这里先给每条风格算一个 <strong>AI 生成友好度</strong>——栅格化程度、装饰复杂度、色板、排版、动效五个可观察维度的加权分，附经验返工区间与「该不该交给 AI」的判断线；再把风格写成 <strong>Design intent</strong>（feels like / never feels like / 一个只有它会做的细节）、一份反同质化禁令和十类状态矩阵（成功、失败、空、加载、禁用、重试、取消等），勾选项只存本机浏览器。规则包可导出为 <code>CLAUDE.md</code>、<code>.cursor/rules</code>、Figma MCP 规则、tokens.css、验收清单等 7 个文件，直接放进项目给模型引用。最后把 AI 生成的 CSS 贴回<strong>漂移比对器</strong>：按 OKLab ΔE 查色差、±1px 查尺寸，并抓硬编码色值、<code>!important</code>、跨断点令牌漂移与缺失的焦点 / 减少动效声明。分数与返工区间是启发式判断线，不是模型能力评测；比对是令牌级静态检查，不替代浏览器截图叠图。</p>' +
      '<p>这些输出给的是<strong>选型起点</strong>：颜色与形制可直接沿用，具体排版、字重与信息密度仍需按项目内容调整。审计达标也不等于界面好用——它只覆盖对比度这一项，不代替真实场景下的可用性检验。</p>' +

      '<h2>分类、时期、地区与媒介</h2>' +
      '<p>十一个类别是<strong>编辑分类</strong>，不是严格年代学。“画派与团体”单独成类，因为它的组织方式是师承、地域与宣言，而不是视觉语法；同一个风格可能既有画派又有风格条目，两者互为补充。包豪斯同时是建筑、家具、平面与绘画，只能放在“现代主义”里，再用媒介标签展开；新艺术运动放在“设计与视觉传达”，但它的建筑与器物同样重要。时期、地区、媒介、题材是四组正交筛选，可以叠加使用。</p>' +
      '<p>时期筛选按<strong>活跃区间重叠</strong>计算，而不是只看起始年。浮世绘（1603–1868）因此会同时出现在“巴洛克与启蒙”和“19 世纪”里，这是有意的：它确实跨越了这两个区间。年代存疑者用“约”“世纪”“年代”标注，不把约数写成确数。</p>' +

      '<h2>地区覆盖与已知缺口</h2>' +
      '<p>画派与团体已单独成类，此前补入缺口中的莫切、特奥蒂瓦坎、萨珊、科普特、乐烧、景泰蓝、民艺、街头摄影与 Provoke。欧洲条目仍然偏多，这是艺术史书写与可授权图像共同造成的结果，不应被当作价值判断。下一批会优先补：毛利 kowhaiwhai、东南亚古典（吴哥、婆罗浮屠）、西非宫廷艺术、漆艺、拉美现代主义与更多女性艺术家主导的团体。</p>' +
      '<p>如果你要把它用作研究或教学底稿，建议把“覆盖缺口”当作待办清单，而不是把当前版本当成完整名单。</p>' +

      '<h2>图片与程序样张</h2>' +
      '<p>历史作品图优先取用<strong>开放馆藏</strong>的公共版权或 CC0 文件：克利夫兰艺术博物馆、大都会艺术博物馆、Openverse 聚合的 CC0 资源，必要时回退到 Wikimedia Commons。图片下载到本地，作者、许可与源链接随条目一起保存，运行时不再依赖外链。没有合适可授权图像时（常见于 20 世纪后期、当代与数字风格），使用<strong>参数化生成的样张</strong>：它展示该风格的视觉语法，但不是历史原作，卡片和详情都会明确标注。</p>' +
      '<p>对仍在传承的族群艺术，不使用程序仿作；这类条目优先用授权馆藏照片。若你发现某张图片的授权或描述有误，请以原始馆藏页为准，并在维护流程中替换。</p>' +

      '<h2>数据与维护</h2>' +
      '<p>全站是纯静态文件，可直接双击打开，不需要服务器或构建步骤。数据按类别分为 11 个分片，字段、枚举与关系由 <code>tools/validate.mjs</code> 校验；界面工作台的 <code>ui</code> 令牌覆盖也一并校验；图片授权由 <code>tools/fetch-images.mjs</code> 从多个开放馆藏自动写入，避免手抄出错。新增一条风格的完整步骤见项目根目录的 <code>README.md</code> 与 <code>docs/MAINTENANCE.md</code>。</p>' +
      '<p>当前版本 <strong>' + u.esc(v.version || "0.1.0") + '</strong>，更新于 ' + u.esc(v.updated || "2026-11") + '。收藏与笔记只存在本机浏览器，不上传任何数据。</p>';
  }

  function sideHTML() {
    var stats = A.data.stats();
    var v = global.ART_ATLAS_VERSION || {};
    var coverage = Math.round(A.data.all.filter(function (s) { return s.sources.length; }).length / Math.max(1, stats.total) * 100);
    return '<h3>版本与规模</h3>' +
      '<dl>' +
        '<dt>版本</dt><dd>' + u.esc(v.version || "0.1.0") + '</dd>' +
        '<dt>更新</dt><dd>' + u.esc(v.updated || "2026-11") + '</dd>' +
        '<dt>条目</dt><dd>' + stats.total + '</dd>' +
        '<dt>类别</dt><dd>' + stats.categories + '</dd>' +
        '<dt>文化区</dt><dd>' + stats.regions + '</dd>' +
        '<dt>媒介</dt><dd>' + stats.media + '</dd>' +
        '<dt>馆藏图</dt><dd>' + stats.images + '</dd>' +
        '<dt>程序样张</dt><dd>' + stats.generated + '</dd>' +
        '<dt>来源覆盖</dt><dd>' + coverage + '%</dd>' +
      '</dl>' +
      '<a class="btn" href="#/review">打开校订表</a>' +
      '<a class="btn" href="#/saved">查看收藏与笔记</a>' +
      '<h3 style="margin-top:26px">类别配额</h3>' +
      '<dl>' +
        T.categories.map(function (c) {
          var n = A.data.all.filter(function (s) { return s.category === c.id; }).length;
          return '<dt>' + c.index + " " + c.label + '</dt><dd>' + n + '</dd>';
        }).join("") +
      '</dl>';
  }

  function creditsHTML() {
    var imgs = A.data.all.filter(function (s) { return s.preview && s.preview.kind === "image"; });
    if (!imgs.length) return '<p class="muted" style="font-size:12px">暂无馆藏图。</p>';
    return imgs.map(function (s) {
      var p = s.preview;
      var link = p.sourceUrl
        ? '<a class="credit-src" href="' + u.esc(p.sourceUrl) + '" target="_blank" rel="noopener">原始馆藏 ↗</a>'
        : "";
      return '<div class="credit-item">' +
        '<img src="' + u.esc(p.src) + '" alt="" loading="lazy" decoding="async" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="t"><b>' + u.esc(s.name.zh) + ' · ' + u.esc(p.alt || "") + '</b><span>' + u.esc(p.credit || "作者待补") + '</span>' + link + '</div>' +
        '<span class="lic">' + u.esc(p.license || "") + '</span>' +
      '</div>';
    }).join("");
  }

  function render() {
    var prose = u.qs("#about-prose");
    var side = u.qs("#about-side");
    var credits = u.qs("#credit-list");
    if (prose) prose.innerHTML = proseHTML();
    if (side) side.innerHTML = sideHTML();
    if (credits) credits.innerHTML = creditsHTML();
  }

  function init() {}

  A.views = A.views || {};
  A.views.about = { init: init, render: render };
})(window);
