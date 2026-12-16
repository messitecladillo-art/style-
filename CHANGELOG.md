# 变更日志

本文件记录所有值得注意的变更。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.1.0] - 2026-12-17

### 新增

- **案例视图 `#/cases`**：收录 16 个国内外优秀网站的前端设计案例（国外 8：Stripe、Linear、Vercel、Apple、Airbnb、Figma、Notion、GitHub；国内 8：微信、支付宝、飞书、哔哩哔哩、小红书、网易云音乐、Ant Design、TDesign）
  - 每条含：一句话定位、代表色板、**五维设计拆解**（色彩 / 排版 / 布局 / 动效 / 标志性细节）、三条可借鉴要点、关联风格
  - 地区与分类筛选、卡片网格、点击打开详情 dialog
  - 关联风格可跳回图谱；图谱风格详情抽屉反向显示「真实案例」，可从抽屉跳回案例并直接打开对应详情（`#/cases?case=<id>`）
  - 数据在 `data/cases.js`，独立于 217 条风格（不污染计数与变体校验）
- `npm test` 新增第 8 项：校验案例数据的 id 唯一、地区 / 分类合法、色板 5 色、`styleRefs` 指向真实存在的风格、五维分析齐全、三条可借鉴要点
- 免责说明：色板为编辑取样非官方规范；分析为编辑视角，网站改版后观察可能过时

### 变更

- 导航新增「案例」入口

## [1.0.0] - 2026-12-17

### 新增

- **风格适配（`#/adapt`）**：把一条风格用到用户自己的网站上，不是机械照搬
  - `adapt-analyze.js`：本机解析用户的 HTML / CSS，产出结构（地标、标题层级、交互元素、密度、页面类型推断）、现有设计（CSS 变量、颜色语义角色推测、字体、圆角、阴影、间距）、约束（固定定位、现有动效、`!important`、框架指纹、断点、对比度）
  - `adapt-match.js`：把风格拆成「精神」与「手法」，逐项判断能否安全落地，产出应用 / 待定 / 克制三级决策，**每条都带依据**（引用用户网站的具体发现）；按页面类型调整力度（落地页 1.0 → 应用界面 0.4）
  - `adapt-generate.js`：生成可逆的 CSS 覆盖层 —— 不改 HTML、只改视觉属性不改布局属性、对比度强制 AA（沿 OKLab 调到刚好达标）
  - 视图：粘贴 / 上传 / 三个内置示例，分析报告、策略说明、iframe 沙箱前后对比（原始 / 适配后 / 并排）、下载 CSS、复制 CSS、导出给 AI 的指令
  - 选项：保留原字体、保留品牌强调色、启用阴影、调整行高

### 修复

- 表格适配时加了 `border` 导致宽高各多 2px —— 改为只改颜色不加外框
- 次要文字被对比度校准推成纯黑 —— 二分搜索方向错了，改为收敛到「刚好达标且最接近原色」
- `font` 被判为必用后用户无法选择保留原字体 —— 新增 `keepFont` 开关，并给出「替换字体会改变文本宽度」的风险提示

### 验证

适配前后 8 个关键元素的位置与尺寸完全不变，元素数量不变，无横向溢出；四类网站结构（落地页 / 文档 / 应用 / 表单）页面类型推断全对；配色角色识别准确（含品牌强调色）。

## [0.9.0] - 2026-12-17

### 新增

- **快捷键面板**：按 `?` 打开，列出全部快捷键与用途；顶栏加帮助入口
- **首次访问引导**：三步说明（搜索筛选 / 五标签工作台 / 收藏对比），`localStorage` 记住不再打扰
- **分享链接**：详情抽屉与筛选结果可一键复制链接（URL 已含完整状态）
- **打印样式**：详情与校订表可打印，自动隐藏导航、筛选与交互控件
- **图片加载兜底**：失败时显示样式化占位而非破图
- **零依赖本地服务器** `tools/serve.mjs`，`npm run serve` 不再依赖 python
- **分层许可**：代码 MIT、数据与文案 CC BY 4.0、图片逐条授权，见 `LICENSES.md`
- **开源协作设施**：`CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md`、`CHANGELOG.md`、`.editorconfig`
- **GitHub 模板与 CI**：issue 模板（bug / 条目勘误 / 功能建议）、PR 模板、CI 工作流
- **`npm test`**：一键跑数据校验 + JS 语法 + CSS 配对 + 217 条变体唯一性

