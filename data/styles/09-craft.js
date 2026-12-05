window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "blue-and-white-porcelain",
  name: { zh: "青花瓷", en: "Blue-and-White Porcelain", aliases: ["青花", "钴蓝瓷"] },
  category: "craft",
  period: { start: 1300, end: 1800, label: "元—清", precision: "century" },
  regions: ["east-asia"],
  origin: "中国 · 景德镇",
  media: ["ceramics"],
  themes: ["ornament", "nature", "myth", "text"],
  summary: "以钴蓝在白瓷上绘纹，经高温一次烧成，成为全球贸易的视觉通货。",
  description: "青花瓷在素坯上用钴料绘纹，罩透明釉后高温烧成，蓝白对比清晰、永不褪色。元青花把缠枝、人物故事与大型器形结合，明永乐、宣德时期达到高峰；它经海上贸易进入中东、欧洲与日本，成为最早全球化的陶瓷语言。",
  traits: ["钴蓝白地", "釉下彩一次烧成", "缠枝/人物/山水纹", "分水与勾线", "外销器形与纹样"],
  palette: ["#1f4f8b", "#e8ddc8", "#8a6a45", "#3f6b5a", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "元青花《萧何月下追韩信》梅瓶", year: "14 世纪" },
    { title: "明永乐青花缠枝莲纹", year: "15 世纪" },
    { title: "克拉克瓷", year: "16 世纪" }
  ],
  relations: [
    { target: "islamic-ornament", type: "origin" },
    { target: "delftware", type: "influence" },
    { target: "batik", type: "parallel" },
    { target: "chinoiserie", type: "influence" },
    { target: "cloisonne", type: "parallel" },
    { target: "raku", type: "parallel" },
    { target: "mingei", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/blue-and-white-porcelain.jpg", alt: "元青花梅瓶", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Yuan_blue_and_white_porcelain" },
  sources: [
    { label: "The Met · Chinese Porcelain", url: "https://www.metmuseum.org/toah/hd/porc/hd_porc.htm" },
    { label: "Britannica · Blue-and-white ware", url: "https://www.britannica.com/art/blue-and-white-ware" }
  ],
  keywords: ["青花", "景德镇", "钴蓝", "瓷器", "blue and white"],
  updated: "2026-11"
},
{
  id: "delftware",
  name: { zh: "代尔夫特陶", en: "Delftware", aliases: ["代尔夫特蓝", "荷兰青花"] },
  category: "craft",
  period: { start: 1600, end: 1800, label: "17—18 世纪", precision: "century" },
  regions: ["europe"],
  origin: "荷兰 · 代尔夫特",
  media: ["ceramics"],
  themes: ["ornament", "genre", "nature"],
  summary: "以锡釉白地与钴蓝纹样模仿中国青花，形成荷兰的日常陶瓷。",
  description: "代尔夫特陶用锡釉制造不透明白地，再以钴蓝绘制中国式纹样、风景与人物，模仿进口青花瓷的昂贵质感。它既生产餐具、花瓶，也生产整墙瓷砖；在 17 世纪荷兰的家庭、医院与市政建筑中无处不在。",
  traits: ["锡釉白地", "钴蓝纹样", "中国式构图", "瓷砖画", "日常器皿"],
  palette: ["#1f4f8b", "#f2efe6", "#8a6a45", "#3f6b5a", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "代尔夫特蓝陶花瓶", year: "17 世纪" },
    { title: "代尔夫特瓷砖画", year: "17—18 世纪" }
  ],
  relations: [
    { target: "blue-and-white-porcelain", type: "origin" },
    { target: "art-nouveau", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/delftware.jpg", alt: "代尔夫特蓝陶", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Delftware" },
  sources: [
    { label: "The Met · Delftware", url: "https://www.metmuseum.org/toah/hd/delf/hd_delf.htm" },
    { label: "Britannica · Delftware", url: "https://www.britannica.com/art/Delftware" }
  ],
  keywords: ["代尔夫特", "荷兰", "青花", "瓷砖", "delftware"],
  updated: "2026-11"
},
{
  id: "persian-carpet",
  name: { zh: "波斯地毯", en: "Persian Carpet", aliases: ["波斯挂毯"] },
  category: "craft",
  period: { start: 1500, end: null, label: "萨法维—今", precision: "century" },
  regions: ["west-central-asia"],
  origin: "伊朗 · 大不里士、伊斯法罕、卡尚",
  media: ["textile"],
  themes: ["ornament", "nature", "religion", "identity"],
  summary: "以中央团花、四角与边框组织无限纹样，把花园与宇宙铺在地上。",
  description: "波斯地毯用羊毛、丝绸与棉线打结织成，图案以中央团花、四角、边框与藤蔓组织，颜色来自植物与矿物染料。它既是日常用品，也是身份、贸易与宗教空间的一部分；萨法维宫廷地毯把花园、狩猎与书法带进织物。",
  traits: ["中央团花与四角", "多层边框", "藤蔓/花卉/狩猎", "高密度打结", "植物/矿物染料"],
  palette: ["#7d1f2a", "#1f4f8b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["无名织工"],
  works: [
    { title: "阿尔达比勒地毯", year: "16 世纪" },
    { title: "狩猎地毯", year: "16 世纪" }
  ],
  relations: [
    { target: "islamic-ornament", type: "origin" },
    { target: "mughal-art", type: "parallel" },
    { target: "kuba-textile", type: "parallel" },
    { target: "ikat", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/persian-carpet.jpg", alt: "波斯地毯的中央团花", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Persian_carpet" },
  sources: [
    { label: "The Met · Persian Carpets", url: "https://www.metmuseum.org/toah/hd/carp/hd_carp.htm" },
    { label: "Britannica · Persian carpet", url: "https://www.britannica.com/art/Persian-carpet" }
  ],
  keywords: ["波斯地毯", "团花", "编织", "伊朗", "persian carpet"],
  updated: "2026-11"
},
{
  id: "kente-adinkra",
  name: { zh: "肯特与阿丁克拉", en: "Kente & Adinkra", aliases: ["肯特布", "阿丁克拉符号"] },
  category: "craft",
  period: { start: 1600, end: null, label: "阿散蒂—今", precision: "century" },
  regions: ["africa"],
  origin: "加纳 · 阿散蒂、阿肯",
  media: ["textile", "print"],
  themes: ["identity", "politics", "ornament", "myth"],
  summary: "以窄幅织带拼接与符号印章，把阿肯人的谚语、身份与哀悼织进布。",
  description: "肯特布由窄幅织带拼接而成，色块与条纹的组合有名字、谚语与身份含义，金、红、绿、蓝各有指向；阿丁克拉布则用葫芦印章印出符号，每个符号对应一句谚语，常用于葬礼、仪式与外交礼物。",
  traits: ["窄幅织带拼接", "几何色块/条纹", "符号印章", "谚语与身份", "金/红/绿/蓝"],
  palette: ["#c9a227", "#c8392b", "#3f6b5a", "#1b1b1b", "#e8ddc8"],
  artists: ["无名织工"],
  works: [
    { title: "肯特布", year: "18—20 世纪" },
    { title: "阿丁克拉布", year: "19—20 世纪" }
  ],
  relations: [
    { target: "kuba-textile", type: "parallel" },
    { target: "ndebele-wall-painting", type: "parallel" },
    { target: "batik", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/kente-adinkra.jpg", alt: "肯特布的几何色块", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kente_cloth" },
  sources: [
    { label: "The Met · Kente", url: "https://www.metmuseum.org/toah/hd/kent/hd_kent.htm" },
    { label: "Britannica · Kente", url: "https://www.britannica.com/art/kente" }
  ],
  keywords: ["肯特", "阿丁克拉", "加纳", "织物", "kente"],
  updated: "2026-11"
},
{
  id: "kuba-textile",
  name: { zh: "库巴织物", en: "Kuba Textile", aliases: ["库巴绒布", "Kuba cloth"] },
  category: "craft",
  period: { start: 1700, end: null, label: "库巴王国—今", precision: "century" },
  regions: ["africa"],
  origin: "刚果民主共和国 · 库巴",
  media: ["textile"],
  themes: ["ornament", "identity", "politics"],
  summary: "以拉菲草与几何刺绣，把库巴王国的等级与历史编进织物。",
  description: "库巴织物用拉菲草纤维织成，再以刺绣、贴布与剪绒制造几何图案：黑白棕的对比、不对称的块面与精细的边界，既是装饰，也标记身份、仪式与王权。它的图案复杂度常被比作分形，影响了现代抽象与纺织设计。",
  traits: ["拉菲草纤维", "几何刺绣/贴布", "黑白棕对比", "不对称块面", "王室/仪式纹样"],
  palette: ["#3a2b25", "#8a6a45", "#e8ddc8", "#5c554a", "#c9a227"],
  artists: ["无名织工"],
  works: [
    { title: "库巴绒布", year: "19 世纪" },
    { title: "库巴刺绣面板", year: "20 世纪" }
  ],
  relations: [
    { target: "kente-adinkra", type: "parallel" },
    { target: "ndebele-wall-painting", type: "parallel" },
    { target: "persian-carpet", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/kuba-textile.jpg", alt: "库巴织物的几何刺绣", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kuba_textile" },
  sources: [
    { label: "The Met · Kuba Textiles", url: "https://www.metmuseum.org/toah/hd/kuba/hd_kuba.htm" },
    { label: "Britannica · Kuba", url: "https://www.britannica.com/topic/Kuba-people" }
  ],
  keywords: ["库巴", "刚果", "拉菲草", "刺绣", "kuba"],
  updated: "2026-11"
},
{
  id: "batik",
  name: { zh: "蜡染", en: "Batik", aliases: ["爪哇蜡染"] },
  category: "craft",
  period: { start: 1700, end: null, label: "爪哇—今", precision: "century" },
  regions: ["southeast-asia"],
  origin: "印度尼西亚 · 爪哇",
  media: ["textile"],
  themes: ["ornament", "identity", "nature", "religion"],
  summary: "以蜡防染与重复纹样，把爪哇的等级、仪式与贸易史穿在身上。",
  description: "蜡染用熔蜡在布上画出防染图案，再浸入染料，蜡裂处留下细密的“冰纹”。爪哇蜡染的几何与花卉纹样有严格的社会含义，某些图案曾专属于宫廷；沿海地区的蜡染则吸收中国、阿拉伯与欧洲母题，成为贸易与身份的视觉记录。",
  traits: ["蜡防染与冰纹", "细密点纹/花卉", "蓝/棕/白", "重复图案", "仪式与身份"],
  palette: ["#1f4f8b", "#8a6a45", "#e8ddc8", "#3f6b5a", "#7d1f2a"],
  artists: ["无名工匠"],
  works: [
    { title: "爪哇蜡染纱笼", year: "19 世纪" },
    { title: "帕朗纹蜡染", year: "19—20 世纪" }
  ],
  relations: [
    { target: "ikat", type: "parallel" },
    { target: "blue-and-white-porcelain", type: "parallel" },
    { target: "kente-adinkra", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/batik.jpg", alt: "爪哇蜡染的细密纹样", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Batik" },
  sources: [
    { label: "UNESCO · Batik", url: "https://ich.unesco.org/en/RL/indonesian-batik-00170" },
    { label: "Britannica · Batik", url: "https://www.britannica.com/art/batik" }
  ],
  keywords: ["蜡染", "爪哇", "印尼", "防染", "batik"],
  updated: "2026-11"
},
{
  id: "ikat",
  name: { zh: "伊卡特", en: "Ikat", aliases: ["扎经染色", "Ikat weaving"] },
  category: "craft",
  period: { start: 1800, end: null, label: "19 世纪—今", precision: "century" },
  regions: ["southeast-asia", "south-asia", "latin-america"],
  origin: "印度尼西亚、印度、中亚、拉美",
  media: ["textile"],
  themes: ["ornament", "identity", "myth"],
  summary: "先染线再织布，让纹样在经纬间产生模糊边缘与错位。",
  description: "伊卡特在织布之前先绑扎并染色纱线，织成后纹样边缘因纤维错位而轻微模糊，形成特有的“羽化”效果。双伊卡特需要经线与纬线同时对齐，难度极高；不同地区用纹样标记身份、仪式与贸易路线。",
  traits: ["先染线后织布", "纹样边缘羽化", "经纬对齐", "对称/重复", "仪式与身份"],
  palette: ["#7d1f2a", "#1f4f8b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["无名织工"],
  works: [
    { title: "伊卡特织物", year: "19—20 世纪" },
    { title: "双伊卡特", year: "19—20 世纪" }
  ],
  relations: [
    { target: "batik", type: "parallel" },
    { target: "persian-carpet", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/ikat.jpg", alt: "伊卡特织物的羽化纹样", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ikat" },
  sources: [
    { label: "The Met · Ikat", url: "https://www.metmuseum.org/toah/hd/ikat/hd_ikat.htm" },
    { label: "Britannica · Ikat", url: "https://www.britannica.com/art/ikat" }
  ],
  keywords: ["伊卡特", "扎经", "织造", "印尼", "ikat"],
  updated: "2026-11"
},
{
  id: "ndebele-wall-painting",
  name: { zh: "恩德贝莱壁画", en: "Ndebele Wall Painting", aliases: ["恩德贝莱房屋彩绘"] },
  category: "craft",
  period: { start: 1800, end: null, label: "19 世纪—今", precision: "century" },
  regions: ["africa"],
  origin: "南非 · 姆普马兰加",
  media: ["painting", "architecture"],
  themes: ["ornament", "identity", "politics", "nature"],
  summary: "以黑线勾边、纯色几何与对称构图，把房屋变成可读的身份宣言。",
  description: "恩德贝莱妇女用泥土、牛粪与矿物颜料在房屋外墙上绘制几何图案：黑线勾边、纯色块面、对称与重复，颜色与图形标记家庭、年龄与身份。在种族隔离时期，这种彩绘也成为文化抵抗与自我表达的方式。",
  traits: ["黑线勾边", "纯色几何", "对称/重复", "墙面尺度", "身份与抵抗"],
  palette: ["#c8392b", "#1f4f8b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["无名画工"],
  works: [
    { title: "恩德贝莱房屋彩绘", year: "19—20 世纪" }
  ],
  relations: [
    { target: "kente-adinkra", type: "parallel" },
    { target: "aboriginal-art", type: "parallel" },
    { target: "kuba-textile", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/ndebele-wall-painting.jpg", alt: "恩德贝莱房屋的几何彩绘", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ndebele_house_painting" },
  sources: [
    { label: "Britannica · Ndebele", url: "https://www.britannica.com/topic/Ndebele-people" },
    { label: "The Met · Ndebele Art", url: "https://www.metmuseum.org/toah/hd/ndeb/hd_ndeb.htm" }
  ],
  keywords: ["恩德贝莱", "南非", "壁画", "几何", "ndebele"],
  updated: "2026-11"
},
{
  id: "cloisonne",
  name: { zh: "景泰蓝", en: "Cloisonné", aliases: ["掐丝珐琅", "铜胎掐丝珐琅"] },
  category: "craft",
  period: { start: 1400, end: 1900, label: "明—清", precision: "century" },
  regions: ["east-asia", "west-central-asia"],
  origin: "中国 · 北京",
  media: ["metalwork", "glass"],
  themes: ["ornament", "nature", "religion"],
  summary: "铜胎上掐出细密的金属丝格，再填入珐琅色烧成宝石般的蓝。",
  description: "掐丝珐琅的技术经西亚传入中国，明代景泰年间因蓝色釉料出色而得名“景泰蓝”。工匠在铜胎上用扁铜丝掐出纹样轮廓，逐格填入珐琅釉料，反复烧制打磨，最后镀金。成品表面平整如镜，色块之间有金线分隔，纹样多为缠枝莲、云龙与花鸟。",
  traits: ["铜丝掐出的金色轮廓", "饱和的钴蓝地色", "格内填彩、表面平整", "缠枝莲与云龙纹", "多次烧制与打磨"],
  palette: ["#2e4a62", "#c9a227", "#8c3b2a", "#3f6b5a", "#e8ddc8"],
  artists: ["宫廷造办处工匠"],
  works: [
    { title: "明景泰掐丝珐琅缠枝莲纹尊", year: "15 世纪" },
    { title: "清乾隆掐丝珐琅冰箱", year: "18 世纪" },
    { title: "掐丝珐琅云龙纹盘", year: "16 世纪" }
  ],
  relations: [
    { target: "islamic-ornament", type: "origin" },
    { target: "blue-and-white-porcelain", type: "parallel" },
    { target: "chinoiserie", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/cloisonne.jpg", alt: "景泰蓝掐丝珐琅器", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Cloisonné", url: "https://www.metmuseum.org/toah/hd/cloi/hd_cloi.htm" },
    { label: "故宫博物院 · 掐丝珐琅", url: "https://www.dpm.org.cn/" }
  ],
  keywords: ["景泰蓝", "掐丝珐琅", "铜胎", "北京", "cloisonne"],
  updated: "2026-11"
},
{
  id: "raku",
  name: { zh: "乐烧", en: "Raku Ware", aliases: ["乐茶碗"] },
  category: "craft",
  period: { start: 1580, end: null, label: "1580 年代至今", precision: "decade" },
  regions: ["east-asia"],
  origin: "日本 · 京都",
  media: ["ceramics"],
  themes: ["religion", "nature", "genre"],
  summary: "手捏成型、低温速烧、出窑急冷，让釉面在偶然中开裂变形。",
  description: "乐烧为千利休的茶道而发展：不拉坯而用手捏或刮削，低温快速烧成，出窑后投入水中急冷，釉面因此出现细密开片、缩釉与不规则的黑红色泽。它刻意保留手工痕迹与烧成的偶然，把“不完美”变成审美对象，是侘寂趣味的核心器物。",
  traits: ["手捏而非拉坯", "低温速烧与急冷", "缩釉与开片", "黑乐与赤乐两类釉色", "刻意保留手工痕迹"],
  palette: ["#1b1b1b", "#8c3b2a", "#5c554a", "#c9a227", "#e8ddc8"],
  artists: ["长次郎", "乐家历代", "本阿弥光悦"],
  works: [
    { title: "利休所持黑乐茶碗", year: "16 世纪" },
    { title: "赤乐茶碗", year: "17 世纪" },
    { title: "乐烧黑釉钵", year: "18 世纪" }
  ],
  relations: [
    { target: "zen-garden", type: "origin" },
    { target: "blue-and-white-porcelain", type: "parallel" },
    { target: "mingei", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/raku.jpg", alt: "乐烧茶碗", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Raku ware", url: "https://www.britannica.com/art/Raku-ware" },
    { label: "The Met · Japanese ceramics", url: "https://www.metmuseum.org/toah/hd/jcer/hd_jcer.htm" }
  ],
  keywords: ["乐烧", "茶道", "长次郎", "侘寂", "raku"],
  updated: "2026-11"
},
{
  id: "mingei",
  name: { zh: "民艺", en: "Mingei", aliases: ["民众艺术", "日本民艺运动"] },
  category: "craft",
  period: { start: 1926, end: null, label: "1926 年至今", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 东京、京都",
  media: ["ceramics", "textile", "furniture", "metalwork"],
  themes: ["genre", "nature", "identity"],
  summary: "把无名工匠的日常器物奉为正典：用即美，手痕即价值。",
  description: "柳宗悦与滨田庄司、河井宽次郎等人在 1926 年提出“民艺”：无名工匠为日常使用而做的器物，因不刻意、不署名而具有健康的美。他们收集朝鲜李朝白瓷、英国乡村陶器与日本东北的织物，并亲自建窑制陶，反对工业化与“艺术家个人表现”。这套观念影响了后来的工作室陶艺与慢设计。",
  traits: ["无名工匠的日常器物", "手工痕迹与不均齐", "就地材料与低技术", "反复使用的器型", "反工业化与反署名"],
  palette: ["#8a6a45", "#5c554a", "#3f6b5a", "#e8ddc8", "#1b1b1b"],
  artists: ["柳宗悦", "滨田庄司", "河井宽次郎", "伯纳德·利奇"],
  works: [
    { title: "《民艺论》", year: "1920s–30s" },
    { title: "益子烧日用陶", year: "1930s" },
    { title: "李朝白瓷展", year: "1920s" }
  ],
  relations: [
    { target: "raku", type: "origin" },
    { target: "blue-and-white-porcelain", type: "parallel" },
    { target: "mid-century-modern", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/mingei.jpg", alt: "民艺运动的日用陶器", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Japan Folk Crafts Museum", url: "https://www.mingeikan.or.jp/english/" },
    { label: "Britannica · Mingei", url: "https://www.britannica.com/art/mingei" }
  ],
  keywords: ["民艺", "柳宗悦", "滨田庄司", "日用器物", "mingei"],
  updated: "2026-11"
}
);
