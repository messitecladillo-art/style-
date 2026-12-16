# 维护手册

面向“下一个接手的人”。目标：不改代码也能安全地补条目、换图片、加分类。

## 1. 内容标准

一条风格能被收录，需要同时满足：

1. **有可辨识的视觉语法**：能列出 3 条以上“看得见”的规则，而不是“很有特色”“影响深远”。
2. **有可核查的来源**：至少 1 条机构、辞书或学术来源；来源写机构 + 词条名，不写“百度百科”这类二手转述。
3. **与已有条目不重复**：先在图谱里搜中英文与别名。若只是同一风格的地方变体（如“维也纳分离派”之于“新艺术运动”），优先作为别名或关系处理，不单独立条。
4. **能说清边界**：它和相邻风格差在哪。写不出差异的，说明还没想清楚，先不写。

写作口径：

- `summary` 一句话，句式是“以……（手段）做……（结果）”，不堆形容词。
- `description` 85–220 字，先给历史与媒介条件，再给视觉选择的后果；不写艺术家生平。
- `traits` 是可观察的规则，例如“金底取消纵深”“前景大胆裁切”“轮廓线粗于内部结构线”。
- 避免绝对化：用“多”“常”“倾向于”，不用“全部”“唯一”“最能代表”。

## 2. 字段细则

### id

小写 ASCII、连字符分隔、全站唯一，且**必须等于图片文件名**。改名等于换条目：要同步改 `relations` 里所有 `target`、`tools/image-manifest.mjs` 的 id、以及图片文件名。

### period

- 公元前写负数（`-40000`），不要写 `"40000 BC"`。
- 延续至今写 `null`，不要写 `2026`，否则筛选“当代”会随年份漂移。
- `precision` 决定展示措辞：`year`（1905）、`decade`（1900 年代）、`century`（19 世纪）、`circa`（约）。
- 有明确起止的用起止；只有活跃期的，用活跃期并加 `circa`。

### regions / media / themes

多值，按重要性排序，第一个会出现在卡片上。枚举只能取自 `data/taxonomy.js`；确需新枚举时：

1. 在 `taxonomy.js` 对应数组追加 `{ id, label }`（id 用小写英文）。
2. 若新增的是类别，还要在 `manifest.js` 加分片、在 `index.html` 加 `<script>`、新建 `data/styles/1x-*.js`。
3. 跑 `validate`，确认没有条目引用未定义枚举。

### 画派条目（school）

画派与团体单独成类，字段与风格一致，但写作重心不同：

- `period` 用群体的活跃期（如桥社 1905—1913），不是风格延续期。
- `description` 要交代**成员、地点与主张**，以及它与相邻风格的差别；不要写成风格定义。
- `artists` 列创始人或核心成员；`works` 选能代表群体主张的作品或事件（展览、刊物、建筑）。
- `relations` 常跨类别：画派 → 风格多用 `origin`/`parallel`，风格 → 画派多用 `influence`。
- 同一个名字可能既是画派又是风格（如“新客观主义”）。此时保留风格条目，画派条目写组织与成员，避免重复描述视觉特征。

### relations

五种：`origin`（源自）、`influence`（影响）、`reaction`（回应/反叛）、`parallel`（并行）、`branch`（分支）。

- 方向从“本条”指向“对象”：`{ target: "cubism", type: "influence" }` 读作“本条影响了立体主义”。
- **时间约束**：`origin` 的目标必须更早，`influence` 的目标必须更晚，`reaction` 指向被回应的对象（通常更早）。与年代矛盾的写法由 `validate` 报出，可用 `node tools/fix-relation-direction.mjs` 批量校正。
- **成对维护**：A 写了 `influence → B`，B 应有 `origin → A`。`node tools/fix-backlinks.mjs` 列出缺口，`--write` 自动补逆关系（幂等，可反复运行）。
- 一条目 2–8 条关系为宜，枢纽型风格（如立体主义、浮世绘）到 12 条也正常。全连等于没连。

### preview

两种：

```js
// 馆藏图：src/alt/credit/license/sourceUrl 由抓图脚本写入，不要手改
preview: { kind: "image", src: "assets/img/styles/<id>.jpg", alt: "…", credit: "…", license: "CC0 1.0", sourceUrl: "…" }

// 程序样张：适合现代后期、当代、数字与网页风格
preview: { kind: "svg", recipe: "bauhaus", seed: 1919, caption: "程序生成样张 · 非历史原作" }
preview: { kind: "web", recipe: "swiss", seed: 1957, caption: "程序生成样张 · 非历史原作" }
```

`recipe` 可选值见 `tools/recipe-names.mjs`。新增配方要在 `assets/js/specimen.js` 注册同名渲染函数，并同步 `recipe-names.mjs`。

### grammar（可选）

界面工作台的「视觉语法族」由 `assets/js/motif.js` 从 `preview.recipe`、`traits`、类别与年代推断，绝大多数条目不用写。推断明显不对时加一行显式覆盖：