### 变更

- `package.json` 版本号与 `data/version.js` 同步到 0.9.0，补齐 license / repository / engines
- README 重构为「快速开始 → 使用指南 → 核心功能 → 结构 → 路线图」顺序

## [0.8.0] - 2026-12-06

### 新增

- **条目级设计变体**：按条目 id 派生十个维度（骨架、按钮、卡片、标题、密度、主视觉、装饰位置、图表、导航、统计块），组合数 115 万，217 条指纹互不相同
- 图表柱数与高度由独立哈希决定，217 条数据签名无重复
- AI 交接规则包新增「条目级变体」一节，`CLAUDE.md` 与 Cursor 规则都带上

### 修复

- **哈希缺陷**：`seedOf` 用普通乘法，超过 2^53 后丢失低位精度，取模严重偏斜 —— `card` 的 `bare`、`decor` 的 `br`、`title` 的 `wide` 从未出现过。改用 `Math.imul` + murmur3 雪崩终结器
- **图表数据碰撞**：`wave` 模式相位只有 7 种、振幅固定，54 条共用 35 种组合。补相位、振幅、频率三个自由度后归零
- `media: round` 主视觉塌陷（`aspect-ratio` + `height:auto` 遇绝对定位内容）

## [0.7.0] - 2026-12-06

### 新增

- **双主题**：暗场展厅（默认）/ 暖纸档案，`<head>` 同步初始化防首屏闪烁
- **风格光谱**：canvas 把 217 条色板铺成缓慢流动的色带，贴在首屏底部
- **滚动揭示**：IntersectionObserver 错峰入场，滚到底有兜底
- 主题色工具：`A.catVar` / `A.catHex` / `A.relVar` / `A.relHex` / `A.invalidateTheme`

### 变更

- 排版改为极端字号对比：首屏标题 `clamp(46px, min(7.6vw, 10vh), 136px)`，标签 9–11px 等宽 + `.2em` 字距
- 页边距改视口比例 `--gutter: 5.3vw`，容器 1680px
- 类别色、关系色、状态色全部改为跟随主题的 CSS 变量

### 修复

- 窄屏滚动引导压住搜索框
- 分段控件与工具栏激活态在深色下变成刺眼的白底黑字
- 两套主题的 `--ink-3` 都校到 WCAG AA（浅 `#6f6a61` / 深 `#8b867c`）

## [0.6.0] - 2026-11-22

### 新增

- 第五标签「AI 交接」：AI 生成友好度 / 返工风险评分、Design intent 与反同质化禁令、10 类状态矩阵、可勾选验收清单、7 份规则包、CSS 回贴漂移比对
- 详情抽屉显示风险徽章

## [0.5.0] - 2026-11-21

### 新增

- 设计语言层：19 族组件形态 × 4 个页面仪式 × 19 套动效配方，条目级稳定种子，两个独立开关与重放

## [0.4.0] - 2026-11-21

### 新增

- 视觉证据（馆藏原作 / 程序样张 / 平台迷你网站）
- 19 类视觉语法（纹理、母题、版式、框形）

## [0.3.0] - 2026-11-21

### 新增

- 四标签工作台：WCAG 审计、OKLab 色阶、CSS / SCSS / Tailwind / W3C 导出、组件画廊、并排对比

## [0.2.0] - 2026-11-21

### 新增

- 条目扩充至 217 条，拆分为 11 个类别分片
- 首页统计改为动态计算

## [0.1.0] - 2026-11-21

### 新增

- 初版：世界艺术风格图谱，含图谱、时间轴、谱系、收藏、关于五个视图

[1.0.0]: https://github.com/messitecladillo-art/style-/releases/tag/v1.0.0
[0.9.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.9.0
[0.8.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.8.0
[0.7.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.7.0
[0.6.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.6.0
[0.5.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.5.0
[0.4.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.4.0
[0.3.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.3.0
[0.2.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.2.0
[0.1.0]: https://github.com/messitecladillo-art/style-/releases/tag/v0.1.0
