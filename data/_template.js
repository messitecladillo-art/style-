/* 条目模板 —— 不参与加载，仅供复制。
   字段顺序固定，便于横向比对与审阅。
   复制后：删掉注释、填满字段、把 id 加入对应分片，再运行 node tools/validate.mjs --strict */

window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push({
  id: "example-style",                       // 小写 ASCII slug，全站唯一
  name: {
    zh: "示例风格",
    en: "Example Style",
    aliases: ["别名一", "别名二"]
  },
  category: "painting",                      // taxonomy.categories 的 id
  period: {
    start: 1900,                             // 整数，公元前用负数
    end: 1950,                               // 持续至今用 null
    label: "20 世纪上半叶",                   // 人读的年代标签
    precision: "year"                        // year | decade | century | circa
  },
  regions: ["europe"],                       // taxonomy.regions 的 id，可多值
  origin: "法国 · 巴黎",                      // 更具体的地点/文化，用于展示
  media: ["painting", "print"],              // taxonomy.media 的 id
  themes: ["abstraction", "city"],           // taxonomy.themes 的 id
  summary: "一句话说清它是什么，以及最识别性的视觉机制。不超过 42 字。",
  description: "120–200 字。交代历史条件、媒介条件、视觉选择及其后果；避免生平罗列与空泛形容。",
  traits: [
    "可观察的视觉规则一",
    "可观察的视觉规则二",
    "可观察的视觉规则三",
    "可观察的视觉规则四"
  ],
  palette: ["#111111", "#222222", "#333333", "#444444", "#555555"], // 恰好 5 个 #rrggbb
  artists: ["艺术家甲", "艺术家乙"],
  works: [
    { title: "代表作品一", year: "1920" },
    { title: "代表作品二", year: "1925" }
  ],
  relations: [
    { target: "another-style-id", type: "influenced" }, // origin | influence | reaction | parallel | branch
    { target: "another-style-id", type: "parallel" }
  ],
  preview: {
    kind: "image",                           // image | svg | web
    src: "assets/img/styles/example-style.jpg",
    alt: "作品名，作者，年份",
    credit: "作者 / 许可 / via Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:..."
    // 或者：
    // kind: "svg", recipe: "bauhaus", seed: 1919, caption: "程序生成样张 · 非历史原作"
    // kind: "web", recipe: "swiss", seed: 1957, caption: "程序生成样张 · 非历史原作"
  },
  sources: [
    { label: "机构 · 词条名", url: "https://..." }
  ],
  keywords: ["中文关键词", "english keyword"],
  // 可选：平台设计生态的真实令牌覆盖（键名与格式见 README「界面工作台」）
  // ui: { bg: "#f5f5f7", accent: "#0071e3", radius: "14px", font: "…", shadow: "0 6px 28px #0000001a" },
  // 可选：显式指定视觉语法族（留空由 motif.js 推断）；它同时决定组件形态与动效配方
  // 键名白名单见 docs/MAINTENANCE.md，由 validate.mjs 校验
  // grammar: "classical",
  updated: "2026-11"
});