```js
grammar: "sacred"
```

可用键共 19 个：`sacred` `classical` `eastasian` `organic` `deco` `construct` `swiss` `brutal` `pop` `psychedelic` `neon` `pixel` `textile` `collage` `cinema` `type` `glass` `platform` `primal`。`validate.mjs` 会拒绝不在白名单里的值。新增族要同步改 `motif.js` 的 `FAMILIES` / `CATEGORY_ALLOWED` / `RECIPE_MAP` 与 `validate.mjs` 的 `GRAMMAR_KEYS`。

## 3. 图片流程

### 自动抓取

```bash
node tools/fetch-images.mjs                  # 补齐缺失
node tools/fetch-images.mjs --id=batik       # 单条
node tools/fetch-images.mjs --id=batik --force
node tools/fetch-images.mjs --source=met     # 只用某个源
```

抓取顺序：Cleveland（CC0，质量高）→ Met（Open Access）→ Openverse（CC0/PD 聚合）→ Wikimedia Commons（兜底，易限流）。只接受 CC0 / Public Domain / CC BY 系列；小于 600px、非 JPEG/PNG/WebP、超过 1.4MB 的会被拒绝。

结果写入三处：`assets/img/styles/<id>.jpg`、`data/images.js`、`assets/img/credits.json`。后两者由脚本生成，**不要手改**，否则下次抓取会被覆盖。

### 选图不准时

先用排查工具看候选，再决定怎么改：

```bash
node tools/probe-commons.mjs "Cycladic figurine marble"   # 列出 Commons 候选与许可
node tools/probe-openverse.mjs "roadside motel sign"      # 列出 Openverse 候选
```

自动检索按关键词相关度取第一张，历史类条目命中率较高，建筑与当代偏低。四种修法，优先级从高到低：

1. **指定精确文件**（Commons）：在 `tools/image-manifest.mjs` 对应条目加 `file: "File name without prefix.jpg"`。适合已知有权威扫描件的作品。
2. **换检索词**：给条目加 `cle` / `met` / `ov` 字段覆盖默认 query，例如 `{ id: "batik", query: "Batik textile", cle: "Javanese batik" }`。
3. **限定来源顺序**：加 `sources: ["ov","commons"]`。默认顺序是 cle→met→ov→commons，前面的源即使命中错图也会挡住后面的源，这一步常被忽略。
4. **改用程序样张**：把 `preview` 改成 `kind: "svg"`。适用于找不到可靠授权图、且风格本身是几何/数字语言的条目。

### 审图

```bash
node tools/contact-sheet.mjs      # 生成 .preview/contact-sheet.html
```

用浏览器打开，逐格核对三件事：**画的是不是这个东西**、**有没有文字/地图/图表混入**、**署名与许可是否合理**。发现问题的条目回到上一步替换。

### 授权底线

- 只收 CC0、Public Domain、CC BY 系列（含 CC BY-SA）。**不收** CC BY-NC、CC BY-ND、Fair Use、以及来源不明的图。
- 仍在传承的族群艺术（原住民、少数民族纹样）不用程序仿作，只用授权照片。
- 署名格式：`作者, 年代, 机构 (许可)`。作者未知写“佚名”，不要留空。
- 每张图必须有 `sourceUrl` 指回馆藏页，站内“关于 → 图片来源”会展示。

## 4. 站点主题与动效

这一层决定「界面长什么样」，与数据无关：`assets/css/tokens.css` 是唯一的色彩与字号来源，两套主题都只在 `:root` 与 `html[data-theme="dark"]` 里定义。

### 主题

- `theme.js` 只做三件事：同步初始化（`<head>` 里的内联脚本负责首屏不闪）、切换按钮、`localStorage` 持久化。切换后调用 `A.invalidateTheme()` 清 canvas 颜色缓存，再 `A.app.renderCurrent()` 重绘。
- 语义变量分三组：纸墨（`--paper` / `--ink` / `--line`）、浮层与底纹（`--chip` / `--wash` / `--field` / `--glass` / `--tray-*` / `--scrim`）、状态色（`--st-good|ok|warn|bad` 的 fg / bg / line）。**新增颜色先加令牌，不要在组件里写 hex**。
- 类别色 `--c-*`（11 个，含 `--c-school`）与关系色 `--r-*`（5 个）在两套主题下各有一组取值。JS 侧通过 `A.catVar()` / `A.relVar()` 写 `var()`，canvas 通过 `A.catHex()` / `A.relHex()` 读计算值。新增类别或关系类型时，三处都要补：`data/taxonomy.js`、`tokens.css` 的两套主题、canvas 里的缓存构建。
- 对比度底线：两套主题的 `--ink-3` 都按 AA 4.5:1 校过（浅色 `#6f6a61`、深色 `#8b867c`）。改次要文字色后用 `.preview/audit-dark.cjs` 复核。
- `#/ui` 工作台有自己的明暗（`A.state.ui.theme`），与站点主题独立，不要混用。

