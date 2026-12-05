/* 艺格 · 唯一词表
   数据文件只允许引用这里的 id；显示名、排序、颜色都由本文件决定。 */

window.ART_ATLAS = window.ART_ATLAS || { styles: [] };

window.ART_ATLAS_TAXONOMY = {
  version: "1.0.0",

  categories: [
    { id: "ancient", index: "01", label: "古代与源流", labelEn: "Ancient & Root Traditions", color: "#8a6a45",
      blurb: "从史前图像到前现代文明，以及延续至今的源头性视觉传统。" },
    { id: "sacred", index: "02", label: "宗教与仪式", labelEn: "Sacred & Ritual", color: "#6e5a7a",
      blurb: "为信仰、仪轨与手抄本服务的图像体系，规范往往先于个人表达。" },
    { id: "painting", index: "03", label: "绘画与版画", labelEn: "Painting & Print", color: "#2e4a62",
      blurb: "从文艺复兴到 19 世纪的绘画谱系，含东亚与南亚的独立传统。" },
    { id: "modern", index: "04", label: "现代主义", labelEn: "Modernism", color: "#b23a2c",
      blurb: "1900–1945：拆解透视、解放色彩、把艺术推向设计与工业。" },
    { id: "contemporary", index: "05", label: "战后与当代", labelEn: "Postwar & Contemporary", color: "#7a6a3a",
      blurb: "1945 年后：媒介扩展、观念优先、全球与在地同时发生。" },
    { id: "design", index: "06", label: "设计与视觉传达", labelEn: "Design & Visual Communication", color: "#3f6b5a",
      blurb: "海报、字体、界面与品牌：把视觉语言变成可复制的系统。" },
    { id: "architecture", index: "07", label: "建筑与空间", labelEn: "Architecture & Space", color: "#6b6257",
      blurb: "结构、材料与身体经验，以及园林这类组织空间的方式。" },
    { id: "photo-film", index: "08", label: "摄影与电影", labelEn: "Photography & Film", color: "#4a4a4a",
      blurb: "机器之眼的百年争论：记录、造境、类型与运动。" },
    { id: "craft", index: "09", label: "工艺与纺织", labelEn: "Craft & Textile", color: "#9a5b3f",
      blurb: "陶瓷、织物、壁画与器物：图案、材料与跨文化交流的载体。" },
    { id: "digital", index: "10", label: "数字与网络", labelEn: "Digital & Networked", color: "#3c5f7a",
      blurb: "从浏览器到算法：屏幕、代码与互联网自身成为风格来源。" },
    { id: "school", index: "11", label: "画派与团体", labelEn: "Schools & Groups", color: "#8c4a5f",
      blurb: "以师承、地域或宣言组织起来的创作群体：成员、传承与共同主张优先于个人风格。" }
  ],

  eras: [
    { id: "prehistoric", label: "史前", labelEn: "Prehistoric", start: -40000, end: -3000 },
    { id: "ancient", label: "古代", labelEn: "Ancient", start: -3000, end: 500 },
    { id: "medieval", label: "中世纪", labelEn: "Medieval", start: 500, end: 1400 },
    { id: "renaissance", label: "文艺复兴", labelEn: "Renaissance", start: 1400, end: 1600 },
    { id: "baroque", label: "巴洛克与启蒙", labelEn: "Baroque & Enlightenment", start: 1600, end: 1800 },
    { id: "nineteenth", label: "19 世纪", labelEn: "19th Century", start: 1800, end: 1900 },
    { id: "early20", label: "20 世纪前期", labelEn: "Early 20th Century", start: 1900, end: 1945 },
    { id: "postwar", label: "战后", labelEn: "Postwar", start: 1945, end: 1980 },
    { id: "late20", label: "世纪末", labelEn: "Late 20th Century", start: 1980, end: 2000 },
    { id: "contemporary", label: "当代", labelEn: "Contemporary", start: 2000, end: 2030 }
  ],

  regions: [
    { id: "east-asia", label: "东亚", labelEn: "East Asia" },
    { id: "south-asia", label: "南亚", labelEn: "South Asia" },
    { id: "southeast-asia", label: "东南亚", labelEn: "Southeast Asia" },
    { id: "west-central-asia", label: "西亚与中亚", labelEn: "West & Central Asia" },
    { id: "africa", label: "非洲", labelEn: "Africa" },
    { id: "europe", label: "欧洲", labelEn: "Europe" },
    { id: "north-america", label: "北美", labelEn: "North America" },
    { id: "latin-america", label: "拉丁美洲", labelEn: "Latin America" },
    { id: "oceania", label: "大洋洲", labelEn: "Oceania" },
    { id: "global", label: "跨地域 / 全球", labelEn: "Transregional / Global" }
  ],

  media: [
    { id: "painting", label: "绘画" },
    { id: "print", label: "版画 / 印刷" },
    { id: "drawing", label: "素描 / 手稿" },
    { id: "collage", label: "拼贴" },
    { id: "mural", label: "壁画" },
    { id: "text", label: "文本 / 观念" },
    { id: "urban", label: "城市 / 规划" },
    { id: "sculpture", label: "雕塑" },
    { id: "architecture", label: "建筑" },
    { id: "graphic", label: "平面设计" },
    { id: "typography", label: "字体" },
    { id: "photography", label: "摄影" },
    { id: "film", label: "电影 / 影像" },
    { id: "ceramics", label: "陶瓷" },
    { id: "textile", label: "纺织 / 服饰" },
    { id: "metalwork", label: "金属 / 珠宝" },
    { id: "glass", label: "玻璃" },
    { id: "furniture", label: "家具 / 产品" },
    { id: "installation", label: "装置" },
    { id: "performance", label: "行为 / 表演" },
    { id: "digital", label: "数字 / 交互" },
    { id: "illustration", label: "漫画 / 插画" },
    { id: "manuscript", label: "手抄本 / 书籍" },
    { id: "garden", label: "园林 / 景观" }
  ],

  themes: [
    { id: "religion", label: "宗教" },
    { id: "myth", label: "神话" },
    { id: "portrait", label: "肖像" },
    { id: "landscape", label: "风景" },
    { id: "still-life", label: "静物" },
    { id: "genre", label: "风俗 / 日常" },
    { id: "politics", label: "战争 / 政治" },
    { id: "body", label: "身体" },
    { id: "abstraction", label: "抽象" },
    { id: "ornament", label: "装饰 / 纹样" },
    { id: "nature", label: "自然 / 生态" },
    { id: "city", label: "城市 / 工业" },
    { id: "dream", label: "梦境 / 潜意识" },
    { id: "technology", label: "科技 / 未来" },
    { id: "identity", label: "身份 / 性别" },
    { id: "text", label: "文字 / 书法" },
    { id: "history", label: "历史" },
    { id: "light", label: "光" }
  ],

  relationTypes: [
    { id: "origin", label: "源自", color: "#8a6a45" },
    { id: "influence", label: "影响", color: "#b23a2c" },
    { id: "reaction", label: "回应", color: "#2e4a62" },
    { id: "parallel", label: "并行", color: "#3f6b5a" },
    { id: "branch", label: "分支", color: "#6e5a7a" }
  ],

  precision: ["year", "decade", "century", "circa"]
};

/* 便捷索引，运行时由 data.js 使用 */
window.ART_ATLAS_TAXONOMY.index = (function () {
  var t = window.ART_ATLAS_TAXONOMY;
  var out = { category: {}, era: {}, region: {}, medium: {}, theme: {}, relation: {} };
  t.categories.forEach(function (x) { out.category[x.id] = x; });
  t.eras.forEach(function (x) { out.era[x.id] = x; });
  t.regions.forEach(function (x) { out.region[x.id] = x; });
  t.media.forEach(function (x) { out.medium[x.id] = x; });
  t.themes.forEach(function (x) { out.theme[x.id] = x; });
  t.relationTypes.forEach(function (x) { out.relation[x.id] = x; });
  return out;
})();
