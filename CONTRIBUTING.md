# 贡献指南

感谢你愿意为「艺格」花时间。这份指南的目标是让你**十分钟内能提交第一个 PR**。

## 30 秒上手

```bash
git clone https://github.com/messitecladillo-art/style-.git
cd style-

# 方式一：零安装，双击 index.html 即可（支持 file://）
# 方式二：起本地服务器（需要 Node 18+，无其他依赖）
npm run serve        # http://localhost:8765
```

**不需要 `npm install`** —— 本项目没有任何运行时依赖，工具脚本只用 Node 内置模块。

## 你可以贡献什么

| 类型 | 说明 | 门槛 |
| --- | --- | --- |
| **修条目** | 改正年代、地区、摘要、关系、错别字 | 最低，浏览器里就能核对 |
| **加条目** | 补一条尚未收录的风格 | 中，需要查证 + 配图 |
| **改代码** | 修 bug、加功能、优化体验 | 中高，先读技术约束 |
| **报告问题** | 发现数据错误、界面 bug、授权问题 | 无门槛，开 issue 即可 |

当前最需要的补充方向见 `#/about` 页与 `docs/CONTENT-PLAN.md` 的「下一批优先」。

## 提交前必跑

```bash
npm run validate          # 数据校验，错误必须清零
npm run validate:strict   # 发布级：警告也算失败
npm test                  # 全套校验（数据 + 语法 + 唯一性）
```

`npm test` 包含数据校验、全量 JS 语法检查、CSS 括号配对、217 条变体指纹唯一性。**PR 里请附上 `npm test` 的输出**。

## 修一条风格

1. 在 `data/styles/<类别分片>.js` 里找到该条目
2. 改正字段
3. `npm run validate` 确认没引入新错误
4. 提交，说明**依据**（哪本书、哪个馆藏页面、哪篇论文）

> 数据错误比数据缺失更麻烦 —— 请在 PR 描述里写清来源，我们无法逐条复核艺术史判断。

## 加一条风格

完整 8 步见 [README「新增一条风格」](README.md#新增一条风格8-步)，这里是字段硬要求（`npm run validate` 会逐条检查）：

| 字段 | 要求 |
| --- | --- |
| `id` | 小写 ASCII slug，连字符分隔，全局唯一 |
| `name.zh` / `name.en` | 必填，中文名不可重复 |
| `category` | 必须是 `data/taxonomy.js` 里已定义的 11 个类别之一 |
| `period.start` | 整数（负数表示公元前）；`end` 为整数或 `null`（延续至今） |
| `period.precision` | `year` / `decade` / `century` / `circa` |
| `regions` / `media` / `themes` | 至少各 1 个，值必须在 taxonomy 里存在 |
| `summary` | ≤ 42 字，一句话 |
| `description` | ≥ 85 字（不足会警告） |
| `traits` | 4–6 条可观察特征 |
| `palette` | **恰好 5 色**，格式 `#rrggbb` 小写 |
| `relations` | 至少 2 条；`origin` 指向更早、`influence` 指向更晚；不能指向自身 |

写完后：

```bash
node tools/fetch-images.mjs --id=<新id>   # 抓图并写入授权元数据
node tools/contact-sheet.mjs              # 生成审图板，人工核对图片内容
npm run validate
```

## 图片授权底线（不可协商）

- 只接受 **CC0 / Public Domain / CC BY 系列**
- 授权信息由 `fetch-images.mjs` 自动写入 `data/images.js` 与 `assets/img/credits.json`，**不要手改**
- 抓不到合适图片时，把 `preview.kind` 改成 `"svg"` 用程序样张代替，**不要**用来源不明的图
- 详见 [LICENSES.md](LICENSES.md)

## 改代码

改之前请先读 [README「技术约束」](README.md#技术约束改代码前先读)。几条最容易踩的：

- **零构建、零外链、零运行时依赖**。不要引入框架、打包器或 CDN 资源
- **保持 `file://` 可用**。不发起 `fetch`，不用 ES Module，所有脚本是经典脚本
- **脚本顺序敏感**：`index.html` 里的 `<script>` 顺序必须与 `data/manifest.js` 一致
- **动态内容必须转义**：所有插值走 `A.util.esc`
- **主题色不要写死 hex**：inline style 用 `A.catVar(id)`，canvas 用 `A.catHex(id, fallback)`
- **新增 CSS 颜色先加令牌**到 `tokens.css` 的两套主题，不要在组件里写死

本地跑浏览器冒烟测试（可选，需要 Chrome）：

```bash
cd .preview && npm i playwright-core && cd ..
node .preview/smoke-aihandoff.cjs   # 28 项功能回归
node .preview/verify-theme.cjs      # 11 项主题
node .preview/verify-motion.cjs     # 13 项动效
```

> `.preview/` 已被 `.gitignore` 忽略。**注意**：`npm i` 会向上找 `package.json`，在 `.preview/` 里执行也会装到项目根并污染被跟踪的 `package.json` —— 装完请确认 `git status` 干净。

## 提交信息规范

用 [Conventional Commits](https://www.conventionalcommits.org/zh-hans/)：

```
feat: 新增 X 风格条目
fix: 修正 Y 的年代（依据：…）
docs: 补充 Z 的字段说明
style: 调整卡片悬停动效
refactor: 抽出主题色取值工具
test: 增加变体唯一性校验
chore: 更新 CHANGELOG
```

数据改动请在正文写依据：

```
fix: 修正景泰蓝的起始年代

原写 14 世纪，据《中国珐琅器收藏鉴赏全集》与故宫博物院藏品页，
掐丝珐琅工艺在元末明初传入，明宣德年间（1426–1435）成熟。
改为 start: 1388, precision: circa。
```

## PR 检查清单

- [ ] `npm test` 通过（贴出输出）
- [ ] 数据改动写明了依据
- [ ] 图片授权信息完整（`credits.json` 有对应条目）
- [ ] 没有引入运行时依赖或外部资源
- [ ] `file://` 直接打开正常，控制台无报错
- [ ] 深浅两套主题都看过（改了样式的话）
- [ ] 更新了 `data/version.js`（新增条目或功能时）

## 行为准则

参与本项目即表示同意遵守 [行为准则](CODE_OF_CONDUCT.md)。

## 有问题？

- 数据/艺术史判断有争议 → 开 issue 讨论，别直接改
- 不确定字段怎么填 → 看 `data/_template.js` 与 `docs/MAINTENANCE.md`
- 界面 bug → 附截图与浏览器版本
- 安全问题 → **不要开公开 issue**，见 [SECURITY.md](SECURITY.md)