### 动效

- `reveal.js`：给需要入场的元素加 `data-reveal`，样式在 `components.css` 末尾（位移 `--reveal-y` + 模糊 `--reveal-blur` + 透明度，过渡 700ms）。同一批进入视口的元素按序号错峰写入 `--dl`（上限 10 个 × 55ms），滚到底有兜底。`prefers-reduced-motion` 时直接全部显示。
- `spectrum.js`：首屏色带。色块宽度 `BAR`、流速 `SPEED`、起伏公式都在文件顶部与 `paint()` 里；不透明度按主题取 0.86（深）/ 0.5（浅）。改完要确认文字区仍在色带之上 —— `.hero` 的 `padding-bottom` 就是给色带留的高度。
- 缓动统一用 `--ease: cubic-bezier(.22, 1, .36, 1)`；慢速编排用 `--dur-slow`。不要为单个组件另写曲线。

### 条目级设计变体

`uilang.js` 的 `variant(style)` 按条目 id 派生十个维度，输出到根节点的 `data-v-*`，样式在 `views.css` 末尾。

- 维度定义在 `VARIANTS`，每个维度用「条目 id + 维度名」**独立哈希**，避免维度之间相关。**新增或修改维度后必须跑 `.preview/verify-unique.cjs`**，确认 217 条指纹仍互不相同。
- 骨架（`skel`）与密度（`density`）只在 `data-w="desktop"` 生效 —— 平板 / 手机本就单列，保留会破坏响应式；其余八个维度全画布生效。
- 图表（`bars`）的数据由独立哈希决定，**不要改回用 `params.seed`**：seed 值域只有 1000，217 条会撞。
- 哈希函数 `hashStr` 用 `Math.imul` + murmur3 终结器。换成普通乘法会让取模严重偏斜。
- `describe()` 会把 `variant` 一起返回，AI 交接的规则包据此写出「条目级变体」一节；改维度名要同步 `aihandoff.js` 的 `VARIANT_LABEL` / `VARIANT_DESC`。
- 主视觉框形只作用于 `.uip-hero-art .uip-art-block`，不要写成 `.uip-art-block` —— 卡片缩略图与侧栏小图会被一起改掉；`round` 用固定宽高而非 `aspect-ratio`，因为主视觉内容是绝对定位的，`height:auto` 会塌陷。

### 风格签名（`uidna.js` → `data-dna-*`）

`data-v-*` 是哈希派生的十个变体；`data-dna-*` 是从条目自身 `traits` / `description` / `keywords` / 年代提炼的五个语义签名（`head` / `mark` / `stroke` / `fill` / `temper`），由 `assets/js/uidna.js` 的 `extract(style)` 产出，`uipreview.js` 把它写进预览根节点，样式在 `views.css` 末尾的 `data-dna-*` 层。

- **关键词按维度专属**：`pick()` 按「命中次数 + 词长」加权（「同心圆」比「几何」更具体），但词表本身不能跨维度抢词 —— 「几何」只留在 `mark` 与 `head`，不再进 `stroke` 的 `crisp`；「金属」不算金箔、「灯」不算火、「机器」不算等宽；裸字（「梅」「竹」「满」「粗」）一律收成词组（`印(?!象)`、`墨(?!西)` 已是先例）。
- **语境过滤**：`countMatches()` 会跳过前 6 字或后 9 字含否定 / 参照词（`NEG_BEFORE` / `NEG_AFTER`）的命中 —— 「装饰被取消」「压低装饰」「在极简主义之后」「对瑞士网格…的反动」都不计入。别名不参与签名文本（`textOf` 不含 `aliases`），否则「佛兰德斯原始派」的「原始」会把早期尼德兰读成 `raw`。
- **类别先验兜底**：关键词为零时用 `CAT_POOL[category][dim]` 的保守池取哈希索引，不再按年代乱撞；`temper` 的 `ornate` / `raw` 必须有关键词支撑。改池子后 `npm test` 会校验每个值都在该维度的合法取值里。
- **签名消解（`reseat`）**：`buildIndex()` 按 `data.all` 顺序为 217 条分配签名，同键时只在「文字里实际命中的次级候选（代价 1）→ 类别池（代价 2）」里枚举最小代价组合，**绝不**为了凑唯一性换成无依据的值；实在可换的候选都用尽就允许共用（当前 2 组）。`d.source[k] === "tiebreak"` 表示被消解改动过、`evidence` 为空；`d.source[k] === "keyword"` 必须带 `evidence`；`D.raw(style)` 是未消解的只读抽取结果，供诊断用（`.preview/diag-dna-dups.mjs`、`diag-tiebreak.mjs`、`diag-all.mjs`）。
- **缓存与顺序**：`extract()` 第一次调用时用 `A.data.all` 一次性建索引（217 条），之后按 id 取缓存，结果与调用顺序无关；单独传入某个 style（无 `A.data.all`）会退回单条 `compute()`。
- `head` 只作用标题族（`h1` / 卡片 `h3` / 面板 `h4` / 表单 `h2` / 画廊 `h4`），正文不换；`mark` 出现在 kicker、卡片标题、品牌名、图注；`stroke` 控制 kicker 下划线与 `h1::after` 尾线；`fill` 是根节点背景的极淡纹理；`temper` 只动 kicker 字距。
- 新增或调整维度后跑 `npm test`：校验 217 条五维齐全、取值合法、关键词来源带依据、tiebreak 不携带依据、签名卡与取值一致、每维覆盖率 ≥45%、单一取值 ≤60%、类别池合法、重复 ≤2 组。改签名后在 `#/ui?s=<id>` 抽查同族 4 条（如 classical）确认相互有差异。

