# 艺格 · 世界艺术风格图谱

[![CI](https://github.com/messitecladillo-art/style-/actions/workflows/ci.yml/badge.svg)](https://github.com/messitecladillo-art/style-/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSES.md)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-green.svg)](LICENSES.md)
[![Node ≥18](https://img.shields.io/badge/node-%E2%89%A518-brightgreen.svg)](package.json)
[![Zero deps](https://img.shields.io/badge/dependencies-0-orange.svg)](package.json)

一份可继续生长的**视觉风格资料底稿**。收录 217 条风格与画派，跨媒介、跨地域、跨时代，从史前岩画到生成式界面。纯静态站点，无构建步骤、无运行时依赖、无外链请求。

目录分十一类：古代与源流、宗教与仪式、绘画与版画、现代主义、战后与当代、设计与视觉传达、建筑与空间、摄影与电影、工艺与纺织、数字与网络，以及**画派与团体**——后者按师承、地域或宣言组织，与“风格”互为补充。

设计类里另收了一组**平台设计生态**：苹果人机界面、微软 Fluent、IBM Carbon、Adobe Spectrum、GitHub Primer、Shopify Polaris、蚂蚁 Ant Design、腾讯 TDesign、字节 Arco、三星 One UI。它们带 `ui` 令牌字段，界面工作台会直接采用其真实色值与圆角，而不是从色板推导。

## 30 秒开始

```bash
# 方式一：零安装 —— 直接双击 index.html（支持 file://）

# 方式二：本地服务器（需要 Node 18+，不需要 npm install）
git clone https://github.com/messitecladillo-art/style-.git
cd style-
npm run serve        # → http://127.0.0.1:8765/
```

改数据或代码后跑一遍校验：

```bash
npm test             # 数据 + 语法 + 样式 + 217 条变体唯一性，全绿才算过
```

## 使用指南

首次打开会弹出三步引导，之后不再打扰。随时按 <kbd>?</kbd> 打开快捷键面板。

| 快捷键 | 作用 |
| --- | --- |
| <kbd>/</kbd> | 聚焦搜索框 |
| <kbd>?</kbd> | 打开 / 关闭快捷键面板 |
| <kbd>Esc</kbd> | 关闭抽屉、清空搜索、关闭弹窗 |
| <kbd>b</kbd> | 收藏 / 取消收藏当前条目 |
| <kbd>c</kbd> | 把当前条目加入 / 移出对比 |
| <kbd>←</kbd> <kbd>→</kbd> | 详情抽屉内切换上一条 / 下一条 |

顶栏右侧可以切换**暗场展厅 / 暖纸档案**两套主题。

**分享**：搜索、筛选、排序、当前条目、当前标签页全部编码在地址栏里。点「复制链接」即可把当前画面发给别人，对方打开就是同一个状态。

**打印**：详情抽屉与校订表可以直接打印或导出 PDF —— 交互控件自动隐藏，强制白底黑字。

**数据备份**：收藏与笔记只存在本机浏览器，收藏页可导出为 JSON，换设备时再导入。

### 六个视图

| 视图 | 路由 | 作用 |
| --- | --- | --- |
| 图谱 | `#/atlas` | 卡片网格 + 搜索 + 五维筛选 + 排序 |
| 时间轴 | `#/timeline` | 分段压缩比例尺，按类别分泳道 |
| 谱系 | `#/graph` | 关系网络图，点节点看条目，下方有表格降级 |
| 界面 | `#/ui` | 风格 → 设计令牌 + 视觉证据 + 视觉语法 + 设计语言（组件形态 / 页面仪式 / 动效）→ 五标签工作台（含 AI 交接） |
| 适配 | `#/adapt` | 把一条风格用到**你自己的网站**上：读懂你的网站 → 判断风格如何匹配 → 生成可逆的 CSS 覆盖层 |
| 案例 | `#/cases` | 国内外优秀网站的前端设计拆解：五维分析 + 可借鉴要点，并接回图谱里的风格条目 |
| 收藏 | `#/saved` | 星标条目、本地笔记、导入导出 |
| 关于 | `#/about` | 编辑说明、统计、全部图片来源 |

附加视图：`#/compare`（并排对比 2–4 条）、`#/review`（校订表，可导出 CSV）。

## 目录结构

```
index.html                  唯一入口，按顺序加载数据分片与脚本
assets/css/                 tokens / base / layout / components / views
assets/js/
  core.js                   工具函数、格式化、ID 与哈希、主题色取值（catVar / catHex）
  theme.js                  站点主题：暗场展厅 / 暖纸档案的切换与持久化
  reveal.js                 滚动揭示：IntersectionObserver 错峰入场
  store.js                  localStorage 适配层（收藏、笔记、对比选择）
  data.js                   归一化、索引、筛选与统计
  search.js                 分词检索与高亮
  router.js                 hash 路由
  specimen.js               参数化 SVG / 迷你网页样张引擎
  spectrum.js               首屏风格光谱：217 条色板铺成的流动色带（canvas）
  a11y.js                   WCAG 2.1 对比度、AA/AAA 分级与最小改动达标色建议
  motif.js                  视觉语法引擎：19 类语法族的推断、母题 SVG 与版式配置
  uilang.js                 设计语言引擎：19 族组件规则 / 四页面仪式 / 19 套动效 / 条目种子
  uipreview.js              风格 → 设计令牌 + 语法 + 皮肤 → 界面骨架 / 组件画廊 / 规格与主题导出
  airisk.js                 AI 生成友好度评分：五维加权、返工区间与判断线
  aihandoff.js              AI 交接：Design intent / 禁令 / 状态矩阵 / 规则包 / CSS 漂移比对
  app.js                    视图注册、详情抽屉、对比托盘、toast
  views/                    atlas / detail / ui / saved / compare / timeline / graph / review / about
data/
  taxonomy.js               类别、地区、媒介、题材、时期、关系类型（唯一枚举源）
  manifest.js               分片清单与每片期望条数（校验基准）
  version.js                版本号与更新日期
  images.js                 图片授权元数据（由抓取脚本生成，勿手改）
  _template.js              新增条目的空白模板
  styles/01-ancient.js …    11 个类别分片，共 217 条
assets/img/styles/          本地化的馆藏图，文件名 = 条目 id
assets/img/credits.json     图片授权审计清单（与 images.js 同源）
tools/                      校验、抓图、审图板
docs/                       内容计划与维护手册
```

## 视觉系统

界面刻意退成中性场，让 217 件作品的色彩成为页面唯一的色彩来源。设计参考 pear.no 的克制：近黑 `#0b0a09` 与暖白 `#f2f1ed`、视口比例栅格、极端字号对比、慢速错峰动效。字体全部走系统字体栈、图形全部内联，**不请求任何外部资源**。

### 双主题

`html[data-theme]` 切换两套语义色，`<head>` 里的同步脚本在样式生效前定好主题，首屏不会闪。默认**暗场展厅**（作品在近黑底上最突出），选择记在 `localStorage` 的 `art-atlas-theme`，顶栏右侧可随时切换。

| | 浅色「暖纸档案」 | 深色「暗场展厅」 |
| --- | --- | --- |
| 背景 `--paper` | `#f2f1ed` | `#0b0a09` |
| 文字 `--ink` | `#1d1c19` | `#f2f1ed` |
| 强调 `--accent` | `#b23a2c` | `#e2593f` |
| 次要文字 `--ink-3` | `#6f6a61`（4.76:1） | `#8b867c`（5.46:1） |

类别色 `--c-*`、关系色 `--r-*`、状态色 `--st-*` 在两套主题下各有一组取值（深色一律提亮，保证近黑底上可读）。canvas 视图通过 `A.catHex()` / `A.relHex()` 读计算值，inline style 用 `A.catVar()` / `A.relVar()` 写 `var()`，主题切换时 `A.invalidateTheme()` 清缓存并重绘。

### 排版

- 标题衬线：`Iowan Old Style → Palatino Linotype → Book Antiqua → Constantia → Georgia → Songti SC → serif`
- 正文无衬线：`ui-sans-serif → -apple-system → Segoe UI Variable Text → PingFang SC → Microsoft YaHei`
- 标签等宽：`ui-monospace → SFMono-Regular → SF Mono → Menlo → Consolas`
- 字号阶梯：首屏标题 `clamp(52px, 10.5vw, 164px)`、视图标题 `clamp(40px, 5.4vw, 96px)`、标签 `clamp(9px, .72vw, 11px)` 配 `.2em` 字距 —— **极端对比**是这套排版的核心
- 栅格：页边距 `--gutter: 5.3vw`，容器 `--shell: 1680px`；缓动 `--ease: cubic-bezier(.22, 1, .36, 1)`

### 风格光谱

`assets/js/spectrum.js` 把 217 条风格的 5 色色板展平成 1085 个色块，画成一条缓慢流动的色带贴在首屏底部，配合 CSS `blur` 与向上渐隐的遮罩。纯 canvas、零依赖；系统开启「减少动态效果」时只画一帧静止图，标签页不可见时暂停。

### 滚动揭示

`assets/js/reveal.js` 用 IntersectionObserver 只对进入视口的元素播放入场（位移 + 模糊 + 透明度），同一批按序号错峰写入 `--dl`，滚到底部有兜底保证不遗漏。「减少动态效果」时全部直接显示。`#/ui` 工作台是工具界面，不参与揭示。

### 条目级设计变体

19 个族只决定「这类视觉语言长什么样」，但 classical 有 46 条、construct 有 22 条 —— 只靠族级皮肤它们会长得一模一样。`uilang.js` 的 `variant(style)` 因此按条目 id 派生十个维度：

| 维度 | 取值 | 影响 |
| --- | --- | --- |
| `skel` | columns / reverse / stack / wide / tight | 英雄区列比例与图文顺序（仅桌面画布） |
| `btn` | square / pill / arch / cut / ghost | 按钮形态 |
| `card` | line / double / lift / bare | 卡片框形 |
| `title` | normal / wide / italic / caps | 标题字距、字重与斜体 |
| `density` | tight / normal / loose | 间距节奏（仅桌面画布） |
| `media` | rect / round / arch / tilt / letterbox | 主视觉框形 |
| `decor` | tl / tr / bl / br | 装饰层落在哪一角 |
| `bars` | asc / desc / wave / flat | 图表编排（柱数与高度由独立哈希决定） |
| `nav` | inline / pills / underline | 导航形态 |
| `stat` | plain / boxed / ruled / accent | 统计块形态 |

组合数超过 115 万，**217 条的变体指纹互不相同**，图表数据也逐条唯一（`.preview/verify-unique.cjs` 校验）。变体只做族内变奏，不改变族的纹理、框形与动效配方。AI 交接的规则包会把这十项写进 `CLAUDE.md` 与 Cursor 规则，模型照着写才不会和同族其它风格撞脸。

哈希必须用 `Math.imul` 加 murmur3 雪崩终结器 —— 早期版本用普通乘法，数值超过 2^53 后丢失低位精度，取模严重偏斜（`card` 的 `bare` 从未出现过）。

### 风格签名（data-dna-*）—— 每条风格自己的处理

十条变体是哈希派生的：保证 217 条不重样，但那一手未必是这条风格自己的意思（包豪斯的按钮形态和洛可可只是随机不同）。`uidna.js` 补上语义层：读每条风格的 `traits`、`description`、`keywords` 与年代，提炼五个维度，写进预览根节点的 `data-dna-*`，由 `views.css` 落成真实样式：

| 维度 | 取值 | 落成样式 |
| --- | --- | --- |
| `head` 标题气质 | 衬线 / 书写 / 等宽 / 海报展示 / 几何无衬线 | 标题族字族（正文不换） |
| `mark` 母题符号 | 印 / 水波 / 花叶 / 星芒 / 几何 / 线条 / 点 / 拱 / 徽章 / 图腾 / 结 / 切角 / 火 | kicker、卡片标题、品牌名、图注前的记号 |
| `stroke` 线条气质 | 笔触 / 细线 / 硬边 / 厚重 / 柔和 / 点断 / 碎裂 | kicker 下划线形态 + h1 尾线粗细形状 |
| `fill` 表面质感 | 水墨 / 金箔 / 细纹 / 粗肌理 / 发光 / 平涂 / 印刷 / 拼贴 / 透光 | 根节点极淡背景纹理 |
| `temper` 动势 | 沉静 / 迅动 / 繁复 / 粗放 | kicker 字距节奏 |

抽取做了四层防误判，并且**宁可共享、不硬凑**：

- **词表按维度专属**：「几何」只说明母题是几何形，不再同时被算成「线条硬边」；「金属」不等于金箔，「灯」不等于火；裸字（「梅」「竹」）收成词组，避免音译名（奥尔梅克）里的「梅」被读成花叶
- **语境过滤**：命中点前 6 字 / 后 9 字出现否定或参照词就不计 —— 「装饰被取消」「压低装饰」「在极简主义之后」「对瑞士网格…的反动」都不算这条风格的特征
- **按词长加权的打分**：同样命中，更具体的词胜出（欧普艺术的「同心圆」赢过泛泛的「几何」）
- **类别先验兜底**：关键词缺失时按 11 个 `category` 取保守池（设计类只给无衬线 / 硬边 / 平涂 / 沉静），不再按哈希乱撞；`temper` 的 `ornate` / `raw` 必须有关键词支撑
- **签名冲突只在可信候选里消解**：先用文字里实际命中的次级候选，再用类别池；绝不为凑唯一性把表面质感换成毫无依据的值。结果 **215/217 签名唯一**，仅 2 组在可信候选用尽后共用（`魔幻现实主义 / TDesign`、`日本战后平面 / Ant Design`），这 4 条仍由哈希变体与语法族在视觉上区分

工作台「视觉语法」面板会列出这条风格的五维签名与命中的关键词 —— 每条结论都能查到依据。

测试（`npm test`）：217 条签名五维齐全、取值合法、关键词来源的结论必须带依据、每维关键词覆盖率 ≥45%、单一取值占比 ≤60%、类别池取值合法、签名重复 ≤2 组。

## 风格适配（把风格用到你的网站上）

`#/adapt` 解决的是反方向的问题：工作台是「把风格做成界面给你看」，适配是「**把风格用到你的界面上**」。

关键在于它不做机械照搬。整个过程分四步：

**1. 读懂你的网站**（`assets/js/adapt-analyze.js`）
用浏览器原生 DOMParser + CSSOM 在本机解析你粘贴的 HTML / CSS（不联网、不上传），产出三件事：

- **结构**：地标、标题层级、交互元素、内容密度，并推断页面类型（落地页 / 文档 / 应用界面 / 表单 / 博客 / 图集）
- **现有设计**：CSS 变量、颜色使用频率与**语义角色推测**（哪个是背景、哪个是文字、哪个是强调）、字体、圆角、阴影、间距
- **约束**：固定定位元素、现有动效、`!important` 数量、框架指纹、响应式断点、当前对比度

**2. 判断风格如何与之匹配**（`assets/js/adapt-match.js`）
把风格拆成「精神」与「手法」两层，逐项判断能不能落到你这个网站上，产出**应用 / 待定 / 克制**三级决策，每条都带依据：

> × 装饰母题默认关闭 —— 你有 1 处固定 / 粘性定位，装饰层很容易和它们重叠或抢注意力
> ✓ 配色按语义角色映射 —— 你的背景 `#ffffff` / 文字 `#1a1d24` / 强调 `#2f6bff` 会被换成风格色板里扮演相同角色的颜色

同一套风格用在落地页和后台界面上，落地方式完全不同：落地页力度 1.0（充分），应用界面 0.4（高度克制）。

**3. 生成可逆的覆盖层**（`assets/js/adapt-generate.js`）
三条底线：

- 只输出一个 CSS 文件，**不动你的 HTML** —— 加一行 `<link>` 生效，删掉即完全恢复
- **只改视觉属性，不改布局属性** —— `display` / `position` / `width` / `margin` / `padding` / `border-width` 一律不碰。风格需要更粗的边框时用内描边补，不占布局空间
- **对比度是硬约束** —— 映射后正文 ≥4.5:1、控件边界 ≥3:1，不达标就沿 OKLab 调亮度到刚好达标

实测：适配前后 8 个关键元素的位置与尺寸完全不变，元素数量不变，无横向溢出。

**4. 预览与导出**
iframe 沙箱里前后对比（原始 / 适配后 / 并排），可下载 `yige-adapt.css`、复制 CSS、复制 `<link>` 片段，或导出**给 AI 的指令**（含前提、精神、约束、硬约束与参考实现）。

选项：保留原字体、保留品牌强调色、启用阴影、调整行高。

**5. 真正的一键：书签工具与直达入口**

- **一键体验**：适配页顶部一个按钮，载入示例落地页 + 浮世绘，立刻给出分析、预览与导出 —— 不用贴任何代码
- **书签工具**：导出区提供一个可拖到浏览器书签栏的「★ 一键改造」书签。之后在**任何网页**上点一下，就用当前生成的风格实时改造它（注入 `<style>`，不改服务器、不装插件）；再点一下恢复原样；应用后会显示一条一次性提示。也可以「复制书签代码」手动新建书签
- **深链接**：`#/adapt?demo=landing&s=ukiyo-e` 打开就是一个可直接体验的链接；`#/adapt?s=<风格id>` 预选风格
- **从风格详情直达**：任意风格详情抽屉里的「一键改造我的网站」跳到 `#/adapt?s=<id>`，风格已选好

> 少数带严格 CSP 的页面会禁止 `javascript:` 书签，这是浏览器安全策略，页面里已注明。

## 案例（国内外网站前端设计拆解）

`#/cases` 收录 16 个真实网站的前端设计案例，回答「这些设计语言在真实产品里长什么样」。每条不是截图展示，而是拆成五个维度并接回图谱：

**国外**：Stripe、Linear、Vercel、Apple、Airbnb、Figma、Notion、GitHub
**国内**：微信、支付宝、飞书、哔哩哔哩、小红书、网易云音乐、Ant Design、TDesign

每个案例包含：

- **定位**一句话 + 代表色板（编辑对公开页面的取样）
- **五维拆解**：色彩（怎么分工）· 排版（字号与字距怎么排）· 布局（栅格与信息层次）· 动效（什么时候出现）· 标志性细节（哪个细节让人记住）
- **三条可借鉴要点**
- **关联风格**：接回图谱里的条目，可点击跳转
- 风格详情抽屉里反向显示「真实案例」—— 某条风格被哪些网站用到

**免责说明**（数据文件与页面里都标注了）：色板是编辑取样而非官方规范；网站改版后观察会过时；分析是编辑视角，不是公司官方设计说明。

## 界面工作台（给前端选型用）

`#/ui` 把每条风格当作一套设计系统的输入，输出**四层**可看的差异：设计令牌、视觉证据、视觉语法、设计语言；第五个标签再把它们**编译成给 AI 的约束**，并验收生成结果。左侧风格列表可搜索、按类别筛选，为下面五个标签共用；切换标签不会丢掉当前风格。状态写进路由 `s` / `layout` / `theme` / `device` / `tab` / `motif` / `motion` 参数，链接可直接分享（`tab=handoff` 直达 AI 交接）。

| 标签 | 回答的问题 | 内容 |
| --- | --- | --- |
| 预览 | 做成界面是什么样 | 落地页 / 仪表盘 / 表单三种骨架 × 19 族组件皮肤，桌面 1180 / 平板 834 / 手机 390 三档画布，随风格 / 浅色 / 深色三套明暗；下方列出实际生效的令牌、CSS 变量与「设计语言」说明 |
| 规格与导出 | 能不能用、规格是什么 | WCAG 2.1 对比度审计矩阵、OKLab 强调色 50→900 梯度、排版 / 间距 / 圆角 / 投影阶梯，以及四种主题格式导出 |
| 组件画廊 | 细节与状态如何 | 按钮、输入框、标签、提示条、数据表格的默认 / 悬停 / 聚焦 / 禁用 / 错误状态，全部按该族组件语言变形，含可开关的模态框 |
| 并排对比 | 和其他风格差在哪 | 最多 4 列按同一骨架渲染，列头标出语法族，附「视觉语法 + 12 项令牌」差异表，可勾选「只看差异」 |
| AI 交接 | 能不能放心交给 AI、怎么验收 | 生成友好度评分与返工判断线、Design intent 与反同质化禁令、10 类状态矩阵与可勾选验收清单、7 份规则包导出、CSS 回贴漂移比对 |

### AI 交接：把风格编译成模型能引用的约束

这一层直接对应调研里最集中的四类困难（输出不稳定、审美收敛、状态缺失、没有渲染反馈闭环），由 `assets/js/airisk.js` 与 `assets/js/aihandoff.js` 两个零依赖纯函数模块生成，不改动数据条目：

- **AI 生成友好度**：`airisk.js` 按栅格化（28%）、装饰复杂度（26%）、色板（18%）、排版（14%）、动效（14%）五个**可观察**维度加权成 0–100 分，输出等级、经验返工区间、「交给 AI / 备好参考图 / 建议手写」的判断线与逐维理由。输入来自已有的 `motif.resolve()` / `uiLang.resolve()` / `uiPreview.tokens()`，所以改色板或 `grammar` 会同步改分。评分卡另外给出**全站 217 条的四档分布**、本条所处档位与最弱维度，让单个分数有参照系（当前分布：适合 AI 起草 89 / 需要人工精修 101 / 建议只交骨架 27 / 最低档 0）。分数衡量的是「设计约束能否被机器表达」，不是模型能力评测。
- **Design intent 与禁令**：每族给出 `feels like` / `never feels like` / 一个只有该族会做的签名细节，加页面仪式；禁令前 3 条为该族特有，后面是通用反同质化项（紫色渐变、千篇一律圆角卡片等）。形容词只会触发训练分布的中位数，这一段是把形容词换成可执行约束。
- **状态矩阵与验收清单**：10 类状态各自写清视觉要求与无障碍门槛，勾选状态按条目存 `localStorage`；导出清单会逐条带上，把约束前置而不是事后审计。
- **规则包**：由同一份 `spec()` 生成 7 个文件——`tokens.css`、`CLAUDE.md`、`.cursor/rules/*.mdc`、Figma MCP 规则、Design intent、验收清单、README。可切换预览、复制单文件、下载单文件或一次打包下载；文件名已带路径语义。
- **CSS 回贴比对**：把 AI 生成的 CSS 贴进来，`driftCheck()` 解析 `:root` 变量，按 OKLab ΔE 判色差（<2 通过 / 2–6 轻微 / >6 漂移）、±1px 判尺寸，并检测硬编码 hex、`!important`、绝对定位、跨断点令牌漂移，以及焦点可见与 `prefers-reduced-motion` 声明缺失；结果可导出 Markdown 报告。「填入正确基线」给出 `tokens.css` 加验收要求的最小结构层声明（焦点可见 / 一个断点 / 减少动效降级），因此能看到检查器的全绿结果；「填入漂移示例」则故意制造色偏、圆角改动、硬编码色值与跨断点改值。这是令牌级静态检查，不替代浏览器截图叠图。交接标签没有样张，工具栏只保留明暗切换（它会影响规则包与比对基线），「风格语法 / 动效 / 重放」在此隐藏。

详情抽屉顶部也会显示一条风险徽章，点它直接跳到该风格的 `#/ui?s=<id>&tab=handoff`。

### 视觉证据与视觉语法

只换颜色与圆角认不出风格，界面因此先叠两层：

- **视觉证据**：主视觉、卡片缩略图与侧栏头像用的是**该风格自己的作品**——135 条开放馆藏原作直接用本地图片，其余用 `specimen.js` 的程序样张；平台生态条目用其真实令牌渲染的迷你网站。三张卡片是同一件作品的不同裁切，不是三块渐变。主视觉角落标注「馆藏原作 / 程序样张」，不与历史原作混淆。
- **视觉语法**：`assets/js/motif.js` 从 `preview.recipe`、`traits` 关键词、类别与年代推断该风格属于 19 类视觉语法族之一（金底与尖拱、对称与纵深、平涂与留白、曲线与藤蔓、放射与阶梯、几何构成、网格与克制、粗野与暴露、网点与重复、漩涡与视幻、辉光与扫描线、像素与硬边、纹样与织带、拼贴与错位、颗粒与宽幅、字母与栏线、层叠与透光、组件与秩序、岩面与手痕）。每族决定背景纹理、角饰母题、版式（分栏 / 居中 / 竖排 / 满版叠字 / 几何分格 / 错位叠层）、主视觉框形（尖拱 / 双层画框 / 卷轴 / 遮幅 / 斜切）与分隔线。母题都是内联 SVG，不请求外部资源。
- 推断带**类别约束**：关键词再像，也不能把古埃及判成东亚竖排、把桥社判成粗野主义。推断不准时可在条目上写 `grammar: "sacred"` 显式覆盖（键名由 `validate.mjs` 校验）。

### 设计语言：组件形态、页面仪式与动效

前三层决定「看起来像什么」，这一层决定**组件长什么样、页面怎么组织、界面怎么动**。`assets/js/uilang.js` 为 19 个语法族各定义一套 `SKINS`：

- **组件规则**：每族 4 条，覆盖按钮、卡片与导航、输入与标签、数据与图表。哥特是尖拱按钮 + 金线双描边 + 尖拱数据柱；浮世绘是朱印按钮 + 竖排导航 + 印章状态标签；包豪斯是原色硬边方块 `steps()` 拼装；瑞士派刻意不加任何装饰；粗野主义是粗黑框 + 硬阴影 + 故意错位。同一套 `.uip-*` 骨架在 `data-skin` 下长出完全不同的形状。
- **页面仪式**：同一个族在落地页、仪表盘、表单、组件画廊四页的落点各不相同（`data-view`）。哥特落地页是祭坛式居中对称，仪表盘的侧栏变彩窗格、KPI 排成三连拱，表单收窄如祭台并落一枚朱金印章；浮世绘落地页竖排卷轴，仪表盘变成和纸账簿与波浪分隔线，画廊按钮排成朱印阵。图表也不再是通用柱状：尖拱列、富士山轮廓、织带、放射日芒、遮幅帧、网点等按族切换。
- **动效配方**：19 套 `MOTIONS`，每套定义入场方式、时长、缓动曲线、错峰间隔、循环氛围与悬停反馈——卷轴徐展、金箔流光、模块硬切、故障闪现、逐字排版、标准落位等，由 `views.css` 里 24 个 `@keyframes uip-*` 原语组合。根节点输出 `data-motion` / `data-motion-on` 与 `--u-enter` / `--u-amb` 等变量，动效只作用于样张，不影响工作台本身。
- **条目级种子**：`seedOf(style.id)` 派生稳定的旋转角、装饰数量、位移与动画相位（217 条共 170 个不同种子），让同一族里的不同条目不会完全重合，同时刷新可复现。

根节点因此带 `data-skin` / `data-view` / `data-motion` / `data-seed` 四个属性，说明面板在原有「视觉语法」段之后新增**「设计语言」**段，透明列出当前页面的组件规则、页面仪式、动效配方与种子来源。工具栏提供**「风格语法」**与**「动效」**两个独立开关和**「重放 ↻」**：关掉语法回到纯令牌模式（动效开关与重放同时禁用），关掉动效只停动作、保留组件形态，两者状态分别写进 `motif=0` / `motion=0`。系统开启「减少动态效果」时按 `prefers-reduced-motion` 自动停用全部动效。并排对比的每一列也各自带着自己的皮肤与动效配方。

### 令牌推导

从五色色板取最深 / 最浅 / 最高饱和三色，结合年代、类别与视觉特征，推出背景、表面、文字、描边、强调色、圆角、阴影、边框、字体与字距。年代越早圆角越小、越倾向衬线；当代与数字类偏大圆角与投影；“霓虹/发光”类特征会加辉光。三种布局共用同一套 `.uip-*` 组件结构，只换令牌，所以横向差异只来自风格本身。画布宽度由 `render(style, { width })` 传入，样张靠 `data-w` 自行收窄，不依赖外层媒体查询。

### 可访问性审计与色阶

`assets/js/a11y.js` 按 WCAG 2.1 相对亮度计算 9 组「真实会用到」的前景 / 背景组合：正文与辅助文字按 4.5:1（AA），控件边界按 3:1，7:1 记为 AAA。未达标时给出**最小幅度的加深或提亮**建议（沿前景色向黑 / 白二分求解），只作建议、不改动原始令牌；深色模式同样审计。强调色梯度在 OKLab 空间保持色相、拉伸亮度，生成 50→900 十级（500 为原色），再用 WCAG 相对亮度复核亮度单调性，可直接作为状态色、层级底色与图表序列。

### 主题导出

四种格式由同一份 `spec()` 生成，可复制代码、下载单个文件，或一次保存四份主题包（文件名带风格 id 与明暗）：

| 格式 | 产物 | 用途 |
| --- | --- | --- |
| CSS 变量 | `:root` 自定义属性 | 直接粘进样式表 |
| SCSS map | `$art-atlas` 嵌套 map | Sass 项目里用 `map.get` 取值 |
| Tailwind | `tailwind.config.js` 片段 | 扩展 colors / borderRadius / boxShadow / fontSize |
| W3C Design Tokens | `$type` / `$value` JSON | 走 DTCG 工具链（Style Dictionary 等） |

预览页另外保留「复制 CSS 变量 / 复制 JSON」两个快捷按钮，导出的仍是同一套令牌。

### 真实令牌覆盖

平台生态条目（`apple-hig`、`fluent-design`、`carbon-design`、`ant-design` 等）在数据里带一个可选的 `ui` 对象，用来覆盖推导结果：

```js
ui: { bg: "#f5f5f7", surface: "#ffffff", ink: "#1b1b1b", line: "#d8d8dc", accent: "#0071e3", accentInk: "#ffffff", radius: "14px", font: "-apple-system,…", shadow: "0 6px 28px #0000001a" }
```

浅色模式下这些值优先生效；深色模式仍按色板推导，避免出现“深色背景配浅色令牌”的错位。`ui` 的键有白名单（`tools/validate.mjs` 校验）：颜色必须是 `#rrggbb` 六位 hex，透明效果交给 CSS 派生；`radius` / `tracking` 必须带单位；`upper` / `glow` 必须是布尔；所有字符串不得含 `; { } < >`，因为它们会进入行内样式。

令牌推导、规格与导出集中在 `assets/js/uipreview.js`，语法族推断与母题在 `assets/js/motif.js`，组件语言与动效配方在 `assets/js/uilang.js`，审计在 `assets/js/a11y.js`，AI 友好度在 `assets/js/airisk.js`，规则包与漂移比对在 `assets/js/aihandoff.js`，五标签交互在 `assets/js/views/ui.js`，语法层、皮肤层与交接层样式在 `assets/css/views.css` 末尾；详情抽屉里也会渲染一张静止的缩略预览与风险徽章。新增风格条目不需要额外操作，`#/ui` 会自动包含它，评分与规则包也随数据自动重算。

## 数据契约

每条风格是一个对象，字段顺序固定，便于横向比对。完整注释版见 `data/_template.js`。

| 字段 | 类型 | 约束 |
| --- | --- | --- |
| `id` | string | 小写 ASCII slug，全站唯一，等于图片文件名 |
| `name.zh` / `name.en` / `name.aliases` | string / string[] | 中文名、英文原名、别名（用于检索） |
| `category` | enum | `taxonomy.categories` 的 id，决定分片归属 |
| `period.start` / `period.end` | int / int\|null | 公元前用负数；延续至今用 `null` |
| `period.label` / `period.precision` | string / enum | 人读年代；`year\|decade\|century\|circa` |
| `regions` | enum[] | `taxonomy.regions` 的 id，可多值 |
| `origin` | string | 更具体的地点或文化，用于展示 |
| `media` / `themes` | enum[] | 各自对应 `taxonomy.media` / `taxonomy.themes` |
| `summary` | string | ≤ 42 字，说清“是什么 + 最识别性的视觉机制” |
| `description` | string | 90–220 字，讲历史条件、媒介条件与视觉选择 |
| `traits` | string[3..6] | 可观察的视觉规则，不是形容词 |
| `palette` | string[5] | 恰好 5 个 `#rrggbb` |
| `artists` / `works` | string[] / {title,year}[] | 代表艺术家与作品 |
| `relations` | {target,type}[] | `origin\|influence\|reaction\|parallel\|branch`，方向见下 |
| `preview` | object | `image`（src/alt/credit/license/sourceUrl）或 `svg`/`web`（recipe/seed/caption） |
| `sources` | {label,url}[] | 至少 1 条可核查来源 |
| `keywords` | string[] | 中英关键词，补充检索 |
| `ui` | object\|null | 可选；平台设计生态条目的真实令牌覆盖，键名白名单与格式见「界面工作台」节，由 `validate.mjs` 校验 |
| `grammar` | string\|null | 可选；显式指定视觉语法族，留空则由 `motif.js` 推断，键名白名单由 `validate.mjs` 校验 |

枚举只改 `data/taxonomy.js` 一处，其余地方引用 id。

## 新增一条风格（8 步）

1. 在 `docs/CONTENT-PLAN.md` 的名录里确认它没有被收录，并想清楚归入哪个类别。
2. 复制 `data/_template.js` 的条目，填满字段；`id` 用小写连字符。
3. 追加到 `data/styles/<类别分片>.js` 的 `styles.push(...)` 末尾（注意逗号）。
4. 把新 id 写进 `tools/image-manifest.mjs`，`query` 用英文艺术史术语，越具体越好。
5. 运行 `node tools/fetch-images.mjs --id=<新id>`。若自动选图不合适，在清单里加 `file: "精确文件名"`（Commons）或改用 `preview.kind: "svg"`。
6. 运行 `node tools/contact-sheet.mjs`，在 `.preview/contact-sheet.html` 里核对图片内容与许可。
7. 运行 `node tools/validate.mjs`。错误必须清零；警告逐条判断（图片署名待抓取、来源偏少等）。
8. 打开页面，在图谱里搜一下新条目，确认卡片、详情、时间轴、关系图都正常，再更新 `data/version.js`。

> 关系有方向，也有时间约束：**`origin` 指向更早的风格，`influence` 指向更晚的风格**，`parallel` 用于同时期，`reaction` 指向被回应的对象，`branch` 指向母体。`node tools/validate.mjs` 会检查方向是否与年代矛盾；`node tools/fix-backlinks.mjs` 会列出缺回链的关系，加 `--write` 自动补上逆关系。

## 工具

| 命令 | 作用 |
| --- | --- |
| `node tools/validate.mjs` | 校验字段、枚举、id 唯一、计数、色板、关系引用与方向、回链、图片存在与大小写、`ui` 令牌白名单与格式、`grammar` 语法族键名 |
| `node tools/validate.mjs --strict` | 警告也视为失败，用于发布前 |
| `node tools/fetch-images.mjs` | 按清单抓取缺失图片，自动写入作者、许可与源链接 |
| `node tools/fetch-images.mjs --id=x --force` | 重抓单条（保留其他条目的授权元数据） |
| `node tools/fetch-images.mjs --meta-only` | 不下载，只按清单重建 `images.js` / `credits.json` |
| `node tools/gen-image-manifest.mjs` | 依据数据重建抓图清单初稿（会保留已有 `file` 指定） |
| `node tools/contact-sheet.mjs` | 生成审图板，逐格核对图片内容与授权 |
| `node tools/fix-backlinks.mjs` | 列出缺回链的关系；`--write` 自动补逆关系 |
| `node tools/fix-relation-direction.mjs` | 校正与年代矛盾的 `origin`/`influence` 方向 |
| `node tools/stats.mjs` | 打印类别、地区、媒介、年代分布与图片来源统计 |
| `npm run check` | 校验 + 覆盖率统计 |

图片抓取按 **Cleveland（CC0）→ Met（Open Access）→ Openverse（CC0/PD）→ Wikimedia Commons** 的顺序回退，只接受 CC0 / Public Domain / CC BY 系列，并过滤尺寸过小与非图像资源。抓取受馆藏接口限流影响，可重复运行，已完成的条目会跳过。自动检索不理想时，可在清单里用 `file` 指定确切文件，或用 `cle` / `met` / `ov` 覆盖检索词，再用 `sources` 限定来源顺序（如 `sources: ["ov","commons"]`）。

## 已知边界

- **覆盖不均**：欧洲条目仍偏多（109/217，按多值地区计），这是艺术史书写与可授权图像共同造成的结果。第二版已补入莫切、特奥蒂瓦坎、萨珊、科普特、乐烧、景泰蓝、民艺与孟加拉画派；下一批优先补毛利 kowhaiwhai、东南亚古典、西非宫廷艺术、漆艺与拉美现代主义，清单见 `#/about`。
- **当代与数字风格多用程序样张**：这些风格的原作多在现代版权期内，样张展示视觉语法而非历史原作，卡片与详情均标注。
- **设计语言按 19 族归类，逐条风格在同一套骨架上做签名**：19 族共享组件规则与动效配方；条目差异来自十个哈希变体 + 五个语义签名（标题气质 / 母题符号 / 线条气质 / 表面质感 / 动势，由 `traits` 与关键词提炼）。它表达「这类视觉语言做成前端会怎样」，不是为 217 条逐一手工画一套界面，也不代表该风格在历史上的真实用法；语法族由数据推断，个别条目可用 `grammar` 修正。
- **AI 友好度是启发式判断线**：分数来自五个可观察维度的固定权重，不是模型能力评测，返工区间也不是统计测量；跨模型、跨提示词会有很大差异，只用来决定「先备好参考图还是直接手写」这一件事。CSS 漂移比对是令牌级静态检查，抓不到布局错位、错字与视觉层级问题，仍需浏览器截图叠图与人工复核。
- **关系是编辑判断**：同一对风格在不同艺术史写法里可能被描述成不同关系，本站给一种可核查的说法，不声称唯一。
- **收藏与笔记只在本机**：存 `localStorage`，换浏览器或清缓存会丢；可用收藏页的导出功能备份为 JSON。

## 技术约束（改代码前先读）

- 不使用 ES module、`fetch`、Web Worker：`file://` 下会被 CORS 拦住，数据以 `window.ART_ATLAS` 分片挂载。
- `index.html` 里的脚本顺序必须与 `data/manifest.js` 一致，`data.js` 依赖全部 `styles` 就绪；`specimen.js` / `a11y.js` / `motif.js` / `uilang.js` 都要排在 `uipreview.js` 之前（渲染时分别读取 `A.specimen`、`A.a11y.luminance`、`A.motif`、`A.uiLang`），且 `uilang.js` 在 `motif.js` 之后；`airisk.js` / `aihandoff.js` 依赖 `motif` / `uiLang` / `uiPreview` / `a11y`，因此排在 `uipreview.js` 之后、`views/ui.js` 之前。`theme.js` / `reveal.js` 只依赖 `core.js`，`spectrum.js` 依赖 `data.js`，三者都要排在 `app.js` 之前。
- 主题色不要在 JS 里写死 hex：inline style 用 `A.catVar(id)` / `A.relVar(id)`，canvas 用 `A.catHex(id, fallback)` / `A.relHex(id, fallback)`。新增类别或关系类型时，要同时在 `tokens.css` 的两套主题里补 `--c-*` / `--r-*`。
- 图片路径全小写 ASCII；Windows 文件系统不区分大小写，但部署到 Linux 会 404，校验器专门检查这一点。
- 关系图布局在画布像素坐标中完成，首屏 `scale = 1`，缩放与拖拽只改视图矩阵。
- `#/ui` 的五个标签由 `views/ui.js` 整块重绘 `innerHTML`，状态存 `A.state.ui` 并同步到 hash 的 `tab` / `s` / `layout` / `theme` / `device` / `motif` / `motion` 参数；新增交互统一在 `#view-ui` 上做事件委托，不要给动态生成的节点单独绑事件。皮肤与动效只作用于 `.uip-root` 内部，所有选择器都要以它为作用域，避免影响工作台自身。验收清单的勾选状态按条目 id 存 `localStorage`（键 `art-atlas-checklist-<id>`），不进路由。

## 文档

- `docs/CONTENT-PLAN.md`：名录、类别配额与收录标准（含第二版新增清单）。
- `docs/MAINTENANCE.md`：字段细则、界面工作台维护、主题与动效、条目级变体、图片授权流程、发布检查清单。
- [CONTRIBUTING.md](CONTRIBUTING.md)：十分钟提交第一个 PR。
- [CHANGELOG.md](CHANGELOG.md)：版本变更记录。

## 路线图

**内容**

- 补齐覆盖缺口：毛利 kowhaiwhai、东南亚古典、西非宫廷艺术、漆艺、拉美现代主义（清单见 `#/about`）
- 地区配额再平衡：当前欧洲条目偏多（109/217，按多值地区计）
- 关系数据第二轮校订：补充回链、校正与年代矛盾的方向

**产品**

- 收藏与笔记的跨设备同步（目前只能导出 JSON 手动迁移）
- 图谱的虚拟滚动（217 张卡片当前一次性渲染，FCP 约 650ms）
- 界面工作台导出真实可用的组件代码（当前是规则包与令牌）

**工程**

- GitHub Pages 自动部署（工作流已就绪，需在仓库设置里启用）
- 视觉回归测试（截图比对）接入 CI

想参与任何一项？先看 [CONTRIBUTING.md](CONTRIBUTING.md)，或直接开 issue 讨论方向。

## 许可

本项目由三部分组成，适用**不同**许可，详见 [LICENSES.md](LICENSES.md)：

| 部分 | 许可 | 使用要求 |
| --- | --- | --- |
| 代码（`index.html`、`assets/`、`tools/`、`docs/`） | MIT | 保留版权声明 |
| 数据与文案（`data/`） | CC BY 4.0 | 署名 + 附来源链接 |
| 图片（`assets/img/styles/`） | **逐条授权** | 查 `credits.json`；9 张 CC BY-SA 需署名且衍生作品沿用相同许可 |

## 致谢

- **图片**：Cleveland Museum of Art、The Metropolitan Museum of Art（Open Access）、Wikimedia Commons、Openverse 及其背后每一位摄影师与扫描员
- **设计灵感**：[pear.no](https://pear.no/) —— 「界面退成中性场，把色彩让给内容」
- **数据**：艺术史出版物、馆藏页面与展览图录，具体出处见各条目的 `sources` 字段
- **每一位贡献者**：见 [贡献者列表](https://github.com/messitecladillo-art/style-/graphs/contributors)
