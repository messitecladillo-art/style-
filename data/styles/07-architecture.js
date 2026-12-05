window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "beaux-arts",
  name: { zh: "布杂艺术", en: "Beaux-Arts", aliases: ["学院派建筑", "École des Beaux-Arts"] },
  category: "architecture",
  period: { start: 1860, end: 1930, label: "19 世纪—20 世纪初", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "法国 · 巴黎",
  media: ["architecture", "sculpture", "graphic"],
  themes: ["city", "politics", "ornament"],
  summary: "以古典轴线、对称体量与丰富装饰，把学院派建筑变成城市权力的布景。",
  description: "布杂艺术源自巴黎美术学院的教学体系：先定轴线与体量，再叠加古典柱式、雕塑、穹顶与繁复装饰，平面强调仪式性的行进序列。它服务歌剧院、博物馆、火车站与政府大楼，把城市变成可阅读的权力布景；也因其折衷与装饰，成为现代主义攻击的对象。",
  traits: ["对称轴线与仪式序列", "古典柱式与穹顶", "丰富雕塑与装饰", "宏大体量与城市尺度", "折衷的历史引用"],
  palette: ["#e8ddc8", "#c9a227", "#8a6a45", "#1f3a5f", "#3a2b25"],
  artists: ["查尔斯·加尼叶", "理查德·莫里斯·亨特"],
  works: [
    { title: "巴黎歌剧院", year: "1861–75" },
    { title: "纽约公共图书馆", year: "1911" },
    { title: "荣军院穹顶", year: "17–19 世纪" }
  ],
  relations: [
    { target: "neoclassicism", type: "origin" },
    { target: "art-nouveau", type: "reaction" },
    { target: "postmodern-architecture", type: "influence" },
    { target: "academism", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/beaux-arts.jpg", alt: "巴黎歌剧院立面", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Palais_Garnier" },
  sources: [
    { label: "Britannica · Beaux-Arts style", url: "https://www.britannica.com/art/Beaux-Arts-style" },
    { label: "The Met · Beaux-Arts", url: "https://www.metmuseum.org/toah/hd/beax/hd_beax.htm" }
  ],
  keywords: ["布杂", "学院派", "巴黎歌剧院", "古典", "beaux-arts"],
  updated: "2026-11"
},
{
  id: "international-style",
  name: { zh: "国际风格", en: "International Style", aliases: ["现代主义建筑", "International Style"] },
  category: "architecture",
  period: { start: 1920, end: 1970, label: "20 世纪", precision: "decade" },
  regions: ["europe", "north-america", "global"],
  origin: "欧洲 · 德绍、巴黎，美国 · 纽约",
  media: ["architecture", "furniture", "graphic"],
  themes: ["city", "technology", "abstraction"],
  summary: "以白色方盒、平屋顶、带形窗与架空底层，把现代主义变成全球建筑语法。",
  description: "国际风格把现代主义的空间理想标准化：白色抹灰、平屋顶、带形窗、架空底层与自由平面，装饰被彻底取消，结构逻辑外显。它从欧洲传到美国，成为企业总部、住宅与公共建筑的通用语言；也因忽视地方气候与身体经验而遭到后现代与地域主义的反击。",
  traits: ["白色方盒与平屋顶", "带形窗与自由平面", "架空底层", "装饰取消", "结构逻辑外显"],
  palette: ["#f5f1e8", "#8a8174", "#1f4f8b", "#3f6b5a", "#1b1b1b"],
  artists: ["勒·柯布西耶", "密斯·凡·德·罗", "瓦尔特·格罗皮乌斯"],
  works: [
    { title: "萨伏伊别墅", year: "1929" },
    { title: "西格拉姆大厦", year: "1958" },
    { title: "包豪斯德绍校舍", year: "1926" }
  ],
  relations: [
    { target: "bauhaus", type: "origin" },
    { target: "de-stijl", type: "influence" },
    { target: "brutalism", type: "reaction" },
    { target: "purism", type: "origin" },
    { target: "metabolism", type: "influence" },
    { target: "postmodern-architecture", type: "influence" },
    { target: "high-tech", type: "influence" },
    { target: "critical-regionalism", type: "influence" },
    { target: "organic-architecture", type: "origin" },
    { target: "carbon-design", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/international-style.jpg", alt: "萨伏伊别墅", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Villa_Savoye" },
  sources: [
    { label: "MoMA · International Style", url: "https://www.moma.org/collection/terms/international-style" },
    { label: "Britannica · International Style", url: "https://www.britannica.com/art/International-Style-architecture" }
  ],
  keywords: ["国际风格", "现代建筑", "柯布西耶", "密斯", "international style"],
  updated: "2026-11"
},
{
  id: "brutalism",
  name: { zh: "粗野主义", en: "Brutalism", aliases: ["蛮石主义", "Béton brut"] },
  category: "architecture",
  period: { start: 1950, end: 1980, label: "战后", precision: "decade" },
  regions: ["europe", "north-america", "global"],
  origin: "英国 · 伦敦",
  media: ["architecture", "sculpture"],
  themes: ["city", "politics", "technology"],
  summary: "以裸露混凝土、巨大体量与结构表达，呈现不加修饰的公共性。",
  description: "粗野主义把混凝土的模板痕迹、结构重量与设备管道直接暴露，体量巨大、几何清晰、阴影深重。它服务大学、市政厅、住宅与美术馆，带有强烈的公共理想；也因冷峻、难维护与尺度压迫而饱受争议，近年又被重新评价与保护。",
  traits: ["裸露混凝土与模板痕", "巨大体量与深阴影", "结构/设备外露", "几何清晰", "公共建筑"],
  palette: ["#8a8174", "#5c554a", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["艾莉森·史密森", "彼得·史密森", "保罗·鲁道夫"],
  works: [
    { title: "巴比肯住宅", year: "1965–76" },
    { title: "耶鲁建筑系馆", year: "1963" },
    { title: "波士顿市政厅", year: "1968" }
  ],
  relations: [
    { target: "international-style", type: "reaction" },
    { target: "metabolism", type: "parallel" },
    { target: "deconstructivism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/brutalism.jpg", alt: "巴比肯住宅的混凝土体量", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Barbican_Estate" },
  sources: [
    { label: "Britannica · Brutalism", url: "https://www.britannica.com/art/Brutalism-architecture" },
    { label: "RIBA · Brutalism", url: "https://www.architecture.com/explore-architecture/brutalism" }
  ],
  keywords: ["粗野主义", "混凝土", "巴比肯", "brutalism", "beton brut"],
  updated: "2026-11"
},
{
  id: "metabolism",
  name: { zh: "新陈代谢派", en: "Metabolism", aliases: ["代谢派"] },
  category: "architecture",
  period: { start: 1960, end: 1975, label: "战后日本", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["architecture", "urban"],
  themes: ["city", "technology", "nature"],
  summary: "以巨型结构、模块单元与可生长性，把城市想象成会新陈代谢的有机体。",
  description: "新陈代谢派把城市看作会生长、替换与衰亡的有机体：巨型基础设施承载可插拔的胶囊单元，预制模块可以按家庭与时间更换。黑川纪章的中银胶囊塔、丹下健三的东京湾计划把这种生物隐喻变成建筑；它影响了高技派与参数化城市想象。",
  traits: ["巨型结构与模块单元", "可生长/可替换", "预制胶囊", "城市尺度", "生物隐喻"],
  palette: ["#8a8174", "#c8392b", "#1f4f8b", "#e8ddc8", "#1b1b1b"],
  artists: ["黑川纪章", "菊竹清训", "丹下健三"],
  works: [
    { title: "中银胶囊塔", year: "1972" },
    { title: "静冈新闻放送中心", year: "1967" },
    { title: "东京湾计划", year: "1960" }
  ],
  relations: [
    { target: "international-style", type: "origin" },
    { target: "high-tech", type: "parallel" },
    { target: "parametricism", type: "influence" },
    { target: "brutalism", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/metabolism.jpg", alt: "中银胶囊塔", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nakagin_Capsule_Tower" },
  sources: [
    { label: "MoMA · Metabolism", url: "https://www.moma.org/collection/terms/metabolism" },
    { label: "Britannica · Metabolism", url: "https://www.britannica.com/art/Metabolism-architecture" }
  ],
  keywords: ["新陈代谢", "黑川纪章", "胶囊塔", "日本", "metabolism"],
  updated: "2026-11"
},
{
  id: "postmodern-architecture",
  name: { zh: "后现代建筑", en: "Postmodern Architecture", aliases: ["后现代主义建筑"] },
  category: "architecture",
  period: { start: 1970, end: 1990, label: "1970—80 年代", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "美国、意大利、英国",
  media: ["architecture", "graphic", "furniture"],
  themes: ["city", "identity", "ornament", "politics"],
  summary: "以历史拼贴、色彩与反讽，打破现代主义的白色方盒。",
  description: "后现代建筑把历史符号、色彩、装饰与大众文化重新带回建筑：古典柱式被夸张、比例被扭曲、材料被拼贴，建筑开始“说话”与开玩笑。文丘里的《建筑的复杂性与矛盾性》为它提供理论，波特兰市政厅与母亲之家则把这种反讽变成可识别的形象。",
  traits: ["历史符号的拼贴", "色彩与装饰回潮", "夸张比例/反讽", "大众文化引用", "立面即符号"],
  palette: ["#e8b4c8", "#3f6b5a", "#c9a227", "#1f4f8b", "#e8ddc8"],
  artists: ["罗伯特·文丘里", "迈克尔·格雷夫斯", "汉斯·霍莱因"],
  works: [
    { title: "波特兰市政厅", year: "1982" },
    { title: "母亲之家", year: "1964" },
    { title: "奥地利旅行社", year: "1978" }
  ],
  relations: [
    { target: "international-style", type: "reaction" },
    { target: "beaux-arts", type: "origin" },
    { target: "deconstructivism", type: "influence" },
    { target: "anti-design", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/postmodern-architecture.jpg", alt: "波特兰市政厅", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Portland_Building" },
  sources: [
    { label: "Britannica · Postmodernism", url: "https://www.britannica.com/art/Postmodernism-architecture" },
    { label: "RIBA · Postmodernism", url: "https://www.architecture.com/explore-architecture/postmodernism" }
  ],
  keywords: ["后现代建筑", "文丘里", "格雷夫斯", "拼贴", "postmodern"],
  updated: "2026-11"
},
{
  id: "deconstructivism",
  name: { zh: "解构主义", en: "Deconstructivism", aliases: ["解构建筑"] },
  category: "architecture",
  period: { start: 1985, end: null, label: "1980 年代—今", precision: "decade" },
  regions: ["europe", "north-america", "global"],
  origin: "美国、英国、欧洲",
  media: ["architecture"],
  themes: ["city", "technology", "abstraction"],
  summary: "以碎裂、倾斜与非欧几何，把建筑的稳定感彻底拆开。",
  description: "解构主义把建筑从直角、重力与整体性中解放：体块被切开、倾斜、错位，曲面与碎片互相穿插，金属与玻璃反射出不稳定感。它受德里达哲学影响，但更像一场形式实验；毕尔巴鄂古根海姆与维特拉消防站把它变成全球地标。",
  traits: ["碎裂/倾斜体块", "非欧几何与曲面", "金属/玻璃反射", "不稳定感", "复杂结构"],
  palette: ["#8a8174", "#1f4f8b", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["扎哈·哈迪德", "弗兰克·盖里", "丹尼尔·里伯斯金"],
  works: [
    { title: "毕尔巴鄂古根海姆", year: "1997" },
    { title: "维特拉消防站", year: "1993" },
    { title: "柏林犹太博物馆", year: "1999" }
  ],
  relations: [
    { target: "postmodern-architecture", type: "origin" },
    { target: "brutalism", type: "origin" },
    { target: "parametricism", type: "influence" },
    { target: "expressionist-architecture", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/deconstructivism.jpg", alt: "毕尔巴鄂古根海姆", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Guggenheim_Bilbao" },
  sources: [
    { label: "MoMA · Deconstructivism", url: "https://www.moma.org/collection/terms/deconstructivism" },
    { label: "Britannica · Deconstructivism", url: "https://www.britannica.com/art/Deconstructivism" }
  ],
  keywords: ["解构", "盖里", "扎哈", "毕尔巴鄂", "deconstructivism"],
  updated: "2026-11"
},
{
  id: "high-tech",
  name: { zh: "高技派", en: "High-Tech Architecture", aliases: ["结构表现主义"] },
  category: "architecture",
  period: { start: 1970, end: 1990, label: "1970—80 年代", precision: "decade" },
  regions: ["europe"],
  origin: "英国 · 伦敦，法国 · 巴黎",
  media: ["architecture"],
  themes: ["technology", "city", "nature"],
  summary: "以暴露结构、管道与玻璃，把建筑变成可读的机器。",
  description: "高技派把结构与设备当作建筑的表情：钢架、桁架、管道、电梯与通风系统全部外露，玻璃幕墙让内部一览无余。蓬皮杜中心把“内脏”翻到外面，香港汇丰银行则用悬挂结构创造底层广场；它相信技术能解决复杂性与公共性。",
  traits: ["结构外露", "管道/设备可见", "玻璃与钢", "预制装配", "机器美学"],
  palette: ["#c8392b", "#1f4f8b", "#8a8174", "#e8ddc8", "#1b1b1b"],
  artists: ["诺曼·福斯特", "理查德·罗杰斯", "伦佐·皮亚诺"],
  works: [
    { title: "蓬皮杜中心", year: "1977" },
    { title: "香港汇丰银行", year: "1985" },
    { title: "劳埃德大厦", year: "1986" }
  ],
  relations: [
    { target: "metabolism", type: "parallel" },
    { target: "international-style", type: "origin" },
    { target: "parametricism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/high-tech.jpg", alt: "蓬皮杜中心外露的管道", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Centre_Pompidou" },
  sources: [
    { label: "RIBA · High-Tech", url: "https://www.architecture.com/explore-architecture/high-tech" },
    { label: "Britannica · High-Tech architecture", url: "https://www.britannica.com/art/High-Tech-architecture" }
  ],
  keywords: ["高技派", "蓬皮杜", "福斯特", "罗杰斯", "high-tech"],
  updated: "2026-11"
},
{
  id: "critical-regionalism",
  name: { zh: "批判地域主义", en: "Critical Regionalism", aliases: ["地域主义"] },
  category: "architecture",
  period: { start: 1980, end: null, label: "1980 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "全球 · 地方实践",
  media: ["architecture", "garden"],
  themes: ["nature", "identity", "city"],
  summary: "以现代技术回应地方气候、材料与身体经验，抵抗无地方性的全球化。",
  description: "批判地域主义既不复制传统符号，也不接受国际风格的通用方盒：它用现代技术回应地方气候、地形、材料与身体尺度，让建筑在“全球”与“在地”之间保持张力。西扎的波尔图、马库特的澳洲住宅与王澍的象山校区是不同路径的例子。",
  traits: ["地方材料与工艺", "气候与地形回应", "身体尺度与动线", "现代技术", "反普适方盒"],
  palette: ["#8a6a45", "#3f6b5a", "#e8ddc8", "#5c554a", "#c8392b"],
  artists: ["阿尔瓦罗·西扎", "格伦·马库特", "王澍"],
  works: [
    { title: "波尔图建筑学院", year: "1987–96" },
    { title: "马库特住宅", year: "1980s–90s" },
    { title: "中国美院象山校区", year: "2004–07" }
  ],
  relations: [
    { target: "international-style", type: "reaction" },
    { target: "jiangnan-garden", type: "origin" },
    { target: "parametricism", type: "reaction" },
    { target: "organic-architecture", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/critical-regionalism.jpg", alt: "王澍象山校区", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:China_Academy_of_Art_Xiangshan" },
  sources: [
    { label: "Britannica · Critical regionalism", url: "https://www.britannica.com/art/Critical-Regionalism" },
    { label: "RIBA · Regionalism", url: "https://www.architecture.com/explore-architecture/regionalism" }
  ],
  keywords: ["批判地域", "西扎", "马库特", "王澍", "regionalism"],
  updated: "2026-11"
},
{
  id: "parametricism",
  name: { zh: "参数化主义", en: "Parametricism", aliases: ["参数化设计"] },
  category: "architecture",
  period: { start: 2000, end: null, label: "2000 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "全球 · 算法设计",
  media: ["architecture", "digital"],
  themes: ["technology", "city", "nature"],
  summary: "以算法生成连续曲面与参数化结构，追求流动、差异与自适应。",
  description: "参数化主义用算法与参数控制建筑的曲面、结构与表皮：形体不再是先画后建，而是由一组规则生成，可以在保持连续性的同时产生局部差异。它依赖数字建模、结构优化与制造技术，把建筑推向流动、无缝与高复杂度，也带来造价与可读性的争论。",
  traits: ["算法生成曲面", "连续/无缝几何", "参数化结构", "局部差异", "数字制造"],
  palette: ["#3c5f7a", "#8a8174", "#e8ddc8", "#c9a227", "#1b1b1b"],
  artists: ["扎哈·哈迪德", "帕特里克·舒马赫"],
  works: [
    { title: "巴库盖达尔·阿利耶夫中心", year: "2012" },
    { title: "北京大兴机场", year: "2019" },
    { title: "银河 SOHO", year: "2012" }
  ],
  relations: [
    { target: "deconstructivism", type: "origin" },
    { target: "high-tech", type: "origin" },
    { target: "critical-regionalism", type: "reaction" },
    { target: "metabolism", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/parametricism.jpg", alt: "盖达尔·阿利耶夫中心", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Heydar_Aliyev_Center" },
  sources: [
    { label: "Zaha Hadid Architects · Parametricism", url: "https://www.zaha-hadid.com/design/parametricism/" },
    { label: "Britannica · Parametricism", url: "https://www.britannica.com/art/parametricism" }
  ],
  keywords: ["参数化", "扎哈", "算法", "曲面", "parametricism"],
  updated: "2026-11"
},
{
  id: "jiangnan-garden",
  name: { zh: "江南园林", en: "Jiangnan Garden", aliases: ["苏州园林", "文人园"] },
  category: "architecture",
  period: { start: 1500, end: 1900, label: "明清", precision: "century" },
  regions: ["east-asia"],
  origin: "中国 · 苏州、扬州、杭州",
  media: ["garden", "architecture", "painting"],
  themes: ["nature", "landscape", "text", "identity"],
  summary: "以叠山理水、借景与曲折动线，把有限庭院变成可游可居的山水。",
  description: "江南园林用墙、廊、桥、窗与水面组织视线：假山叠出峰峦，水面拉开纵深，漏窗与月门把远处景色框成画，动线故意曲折，让“步移景异”。它把山水画的空间经验搬进宅院，也把诗文、匾额与植物配置纳入同一套意义系统。",
  traits: ["叠山理水", "借景/对景/框景", "曲折动线", "漏窗/月门/廊桥", "诗画题名与植物寓意"],
  palette: ["#5c554a", "#3f6b5a", "#e8ddc8", "#8a6a45", "#1f4f8b"],
  artists: ["计成", "戈裕良"],
  works: [
    { title: "拙政园", year: "明—清" },
    { title: "留园", year: "明—清" },
    { title: "网师园", year: "清" }
  ],
  relations: [
    { target: "ink-wash", type: "origin" },
    { target: "zen-garden", type: "parallel" },
    { target: "critical-regionalism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/jiangnan-garden.jpg", alt: "苏州拙政园", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Humble_Administrators_Garden" },
  sources: [
    { label: "UNESCO · Classical Gardens of Suzhou", url: "https://whc.unesco.org/en/list/813/" },
    { label: "Britannica · Chinese garden", url: "https://www.britannica.com/art/Chinese-garden" }
  ],
  keywords: ["江南园林", "苏州", "拙政园", "借景", "garden"],
  updated: "2026-11"
},
{
  id: "zen-garden",
  name: { zh: "枯山水", en: "Zen Garden", aliases: ["karesansui", "日本石庭"] },
  category: "architecture",
  period: { start: 1400, end: null, label: "室町—今", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都",
  media: ["garden", "architecture"],
  themes: ["nature", "religion", "abstraction"],
  summary: "以白砂、置石与苔藓，用极少的元素组织观看与空。",
  description: "枯山水不用水，而用白砂耙出的纹路象征水，用置石与苔藓象征山与岛：元素极少，构图极克制，观看位置被建筑廊道固定。它服务禅寺的修行与观想，把“空”与“间”变成可经验的空间；龙安寺石庭是最著名的谜题。",
  traits: ["白砂耙纹", "置石与苔藓", "极少元素", "固定观看位置", "空与间"],
  palette: ["#e8ddc8", "#8a8174", "#3f6b5a", "#5c554a", "#1b1b1b"],
  artists: ["梦窗疏石", "重森三玲"],
  works: [
    { title: "龙安寺石庭", year: "15 世纪" },
    { title: "东福寺庭园", year: "1930s" },
    { title: "足立美术馆庭园", year: "1970s" }
  ],
  relations: [
    { target: "jiangnan-garden", type: "parallel" },
    { target: "ink-wash", type: "parallel" },
    { target: "minimalism", type: "influence" },
    { target: "raku", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/zen-garden.jpg", alt: "龙安寺石庭", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ryoan-ji_garden" },
  sources: [
    { label: "UNESCO · Historic Monuments of Kyoto", url: "https://whc.unesco.org/en/list/688/" },
    { label: "Britannica · Japanese garden", url: "https://www.britannica.com/art/Japanese-garden" }
  ],
  keywords: ["枯山水", "龙安寺", "禅", "石庭", "zen garden"],
  updated: "2026-11"
},
{
  id: "organic-architecture",
  name: { zh: "有机建筑", en: "Organic Architecture", aliases: ["草原学派"] },
  category: "architecture",
  period: { start: 1900, end: 1970, label: "20 世纪", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国 · 中西部",
  media: ["architecture"],
  themes: ["nature", "city", "genre"],
  summary: "让房子从场地里长出来：低伏的屋顶、流动的室内与本地材料。",
  description: "有机建筑主张建筑应与场地、气候与材料共同生长，而不是把几何体强加于地。赖特的草原住宅用低矮的长屋檐、连续的水平窗与中央壁炉把室内向景观推开；后来的流水别墅把悬挑的混凝土平台架在溪流上。空间是连续的，墙体可以消失，材料保留本来的质感。",
  traits: ["低伏的水平屋顶", "连续的开放平面", "与场地地形咬合", "本地材料的本色", "室内外互相渗透"],
  palette: ["#8a6a45", "#3f6b5a", "#c9a227", "#e8ddc8", "#5c554a"],
  artists: ["弗兰克·劳埃德·赖特", "阿尔瓦·阿尔托", "布鲁斯·戈夫"],
  works: [
    { title: "罗比住宅", year: "1909" },
    { title: "流水别墅", year: "1935–39" },
    { title: "古根海姆博物馆", year: "1959" }
  ],
  relations: [
    { target: "art-nouveau", type: "origin" },
    { target: "international-style", type: "reaction" },
    { target: "critical-regionalism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/organic-architecture.jpg", alt: "有机建筑的水平屋顶与场地关系", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Organic architecture", url: "https://www.britannica.com/art/organic-architecture" },
    { label: "Frank Lloyd Wright Foundation", url: "https://franklloydwright.org/" }
  ],
  keywords: ["有机建筑", "赖特", "草原学派", "流水别墅", "organic"],
  updated: "2026-11"
},
{
  id: "expressionist-architecture",
  name: { zh: "表现主义建筑", en: "Expressionist Architecture", aliases: ["德国表现主义建筑"] },
  category: "architecture",
  period: { start: 1910, end: 1930, label: "1910—1930", precision: "decade" },
  regions: ["europe"],
  origin: "德国 · 柏林、汉堡",
  media: ["architecture"],
  themes: ["technology", "myth", "city"],
  summary: "用尖角、玻璃与流动的砖体，把建筑做成情绪的雕塑。",
  description: "一战后德国的建筑师把表现主义绘画的情绪带进建造：门德尔松的爱因斯坦塔用混凝土塑出流动的曲面，波尔齐希的柏林大剧院用垂挂的钟乳状穹顶改变声学与光线，陶特则设想玻璃构成的乌托邦城市。多数方案未能建成，但它们把建筑从古典体量里彻底解放。",
  traits: ["尖锐或流动的体量", "玻璃与砖的雕塑感", "非对称构图", "情绪化的光影", "乌托邦想象"],
  palette: ["#2e4a62", "#8a6a45", "#c8392b", "#e8ddc8", "#1b1b1b"],
  artists: ["埃里希·门德尔松", "汉斯·波尔齐希", "布鲁诺·陶特"],
  works: [
    { title: "爱因斯坦塔", year: "1920–24" },
    { title: "柏林大剧院", year: "1919" },
    { title: "《玻璃链》书信", year: "1919–20" }
  ],
  relations: [
    { target: "expressionism", type: "origin" },
    { target: "art-deco", type: "parallel" },
    { target: "deconstructivism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/expressionist-architecture.jpg", alt: "表现主义建筑的尖角与玻璃", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Expressionism (architecture)", url: "https://www.britannica.com/art/Expressionism" },
    { label: "MoMA · German Expressionism", url: "https://www.moma.org/learn/moma_learning/themes/expressionism" }
  ],
  keywords: ["表现主义建筑", "门德尔松", "爱因斯坦塔", "玻璃", "expressionist"],
  updated: "2026-11"
}
);