## 5. 界面工作台的维护

工作台不是手工设计的截图，而是**由数据推导**出来的：改色板或年代，五个标签会一起变化。AI 交接层的评分与规则包同样从同一份数据重算，不存冗余配置。

### 令牌与骨架

- 令牌推导在 `assets/js/uipreview.js` 的 `tokens()`：色板取最深 / 最浅 / 最高饱和三色，按年代段（<1500 / <1900 / <1945 / <1980 / <2000 / 之后）决定圆角，另有一套 `mood`（<1400 / <1900 / <2000 / 之后）决定字体与字距，并用视觉特征关键词（圆、弧、网格、霓虹…）做覆盖。想调某条风格的观感，优先改数据（色板、`traits`），而不是加特例。
- 三种布局在同一个文件的 `landing()` / `dashboard()` / `form()`，注册在 `LAYOUTS`，共用 `.uip-*` 组件样式（`assets/css/views.css` 末尾）。新增布局：写一个返回 HTML 的函数，注册进 `LAYOUTS`，再在 `views/ui.js` 与 `index.html` 的工具栏加一个按钮。
- 画布宽度由 `render(style, { width })` 传入，样张通过 `data-w` 取 phone / tablet / desktop 自行收窄，不依赖外层媒体查询；`views/ui.js` 的 `fitScaled()` 负责按舞台宽度等比缩放。
- 视图交互全在 `assets/js/views/ui.js`：`renderCurrent()` 按 `tab` 分发到 `renderStage()` / `renderSpec()` / `renderGallery()` / `renderCompare()` / `renderHandoff()`。事件统一委托在 `#view-ui` 上，因为面板是 `innerHTML` 整块重绘的。状态存 `A.state.ui`，改动经 `A.router.write(true)` 同步到 hash 的 `s` / `layout` / `theme` / `device` / `tab` / `motif` / `motion` 参数，所以链接可分享、刷新可还原；唯独验收清单的勾选状态按条目 id 存 `localStorage`，不写进路由。

### 视觉语法引擎

`assets/js/motif.js` 负责回答「这条风格看起来为什么是这样」，输出纹理、母题 SVG、版式、框形、分隔线与推断依据：

- 推断优先级：`grammar` 显式覆盖 → `preview.recipe`（仅当结果在该类别允许范围内）→ `ID_MAP` 校正表 → `traits` / `summary` 关键词打分 → `CATEGORY_DEFAULT` 兜底。`CATEGORY_ALLOWED` 是防误判的关键：类别是 `school` 而不是 `schools`，写错会让画派那批条目绕过约束。
- 19 个族定义在 `FAMILIES`，每族有 `label` / `note` / `texture` / `layout` / `frame` / `rule` / `corner` / `divider`。母题是内联 SVG，用 `var(--u-*)` 取令牌颜色，不依赖外链。
- 新增族：在 `FAMILIES` 加定义，把新 key 补进适用的 `CATEGORY_ALLOWED` 类别、`RECIPE_MAP`（若有对应配方）和 `validate.mjs` 的 `GRAMMAR_KEYS`；纹理、版式、框形、分隔线在 `assets/css/views.css` 末尾按 `data-texture` / `data-layout` / `data-frame` / `data-rule` 加规则。
- 主视觉由 `uipreview.js` 的 `mediaHTML()` 调 `A.specimen.render(style, { eager: true })` 取得：馆藏图 → `<img>`，程序样张 → SVG，平台生态 → 迷你网站。要换主视觉策略只改这一处；三张卡片缩略图用 `data-crop` 对同一份媒体做不同裁切。
- `motif=0` 时 `render()` / `gallery()` 走 `plain` 分支：不加语法属性、不插母题、不播动效、主视觉退回三个纯色几何块，便于对照纯令牌效果。`views/ui.js` 的「设计语言」说明条同步切换为纯令牌文案；开启时则列出该族的纹理 / 版式 / 框形 / 主视觉来源，以及当前页面的组件规则、页面仪式、动效配方与条目种子。

### 五个标签各改哪里

| 标签 | 数据与逻辑 | 样式 |
| --- | --- | --- |
| 预览 | `uipreview.render()`、`cssVars()`、`jsonTokens()` | `.uistage` / `.uitokens` / `.uicss` |
| 规格与导出 | `uipreview.spec()` → `a11y.audit()`、`colorScale()`、`typography()` / `spacing()` / `radii()` / `shadows()`；`themeFormats()` 由同一份规格生成 CSS / SCSS / Tailwind / W3C 四份文本 | `.spec-*` |
| 组件画廊 | `uipreview.gallery()` → `galleryBody()` 的按钮、输入框、标签、提示条、表格五组，含默认 / 悬停 / 聚焦 / 禁用 / 错误状态与模态框 | `.uip-g-*` |
| 并排对比 | `views/ui.js` 的 `DIFF_ROWS` 定义 12 项令牌差异，另插入 1 行「视觉语法」共 13 行；列头标出族名，每列带自己的 `data-skin` / `data-motion`；列数据来自 `A.state.compare`（最多 4 条），「只看差异」只过滤表格、不隐藏画布列 | `.uicmp-*` / `.uicompare-*` |
| AI 交接 | `airisk.forStyle()` + `aihandoff.intent()` / `stateMatrix()` / `checklist()` / `pack()` / `driftCheck()`；`views/ui.js` 的 `renderHandoff()` 负责拼装、`updateHandoffCode()` 切格式、`runDrift()` 跑比对 | `.aih-*` |

下载走 `Blob` + `URL.createObjectURL`，纯前端、不依赖 `fetch`，因此 `file://` 下也能用；四个主题文件 / 七个交接文件都按 180ms 间隔依次触发，避免浏览器拦住连续下载。交接文件里带路径语义的名字（如 `.cursor/rules/art-atlas.mdc`）下载时会把 `/` 换成 `__`，避免浏览器当成目录。交接标签没有样张，`.uitoolbar-group--fx`（风格语法 / 动效 / 重放）在 `data-tab="handoff"` 时由 CSS 隐藏；明暗组保留，因为 `theme` 会同时改变 `tokens.css` 与漂移比对的期望值。

### 可访问性审计

`assets/js/a11y.js` 是零依赖纯函数模块，输入 `tokens()` 的结果：

- `PAIRS` 列出 9 组「真实会用到」的前景 / 背景组合；正文与辅助文字目标 4.5:1、控件边界 3:1。`grade()` 给出 AAA（≥7）/ AA / 仅大字 / 不达标。
- `fix(fg, bg, target)` 沿前景色向黑 / 白二分搜索**最小改动**达标色，返回色值与方向；无解时返回 `null`，表格显示「无可达解，请换背景组合」。它只给建议，不改原始令牌。
- `colorScale()` 生成 50→900 色阶时会调用 `A.a11y.luminance` 复核亮度单调，因此 `a11y.js` 必须在 `index.html` 里排在 `uipreview.js` 之前。
- 加审计组合：改 `PAIRS`；目标阈值写在每组的 `target`。审计结果同时用于规格页的达标计数与导出文件的注释，不要另算一套。

### 真实令牌覆盖与校验

平台生态条目的 `ui` 对象在 `tokens()` 里覆盖结果：形状类键（`radius` / `font` / `tracking` / `shadow` / `border` / `upper` / `glow` / `pattern`）在明暗两模式都生效，颜色类键只在浅色模式生效，避免「深色背景配浅色令牌」。`tools/validate.mjs` 对 `ui` 做白名单 + 格式校验：

- 允许的键：`bg` `surface` `surface2` `ink` `muted` `line` `accent` `accentInk` `radius` `font` `tracking` `shadow` `border` `upper` `glow` `pattern`。
- 8 个颜色键必须是 `#rrggbb` 六位 hex，不写 `rgba`（透明度交给 CSS 派生）；`radius` / `tracking` 必须带 `px|em|rem|%` 单位；`upper` / `glow` 必须是布尔。
- 所有字符串不得含 `; { } < >` —— 这些值会直接拼进行内样式，属于注入面。
- 加新键要同时改 `validate.mjs` 的 `UI_KEYS`、`uipreview.js` 的 `shapeKeys` / 颜色覆盖列表，并在 `rootStyle()` 里接上对应的 CSS 变量。

### 设计语言引擎

`assets/js/uilang.js` 决定组件形态、页面仪式与动效，是「同一骨架」之上真正拉开风格差异的一层：

- `SKINS` 有 19 个 key，必须与 `motif.js` 的 `FAMILIES` 一一对应（`resolve()` 取 `motif.resolve(style).key`，找不到会静默退回 `platform`）。每族含 `motion`（动效 key）、`decor`（仪式装饰）、`chart`（图表形状）、`rules[4]`（按钮 / 卡片与导航 / 输入与标签 / 数据与图表）、`views{landing,dashboard,form,gallery}`（四页面仪式文案）。
- `MOTIONS` 有 19 套，每套定义 `enter` / `dur` / `ease` / `stagger` / `amb` / `ambDur` / `hover`。`motionVars()` 把它们写成根节点 CSS 变量；实际 `@keyframes uip-*` 共 24 个，在 `views.css` 的动效原语段，新增入场或氛围动画时 key 名要与这里一致。
- `seedOf(style.id)` 是纯字符串哈希 → `params { seed, rot, n, shift, phase }`，只影响装饰角度、数量、位移与动画相位，刷新可复现。改哈希会波及全部条目，属于全局视觉变更，不要为一条数据单独调。
- 根节点属性由 `uipreview.js` 的 `rootAttrs()` 输出：`data-skin` / `data-view` / `data-motion` / `data-seed` / `data-motion-on`。CSS 选择器按 `[data-skin="…"]` 与 `[data-view="…"]` 组合写；新增族要同时补 `views.css` 的组件皮肤、仪式装饰、图表形状三段，以及并排对比表格里的差异行（若加行）。
- `decor()` 生成 `.uip-ritual` 装饰层，`chart()` 生成 `.uip-bars[data-chart=…]`，`describe()` 供 `views/ui.js` 说明面板新增的「设计语言」段取当前页面的组件规则、页面仪式、动效配方与种子来源（原有「视觉语法」段保留）；不要在视图里另写一套文案。
- 开关与降级：`motif=false` 时 `resolve(style, true)` 走 `plain` 分支且 `data-motion-on=0`；`motion=false` 只停动画、保留皮肤。`views/ui.js` 的 `renderToolbar()` 在纯令牌模式禁用动效开关与重放按钮，`prefers-reduced-motion` 由 CSS 统一关掉动画。改开关状态要同步 `router.js` 的 `motion` 参数读写。
- 并排对比与详情抽屉走同一条路径：`renderCompare()` 把 `motion` 传给 `render()`；详情缩略预览固定传 `motion:false`，避免在抽屉里播放循环氛围动画。发布前可用 `A.uiLang.resolve(s)` 遍历 217 条，确认没有条目落到 `platform` 兜底。

### AI 交接层

`assets/js/airisk.js` 与 `assets/js/aihandoff.js` 都是零依赖纯函数模块，输入只有 `style` 与 `theme`，不写 DOM、不存配置，因此 `file://` 下和 Node 里都能单独调用：

- **评分** `airisk.forStyle(style)`：读 `A.motif.resolve(style)`（栅格化 / 装饰复杂度）、`A.uiLang.resolve(style, false)`（动效）、`A.uiPreview.tokens(style, "auto")`（色板 / 排版），五维权重写在 `WEIGHT`（grid .28 / ornament .26 / palette .18 / type .14 / motion .14），`BANDS` 决定等级、色系 `tone`、返工区间、判断线与建议。返回值含 `dims` / `weakest` / `reasons` / `advice` / `disclaimer`，界面直接遍历渲染；`summaryLine()` 给详情徽章用。分数带缓存（按 `style.id`），同一条目重复渲染不会重算；`distribution()` 遍历全站算四档分布，结果也带缓存，供评分卡的参照条使用。
- **意图与禁令** `aihandoff.intent(style)`：`INTENT_LIB` 按 19 个语法族给 `feels` / `never` / `signature` / `ritual`，族外退回通用条目；`UNIVERSAL_BAN` 是跨族通用反同质化项，与本族特有禁令合并后前 3 条为特有项。`EVIDENCE` 是调研数据锚点（Figma / AI in Design / Stack Overflow / DORA / WebAIM 等），改文案时保留口径说明，不要把不同样本的数字相加。
- **状态与清单** `stateMatrix(style)` 返回 10 类状态（每条含 `key` / `label` / `req` / `a11y` / `note`），`checklist(style, theme)` 把状态矩阵 + WCAG 门槛 + 令牌一致性 + 动效降级拼成可勾选清单。勾选状态由 `views/ui.js` 的 `loadChecks()` / `saveChecks()` 按 `art-atlas-checklist-<id>` 存本机，不进路由。
- **规则包** `pack(style, theme)` → `FORMATS` 定义 7 个文件的 `key` / `label` / `name` / `type` / 生成函数；`rules(style, theme, key)` 是各格式共用的正文源，`tokenBlock()` / `contractLines()` / `stateLines()` / `banLines()` 保证 7 份文件引用的是同一份 `spec()`，不要在某个格式里另写一套色值。新增格式要同步 `FORMATS` 与 `views/ui.js` 的「7 个文件」文案。
- **漂移比对** `driftCheck(style, theme, css)`：`expected()` 从 `uiPreview.tokens()` 取期望值，`parseVars()` 解析粘贴的 `:root`，`compare()` 按 OKLab ΔE（<2 通过 / 2–6 轻微 / >6 漂移）判色差、±1px 判尺寸，`flags()` 抓硬编码 hex、`!important`、`position: absolute`、跨断点同名变量改值、以及 `:focus-visible` / `prefers-reduced-motion` 缺失。`driftReport()` 输出 Markdown。`baselineCSS()` 在 `tokens.css` 后补一段最小结构层声明（`:focus-visible` / 一个 `@media` 断点 / `prefers-reduced-motion`），让「填入正确基线」确实得到全绿；`sampleCSS()` 故意制造几处典型漂移供演示。注意比对刻意剥离了自定义属性声明本身再找 hex，否则基线里的 `--bg: #...` 会被误报成硬编码。新增检查项时同步改 `flags()` 与 `baselineCSS()`，否则正确基线会开始报错。
- **脚本顺序**：两个模块依赖 `motif` / `uiLang` / `uiPreview` / `a11y`，必须在 `uipreview.js` 之后、`views/ui.js` 之前加载；`index.html` 里的顺序已按此排好。

新增风格条目不需要任何额外操作，`#/ui` 会自动包含它，评分、意图、禁令、状态矩阵与规则包也随数据自动重算。唯一需要人工判断的是评分高低是否与该条目的实际还原难度相符——若整类条目普遍偏高 / 偏低，改 `airisk.js` 的族级扣分规则或权重，不要为单条数据开特例。

## 6. 校验与发布检查

```bash
node tools/validate.mjs           # 日常
node tools/validate.mjs --strict  # 发布前：警告也失败
```

校验内容：字段缺失与类型、枚举合法性、id 唯一、分片计数与 `manifest.js` 一致、色板格式、关系目标存在且有回链、图片文件存在且大小写匹配、样张配方已注册，以及平台生态条目 `ui` 覆盖的键名白名单与格式（六位 hex、单位、布尔、禁字符）。

发布前人工过一遍：

- [ ] `validate --strict` 全绿，或剩余警告都已解释。
- [ ] 首页、时间轴、谱系、收藏、对比、关于、校订表七个视图各点一遍，控制台无报错。
- [ ] 主题：默认暗场展厅；切到暖纸档案后刷新仍保持；两套主题下都无浅色残留（搜索框、卡片浮层、分段控件激活态、状态徽章、时间轴分段底纹）。
- [ ] 主题色跟随：切换主题后，时间轴条形、谱系节点与连线、图例与关系开关的色块、抽屉类别圆点、筛选器色点都跟着变。
- [ ] 滚动揭示：首屏元素已揭示；视口外卡片保持待揭示；滚到底全部揭示（无永久隐藏）；「减少动态效果」下全部直接显示。
- [ ] 风格光谱：深浅两套主题下都可见、不压住文字、不与搜索框或统计数字重叠；390px 下同样成立。
- [ ] 条目级变体：跑 `.preview/verify-unique.cjs`，变体指纹与图表数据签名都应是 217/217 唯一；抽查同族 3 条（尤其 classical），骨架、按钮、卡片、标题、统计块应明显不同。
- [ ] 界面工作台五个标签各切一遍：预览三种布局 × 三档画布、规格页审计与色阶、组件画廊的模态框（Tab 可达、Esc 可关）、并排对比 3 列与「只看差异」、AI 交接五块内容齐全。
- [ ] AI 交接：切换 3 条不同语法族，确认评分、Design intent、禁令、状态矩阵与规则包都随风格变化；勾选状态刷新后仍在，且不影响 hash。
- [ ] 规则包 7 个格式逐一切换预览，确认「复制当前文件 / 下载当前文件 / 下载完整包」都能触发，带路径的文件名不会报错；`tokens.css` 与「规格与导出」的 CSS 变量同源。
- [ ] 漂移比对：「填入正确基线」应全通过、「填入漂移示例」应抓到色差、圆角偏差、硬编码 hex、`!important` 与跨断点漂移；报告可下载且内容非空。切换风格后输入框与结果会重置。
- [ ] 详情抽屉的风险徽章分数与工作台一致，点击能跳到 `tab=handoff` 且选中同一条目。
- [ ] 「风格语法」开关开 / 关都能渲染：关时回到三个色块且 `data-grammar="none"`，`motif=0` 刷新后保持。
- [ ] 「动效」开关开 / 关都能渲染：开时 `getComputedStyle(.uip-nav).animationName` 非 `none`，关时为 `none` 且 `motion=0` 刷新后保持；重放在动效开启时可用，纯令牌模式下动效开关与重放均禁用。
- [ ] 抽查 4 个语法族 × 4 个页面（落地页 / 仪表盘 / 表单 / 组件画廊），确认组件形态、页面仪式与图表形状各不相同；并排对比 3 列带不同 `data-skin` 与 `data-motion`。
- [ ] 系统「减少动态效果」开启时，入场动画与 `::after` 循环氛围动画都为 `none`；390px 窄屏五标签无溢出。
- [ ] 抽查 6 条跨类别风格（古代 / 宗教 / 东亚绘画 / 现代主义 / 工艺 / 数字），确认主视觉是各自的作品或样张、语法族与类别不冲突、说明条列出依据的 `traits`。
- [ ] 规格页抽查：50→900 色阶亮度单调、四份导出代码可解析（W3C JSON 能 `JSON.parse`）、「下载主题包」确实落盘 4 个文件。
- [ ] 随机抽 10 条详情，确认图片、署名、来源链接可用。
- [ ] 390px 窄屏下筛选抽屉、详情抽屉、对比表、工作台五标签（含状态矩阵与比对表格）都无全局横向溢出。
- [ ] 键盘：Tab 能到搜索框、卡片、抽屉关闭按钮；Esc 关闭抽屉与画廊模态框。
- [ ] 用 `file://` 直接双击打开，五个标签都能渲染，`boot-error` 保持隐藏，控制台 0 错误 0 警告。
- [ ] 更新 `data/version.js` 的 `version` / `updated` / `note`。
- [ ] 若新增类别，同步 `README.md` 的目录结构与 `docs/CONTENT-PLAN.md` 的配额表。

## 7. 常见问题

**图片 404，Windows 上却正常**
文件名大小写不一致。校验器会报“文件名大小写或名称不匹配”，按报错改名，或重跑 `fetch-images --id=… --force`。

**Commons 返回 429**
图片服务器限流，`retry-after` 可能长达 120 秒。不要硬刷：改用 `--source=cle,met,ov` 先抓别的，或隔一段时间再跑。抓取器有指数退避，单条失败不会中断整批。

**抓到的图是地图、图表或带文字**
检索词太宽。加机构名、材质或年代限定（如 `"Bauhaus building Dessau"` 而非 `"Bauhaus"`），或直接指定 `file`。

**关系图挤成一团**
先点“复位”。仍拥挤时按类别关掉部分关系类型，或滚轮放大看局部。布局是确定性的：同一份数据每次打开的初始位置一致。

**收藏丢了**
`localStorage` 按域名隔离。`file://` 与 `http://127.0.0.1:8765` 是两个存储域，切换打开方式会看不到之前的收藏。用收藏页导出 JSON 迁移。

**直接双击打开是空白**
检查 `index.html` 里的脚本顺序是否被改动；`data.js` 必须在全部分片之后加载，`a11y.js` 必须在 `uipreview.js` 之前。控制台会指出哪一片报错。

**改了平台生态条目的 `ui` 却看不到变化**
颜色类键只在浅色模式覆盖，深色模式仍按色板推导，先切回「浅色」确认。另外 `validate` 会拒绝 `rgba(...)`、缺单位的长度、`;` `{` `<` 这类字符，按报错改成六位 hex 与合规字符串。

**「下载主题包」只保存了一两个文件**
浏览器会拦连续下载；四个文件已按 180ms 间隔错开，仍被拦时改用「下载当前格式」逐个保存，或直接复制代码。下载走 `Blob`，`file://` 下同样可用。

**某条风格的界面语法明显不对**
预览页「设计语言」说明条会显示判定依据（样张配方 / 关键词 / 类别兜底）与当前生效的组件规则。单条错判优先在该条目加 `grammar: "…"` 显式覆盖；若某类条目普遍误判，改 `motif.js` 的 `CATEGORY_ALLOWED` 或对应 `RULES`，不要只修这一条。常见原因是画派类别 id 写成 `schools`（正确是 `school`），导致约束失效。改 `grammar` 会连带换掉组件皮肤与动效配方，不只是底纹。

**新增族之后界面没变化 / 落回默认**
`uilang.js` 的 `SKINS` 必须与 `motif.js` 的 `FAMILIES` 用同一个 key，`resolve()` 找不到会静默退回 `platform`。补完 `SKINS` 还要在 `views.css` 加 `[data-skin="新key"]` 的组件皮肤、仪式装饰与图表形状三段，并确认 `index.html` 里 `uilang.js` 排在 `uipreview.js` 之前。

**关掉「风格语法」后动画还在播**
`data-motion-on` 应为 `0`。渲染层的 `motionOn` 判定必须同时检查 `opts.motion !== false` 与 `opts.motif !== false`；只判断前者会让纯令牌模式继续播放氛围动画。反之，动效关闭时「重放」按钮被禁用是预期行为，先重新开启动效再点。

## 8. 扩展路线

按优先级：

1. 补覆盖缺口（见 `#/about` 的清单）：毛利、东南亚古典、前哥伦布、侘寂陶瓷、漆艺、Provoke。
2. 关系图增加“按年代着色”与“只看某条谱系”的路径高亮。
3. 时间轴支持框选区间联动筛选。
4. 为 `sources` 增加自动链接巡检（并发 HEAD，403/超时列入周报）。
5. 条目增加 `furtherReading` 字段，承接论文与专著。
