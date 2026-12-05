window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "early-christian",
  name: { zh: "早期基督教艺术", en: "Early Christian Art", aliases: ["地下墓窟艺术"] },
  category: "sacred",
  period: { start: 200, end: 500, label: "罗马晚期", precision: "century" },
  regions: ["europe", "west-central-asia", "africa"],
  origin: "罗马帝国 · 地中海沿岸",
  media: ["painting", "architecture", "manuscript", "metalwork"],
  themes: ["religion", "myth", "text"],
  summary: "以地下墓窟壁画、巴西利卡与镶嵌画，把古典图像转为基督教叙事。",
  description: "早期基督教艺术在罗马帝国的城市空间中生长：地下墓窟的壁画用简洁的符号（鱼、牧羊人、祈祷者）标记信仰，巴西利卡把法庭大厅改造成集会空间，镶嵌画则把金底与圣像带入教堂。它保留古典技法，却重组了图像的目的。",
  traits: ["符号化图像：鱼、锚、牧羊人", "巴西利卡式中殿", "金底与镶嵌画", "人物比例简化", "叙事与象征并置"],
  palette: ["#c9a227", "#7d1f2a", "#1f3a5f", "#efe0b8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "普里西拉墓窟壁画", year: "约250" },
    { title: "圣康斯坦察镶嵌画", year: "约350" },
    { title: "旧圣彼得大教堂", year: "约320" }
  ],
  relations: [
    { target: "roman", type: "origin" },
    { target: "byzantine", type: "influence" },
    { target: "insular", type: "parallel" },
    { target: "carolingian-ottonian", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/early-christian.jpg",
    alt: "早期基督教墓窟壁画中的祈祷者",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Early_Christian_art"
  },
  sources: [
    { label: "The Met · Early Christian", url: "https://www.metmuseum.org/toah/hd/earc/hd_earc.htm" },
    { label: "Britannica · Early Christian art", url: "https://www.britannica.com/art/Early-Christian-art" }
  ],
  keywords: ["早期基督教", "墓窟", "巴西利卡", "镶嵌画", "early christian"],
  updated: "2026-11"
},
{
  id: "byzantine",
  name: { zh: "拜占庭艺术", en: "Byzantine Art", aliases: ["东罗马艺术"] },
  category: "sacred",
  period: { start: 330, end: 1453, label: "拜占庭帝国", precision: "year" },
  regions: ["europe", "west-central-asia"],
  origin: "君士坦丁堡 · 东地中海",
  media: ["painting", "architecture", "manuscript", "metalwork"],
  themes: ["religion", "portrait", "text"],
  summary: "金底、正面圣像与压缩空间构成神圣秩序，图像被视为信仰的直接媒介。",
  description: "拜占庭图像继承罗马晚期的程式，把可见世界压缩为符号。金底取消纵深，人物正面、修长、目光直视，光环与尺度标出等级；马赛克以小块玻璃和石块拼出闪烁的表面。图像规范由宗教会议与作坊传统共同维护，圣像不仅是再现，也被认为承载神圣临在。",
  traits: ["金底取代天空与纵深", "人物正面、修长、目光直视", "光环与尺度标记神圣等级", "马赛克小块拼贴，表面闪烁", "图像程式由宗教规范约束"],
  palette: ["#c9a227", "#7d1f2a", "#1f3a5f", "#efe0b8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "圣维塔莱教堂《查士丁尼皇帝与随从》", year: "约547" },
    { title: "弗拉基米尔圣母像", year: "约1130" },
    { title: "圣索菲亚大教堂", year: "537" }
  ],
  relations: [
    { target: "early-christian", type: "origin" },
    { target: "russian-icon", type: "influence" },
    { target: "gothic", type: "influence" },
    { target: "roman", type: "origin" },
    { target: "romanesque", type: "parallel" },
    { target: "ethiopian-christian", type: "influence" },
    { target: "islamic-ornament", type: "parallel" },
    { target: "ottoman-art", type: "influence" },
    { target: "tibetan-thangka", type: "parallel" },
    { target: "sassanian", type: "parallel" },
    { target: "coptic", type: "parallel" },
    { target: "armenian-manuscript", type: "influence" },
    { target: "venetian-school", type: "influence" },
    { target: "sienese-school", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/byzantine.jpg",
    alt: "圣维塔莱教堂镶嵌画中的查士丁尼皇帝",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Meister_von_San_Vitale_in_Ravenna.jpg"
  },
  sources: [
    { label: "The Met · Byzantium", url: "https://www.metmuseum.org/toah/hd/byza/hd_byza.htm" },
    { label: "Britannica · Byzantine art", url: "https://www.britannica.com/art/Byzantine-art" }
  ],
  keywords: ["拜占庭", "圣像", "马赛克", "金底", "byzantine", "icon"],
  updated: "2026-11"
},
{
  id: "insular",
  name: { zh: "海岛艺术", en: "Insular Art", aliases: ["希伯诺-撒克逊艺术"] },
  category: "sacred",
  period: { start: 600, end: 900, label: "早期中世纪", precision: "century" },
  regions: ["europe"],
  origin: "爱尔兰、不列颠",
  media: ["manuscript", "metalwork", "sculpture"],
  themes: ["religion", "ornament", "text"],
  summary: "以手抄本装饰字母、结绳纹与金属镶嵌，形成不列颠群岛的修道院视觉。",
  description: "海岛艺术在爱尔兰与不列颠的修道院中发展，把凯尔特曲线、日耳曼动物纹与基督教手抄本结合。装饰字母被放大成迷宫般的页面，人物与动物被纹样吞没；石十字架与金属圣物盒共享同一套几何语法，密集到几乎不留白。",
  traits: ["放大装饰字母", "结绳与动物纹", "页面即图案场", "石十字架与金属圣物盒", "密集构图，几乎不留白"],
  palette: ["#c9a227", "#3f6b5a", "#7d1f2a", "#e8ddc8", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "凯尔经", year: "约800" },
    { title: "林迪斯法恩福音书", year: "约700" },
    { title: "鲁思韦尔十字架", year: "约800" }
  ],
  relations: [
    { target: "celtic", type: "origin" },
    { target: "carolingian-ottonian", type: "influence" },
    { target: "romanesque", type: "parallel" },
    { target: "early-christian", type: "parallel" },
    { target: "armenian-manuscript", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/insular.jpg",
    alt: "凯尔经中的装饰字母页",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kells_Chi_Rho"
  },
  sources: [
    { label: "The Met · Insular Art", url: "https://www.metmuseum.org/toah/hd/insu/hd_insu.htm" },
    { label: "Britannica · Insular art", url: "https://www.britannica.com/art/Insular-art" }
  ],
  keywords: ["海岛艺术", "凯尔经", "结绳", "手抄本", "insular"],
  updated: "2026-11"
},
{
  id: "carolingian-ottonian",
  name: { zh: "加洛林与奥托艺术", en: "Carolingian & Ottonian Art", aliases: ["加洛林文艺复兴"] },
  category: "sacred",
  period: { start: 780, end: 1024, label: "加洛林—奥托王朝", precision: "year" },
  regions: ["europe"],
  origin: "法兰克王国、神圣罗马帝国",
  media: ["manuscript", "architecture", "metalwork"],
  themes: ["religion", "politics", "text"],
  summary: "以宫廷手抄本、加洛林小写体与巴西利卡复兴，重建帝国的视觉秩序。",
  description: "查理曼与奥托王朝把艺术当作帝国治理的一部分：宫廷学校统一字体与书写，手抄本以金、紫、象牙封面显示权威，建筑回归早期基督教巴西利卡并加入西面塔楼。古典母题被重新调用，但不是复制，而是为新的基督教帝国服务。",
  traits: ["加洛林小写体", "金紫手抄本与象牙封面", "巴西利卡与西面塔楼", "古典柱式与基督教叙事", "宫廷作坊的统一风格"],
  palette: ["#c9a227", "#7d1f2a", "#1f3a5f", "#efe0b8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "乌得勒支诗篇", year: "约820" },
    { title: "洛尔施修道院门楼", year: "约800" },
    { title: "奥托三世福音书", year: "约1000" }
  ],
  relations: [
    { target: "early-christian", type: "origin" },
    { target: "insular", type: "parallel" },
    { target: "romanesque", type: "influence" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/carolingian-ottonian.jpg",
    alt: "加洛林时期手抄本插图",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Carolingian_manuscript"
  },
  sources: [
    { label: "The Met · Carolingian", url: "https://www.metmuseum.org/toah/hd/caro/hd_caro.htm" },
    { label: "Britannica · Carolingian art", url: "https://www.britannica.com/art/Carolingian-art" }
  ],
  keywords: ["加洛林", "奥托", "手抄本", "帝国", "carolingian"],
  updated: "2026-11"
},
{
  id: "romanesque",
  name: { zh: "罗曼式艺术", en: "Romanesque Art", aliases: ["罗马式"] },
  category: "sacred",
  period: { start: 1000, end: 1200, label: "11—12 世纪", precision: "century" },
  regions: ["europe"],
  origin: "法国、西班牙、意大利、英国",
  media: ["architecture", "sculpture", "painting"],
  themes: ["religion", "myth", "text"],
  summary: "以厚重石墙、圆拱与雕刻门楣，把教堂变成可读的末日剧场。",
  description: "罗曼式建筑用厚墙、小窗、筒形拱与圆拱创造稳定而幽暗的内部；门楣雕刻把末日审判、圣徒与怪物排成清晰的等级序列，供不识字的信众阅读。壁画与彩色玻璃以强轮廓和平面色块补充叙事，整体是一种“建筑即图像”的系统。",
  traits: ["厚墙小窗与圆拱", "筒形拱与交叉拱", "门楣雕刻的等级叙事", "强轮廓与平面色块", "怪物与装饰柱头"],
  palette: ["#8a6a45", "#7d1f2a", "#1f3a5f", "#e8ddc8", "#3a2b25"],
  artists: ["吉斯勒贝尔"],
  works: [
    { title: "欧坦圣拉撒路教堂门楣", year: "约1130" },
    { title: "孔克圣福瓦修道院", year: "11 世纪" },
    { title: "达勒姆大教堂", year: "1093—1133" }
  ],
  relations: [
    { target: "carolingian-ottonian", type: "origin" },
    { target: "gothic", type: "influence" },
    { target: "byzantine", type: "parallel" },
    { target: "insular", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/romanesque.jpg",
    alt: "罗曼式教堂门楣雕刻",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Autun_Tympanum"
  },
  sources: [
    { label: "The Met · Romanesque", url: "https://www.metmuseum.org/toah/hd/rmsq/hd_rmsq.htm" },
    { label: "Britannica · Romanesque art", url: "https://www.britannica.com/art/Romanesque-art" }
  ],
  keywords: ["罗曼式", "罗马式", "圆拱", "门楣", "romanesque"],
  updated: "2026-11"
},
{
  id: "gothic",
  name: { zh: "哥特式艺术", en: "Gothic Art", aliases: ["哥特式建筑"] },
  category: "sacred",
  period: { start: 1140, end: 1500, label: "12—16 世纪", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎盆地",
  media: ["architecture", "sculpture", "painting", "glass"],
  themes: ["religion", "myth", "light"],
  summary: "以尖拱、肋拱与飞扶壁把石墙变成光，垂直性成为神圣的尺度。",
  description: "哥特式建筑把结构重量转移到外部飞扶壁，墙体因此可以让位给大面积彩色玻璃；尖拱与肋拱把视线引向高处，玫瑰窗把光线变成彩色叙事。雕塑从门楣扩展到全身像，表情与衣褶逐渐写实，但整体仍服从建筑的垂直秩序。",
  traits: ["尖拱、肋拱与飞扶壁", "大面积彩色玻璃", "垂直性与高耸中殿", "玫瑰窗的光色叙事", "雕像从建筑中长出"],
  palette: ["#1f3a5f", "#7d1f2a", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "沙特尔大教堂", year: "1194—1220" },
    { title: "巴黎圣母院", year: "1163—1345" },
    { title: "科隆大教堂", year: "1248—1880" }
  ],
  relations: [
    { target: "romanesque", type: "origin" },
    { target: "pre-raphaelite", type: "influence" },
    { target: "byzantine", type: "parallel" },
    { target: "early-netherlandish", type: "influence" },
    { target: "florentine-school", type: "influence" },
    { target: "sienese-school", type: "parallel" },
    { target: "nazarene", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/gothic.jpg",
    alt: "哥特式教堂的彩色玻璃与尖拱",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chartres_Cathedral"
  },
  sources: [
    { label: "The Met · Gothic", url: "https://www.metmuseum.org/toah/hd/goth/hd_goth.htm" },
    { label: "Britannica · Gothic art", url: "https://www.britannica.com/art/Gothic-art" }
  ],
  keywords: ["哥特", "尖拱", "飞扶壁", "彩色玻璃", "gothic"],
  updated: "2026-11"
},
{
  id: "ethiopian-christian",
  name: { zh: "埃塞俄比亚基督教艺术", en: "Ethiopian Christian Art", aliases: ["阿比西尼亚艺术"] },
  category: "sacred",
  period: { start: 400, end: 1800, label: "阿克苏姆—贡德尔", precision: "century" },
  regions: ["africa"],
  origin: "埃塞俄比亚 · 阿克苏姆、拉利贝拉、贡德尔",
  media: ["painting", "manuscript", "architecture"],
  themes: ["religion", "text", "myth"],
  summary: "以鲜明对比色、正面圣像与手抄本插图，保存非洲东部的基督教图像传统。",
  description: "埃塞俄比亚基督教艺术在阿克苏姆之后发展出独立的图像体系：教堂壁画与手抄本插图用强烈对比的矿物色、正面人物与粗轮廓，圣徒与天使排列成清晰的等级。拉利贝拉的岩石教堂把建筑、雕刻与仪式空间合成一体。",
  traits: ["正面圣像与粗轮廓", "强烈对比的矿物色", "手抄本插图与几何边框", "岩石教堂", "圣徒与天使的等级排列"],
  palette: ["#c9a227", "#7d1f2a", "#1f3a5f", "#efe0b8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "拉利贝拉岩石教堂", year: "12—13 世纪" },
    { title: "埃塞俄比亚福音书插图", year: "约1400" },
    { title: "德布雷达莫修道院壁画", year: "15 世纪" }
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "russian-icon", type: "parallel" },
    { target: "coptic", type: "origin" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/ethiopian-christian.jpg",
    alt: "埃塞俄比亚手抄本中的圣徒插图",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ethiopian_manuscript"
  },
  sources: [
    { label: "The Met · Ethiopian Art", url: "https://www.metmuseum.org/toah/hd/ethi/hd_ethi.htm" },
    { label: "Britannica · Ethiopian art", url: "https://www.britannica.com/art/Ethiopian-art" }
  ],
  keywords: ["埃塞俄比亚", "基督教", "手抄本", "拉利贝拉", "ethiopian"],
  updated: "2026-11"
},
{
  id: "russian-icon",
  name: { zh: "俄罗斯圣像画", en: "Russian Icon Painting", aliases: ["俄式圣像"] },
  category: "sacred",
  period: { start: 1000, end: 1700, label: "基辅—莫斯科", precision: "century" },
  regions: ["europe"],
  origin: "俄罗斯 · 基辅、诺夫哥罗德、莫斯科",
  media: ["painting", "metalwork"],
  themes: ["religion", "portrait", "text"],
  summary: "以金底、反向透视与严格图像规范，把圣像做成通向神圣的窗口。",
  description: "俄罗斯圣像画从拜占庭继承图像规范，在基辅、诺夫哥罗德与莫斯科发展出更强烈的色彩与更修长的人物。金底不是空间，而是神圣之光；反向透视让画面向观者打开；圣像的尺寸、手势与铭文都有严格规定，画师更像抄写员而非创作者。",
  traits: ["金底与反向透视", "修长人物与细小手足", "严格图像规范与铭文", "强烈红蓝对比", "圣像作为礼拜对象"],
  palette: ["#c9a227", "#7d1f2a", "#1f3a5f", "#efe0b8", "#3a2b25"],
  artists: ["安德烈·鲁布廖夫", "狄奥凡·希腊人"],
  works: [
    { title: "《三圣像》", year: "约1425" },
    { title: "弗拉基米尔圣母", year: "12 世纪" },
    { title: "圣母领报大教堂圣像壁", year: "1405" }
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "ethiopian-christian", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/russian-icon.jpg",
    alt: "鲁布廖夫《三圣像》",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rublev_Trinity"
  },
  sources: [
    { label: "The Met · Russian Icons", url: "https://www.metmuseum.org/toah/hd/rusi/hd_rusi.htm" },
    { label: "Britannica · Russian icons", url: "https://www.britannica.com/art/Russian-icon" }
  ],
  keywords: ["俄罗斯", "圣像", "鲁布廖夫", "金底", "russian icon"],
  updated: "2026-11"
},
{
  id: "islamic-ornament",
  name: { zh: "伊斯兰装饰体系", en: "Islamic Ornament", aliases: ["阿拉伯式花纹", "几何密铺"] },
  category: "sacred",
  period: { start: 700, end: null, label: "7 世纪—今", precision: "century" },
  regions: ["west-central-asia", "africa", "europe", "south-asia"],
  origin: "大马士革、巴格达、科尔多瓦、伊斯法罕",
  media: ["architecture", "ceramics", "textile", "metalwork", "manuscript"],
  themes: ["ornament", "religion", "text", "nature"],
  summary: "以几何星形、阿拉伯式卷草与书法，把无限重复变成一种视觉神学。",
  description: "伊斯兰装饰体系把建筑表面、器物与书页变成可无限延展的图案场：多边形与星形以数学方式密铺，阿拉伯式卷草在负空间中生长，书法则把文字变成图像。它避免具象崇拜，却不拒绝自然母题；重复不是复制，而是指向无限。",
  traits: ["星形与多边形密铺", "阿拉伯式卷草", "书法与图像结合", "无限重复与对称", "覆盖整个表面"],
  palette: ["#1f4f8b", "#c9a227", "#3f6b5a", "#efe0b8", "#7d1f2a"],
  artists: ["无名工匠"],
  works: [
    { title: "阿尔罕布拉宫灰泥雕饰", year: "14 世纪" },
    { title: "伊玛目清真寺瓷砖", year: "17 世纪" },
    { title: "大马士革清真寺镶嵌", year: "8 世纪" }
  ],
  relations: [
    { target: "byzantine", type: "parallel" },
    { target: "persian-miniature", type: "influence" },
    { target: "ottoman-art", type: "influence" },
    { target: "mughal-art", type: "influence" },
    { target: "blue-and-white-porcelain", type: "influence" },
    { target: "persian-carpet", type: "influence" },
    { target: "sassanian", type: "origin" },
    { target: "armenian-manuscript", type: "parallel" },
    { target: "cloisonne", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/islamic-ornament.jpg",
    alt: "伊斯兰几何瓷砖纹样",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Islamic_geometric_pattern"
  },
  sources: [
    { label: "The Met · Islamic Art", url: "https://www.metmuseum.org/about-the-met/collection-areas/islamic-art" },
    { label: "Britannica · Islamic art", url: "https://www.britannica.com/art/Islamic-arts" }
  ],
  keywords: ["伊斯兰", "几何", "阿拉伯式", "书法", "瓷砖", "islamic"],
  updated: "2026-11"
},
{
  id: "persian-miniature",
  name: { zh: "波斯细密画", en: "Persian Miniature", aliases: ["波斯细密画派"] },
  category: "sacred",
  period: { start: 1300, end: 1600, label: "帖木儿—萨法维", precision: "century" },
  regions: ["west-central-asia"],
  origin: "伊朗 · 赫拉特、大不里士、伊斯法罕",
  media: ["painting", "manuscript"],
  themes: ["myth", "religion", "portrait", "nature"],
  summary: "以俯视花园、金云与细密笔触，把史诗与宫廷生活装进书页。",
  description: "波斯细密画为《列王纪》等史诗与诗集插图，画面采用俯视与多视点，花园、宫殿与战场被压缩在同一平面；金云、岩石与人物衣褶以极细笔触勾勒，色彩来自矿物颜料。它不追求透视纵深，而追求装饰密度与叙事可读性。",
  traits: ["俯视与多视点", "金云与装饰性岩石", "极细笔触与矿物色", "花园与宫廷的密集叙事", "书法与插图同页"],
  palette: ["#1f4f8b", "#c9a227", "#7d1f2a", "#efe0b8", "#3f6b5a"],
  artists: ["贝赫扎德", "苏丹·穆罕默德"],
  works: [
    { title: "《列王纪》大蒙古抄本", year: "约1330" },
    { title: "《七美人》", year: "约1490" },
    { title: "《春园》", year: "约1550" }
  ],
  relations: [
    { target: "islamic-ornament", type: "origin" },
    { target: "ottoman-art", type: "parallel" },
    { target: "mughal-art", type: "influence" },
    { target: "rajput-pahari", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/persian-miniature.jpg",
    alt: "波斯细密画中的花园与宫廷场景",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Persian_miniature"
  },
  sources: [
    { label: "The Met · Persian Miniatures", url: "https://www.metmuseum.org/toah/hd/pers/hd_pers.htm" },
    { label: "Britannica · Persian miniature", url: "https://www.britannica.com/art/Persian-miniature" }
  ],
  keywords: ["波斯", "细密画", "列王纪", "贝赫扎德", "persian miniature"],
  updated: "2026-11"
},
{
  id: "ottoman-art",
  name: { zh: "奥斯曼艺术", en: "Ottoman Art", aliases: ["伊兹尼克瓷砖", "奥斯曼建筑"] },
  category: "sacred",
  period: { start: 1300, end: 1922, label: "奥斯曼帝国", precision: "century" },
  regions: ["west-central-asia", "europe"],
  origin: "土耳其 · 伊斯坦布尔、伊兹尼克",
  media: ["architecture", "ceramics", "textile", "metalwork"],
  themes: ["religion", "ornament", "politics"],
  summary: "以穹顶群、伊兹尼克瓷砖与郁金香纹，构成帝国的统一视觉。",
  description: "奥斯曼艺术把拜占庭穹顶、波斯装饰与中亚传统合成自己的体系：锡南的清真寺以层叠穹顶和半穹顶创造连续空间，伊兹尼克瓷砖以钴蓝、绿松石与番茄红在白地上绘郁金香、康乃馨与藤蔓，宫廷织物与地毯共享同一套花饰。",
  traits: ["层叠穹顶与半穹顶", "伊兹尼克瓷砖的白地红蓝", "郁金香与康乃馨纹", "宫廷织物的对称花饰", "书法与建筑铭文"],
  palette: ["#1f4f8b", "#c8392b", "#3f6b5a", "#efe0b8", "#1b1b1b"],
  artists: ["锡南", "无名瓷砖工匠"],
  works: [
    { title: "苏莱曼尼耶清真寺", year: "1550—57" },
    { title: "伊兹尼克瓷砖", year: "16 世纪" },
    { title: "托普卡帕宫", year: "15—19 世纪" }
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "islamic-ornament", type: "origin" },
    { target: "persian-miniature", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/ottoman-art.jpg",
    alt: "伊兹尼克瓷砖上的郁金香纹样",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Iznik_tile"
  },
  sources: [
    { label: "The Met · Ottoman Art", url: "https://www.metmuseum.org/toah/hd/otto/hd_otto.htm" },
    { label: "Britannica · Ottoman art", url: "https://www.britannica.com/art/Ottoman-art" }
  ],
  keywords: ["奥斯曼", "伊兹尼克", "郁金香", "锡南", "ottoman"],
  updated: "2026-11"
},
{
  id: "mughal-art",
  name: { zh: "莫卧儿艺术", en: "Mughal Art", aliases: ["莫卧儿细密画"] },
  category: "sacred",
  period: { start: 1526, end: 1857, label: "莫卧儿帝国", precision: "year" },
  regions: ["south-asia"],
  origin: "印度 · 阿格拉、德里、拉合尔",
  media: ["architecture", "painting", "textile", "metalwork"],
  themes: ["politics", "portrait", "nature", "myth"],
  summary: "以波斯细密画、印度自然主义与白色大理石镶嵌，形成宫廷的复合视觉。",
  description: "莫卧儿艺术把波斯细密画的装饰密度、印度本土的自然观察与欧洲透视法结合：细密画记录皇帝、战争与动物，色彩细腻、细节密集；建筑以白色大理石、红砂岩与宝石镶嵌构成对称的宫殿与陵墓，泰姬陵是这种复合语言的顶点。",
  traits: ["波斯细密画与印度自然主义", "细腻笔触与密集细节", "白色大理石与宝石镶嵌", "对称花园与陵墓", "欧洲透视的局部吸收"],
  palette: ["#efe0b8", "#1f4f8b", "#7d1f2a", "#3f6b5a", "#c9a227"],
  artists: ["阿布尔·哈桑", "乌斯塔德·曼苏尔"],
  works: [
    { title: "泰姬陵", year: "1632—53" },
    { title: "《阿克巴本纪》插图", year: "约1590" },
    { title: "《红冠鹦鹉》", year: "约1612" }
  ],
  relations: [
    { target: "persian-miniature", type: "origin" },
    { target: "rajput-pahari", type: "parallel" },
    { target: "islamic-ornament", type: "origin" },
    { target: "persian-carpet", type: "parallel" },
    { target: "company-painting", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/mughal-art.jpg",
    alt: "莫卧儿细密画中的皇帝肖像",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mughal_painting"
  },
  sources: [
    { label: "The Met · Mughal Art", url: "https://www.metmuseum.org/toah/hd/mugh/hd_mugh.htm" },
    { label: "Britannica · Mughal art", url: "https://www.britannica.com/art/Mughal-art" }
  ],
  keywords: ["莫卧儿", "印度", "细密画", "泰姬陵", "mughal"],
  updated: "2026-11"
},
{
  id: "tibetan-thangka",
  name: { zh: "藏传佛教唐卡", en: "Tibetan Thangka", aliases: ["唐卡"] },
  category: "sacred",
  period: { start: 1100, end: null, label: "12 世纪—今", precision: "century" },
  regions: ["south-asia", "east-asia"],
  origin: "西藏、喜马拉雅地区",
  media: ["painting", "textile"],
  themes: ["religion", "myth", "text"],
  summary: "以矿物色、对称坛城与严格度量，把修行观想画成可读的图。",
  description: "唐卡是藏传佛教的移动图像，绘于布或绢上，以矿物颜料和金线完成。坛城、上师、本尊与护法按严格度量与仪轨排列，中心对称、层层向外；观看不是审美，而是观想与修行的入口。不同教派与地区有各自的色彩与构图传统。",
  traits: ["中心对称的坛城", "严格度量与仪轨", "矿物色与金线", "密集人物与装饰", "图像作为观想工具"],
  palette: ["#1f4f8b", "#c9a227", "#7d1f2a", "#3f6b5a", "#efe0b8"],
  artists: ["无名画师"],
  works: [
    { title: "时轮金刚坛城", year: "15 世纪" },
    { title: "释迦牟尼唐卡", year: "14 世纪" },
    { title: "莲花生大士唐卡", year: "18 世纪" }
  ],
  relations: [
    { target: "dunhuang", type: "parallel" },
    { target: "byzantine", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/tibetan-thangka.jpg",
    alt: "藏传佛教坛城唐卡",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tibetan_thangka"
  },
  sources: [
    { label: "The Met · Tibetan Art", url: "https://www.metmuseum.org/toah/hd/tiba/hd_tiba.htm" },
    { label: "Britannica · Thangka", url: "https://www.britannica.com/art/thangka" }
  ],
  keywords: ["唐卡", "藏传佛教", "坛城", "矿物色", "thangka"],
  updated: "2026-11"
},
{
  id: "dunhuang",
  name: { zh: "敦煌艺术", en: "Dunhuang Art", aliases: ["莫高窟艺术"] },
  category: "sacred",
  period: { start: 366, end: 1300, label: "十六国—元", precision: "year" },
  regions: ["east-asia"],
  origin: "中国 · 甘肃敦煌",
  media: ["painting", "sculpture", "manuscript"],
  themes: ["religion", "myth", "text", "ornament"],
  summary: "以莫高窟壁画、彩塑与经卷，保存丝路上千年佛教图像的层叠。",
  description: "敦煌莫高窟从十六国到元代持续开凿，壁画与彩塑把印度、中亚、吐蕃与中原的图像传统叠在同一洞窟里。飞天、经变画、供养人像与藻井纹样共同构成叙事空间；藏经洞出土的经卷、绢画与文书则让图像与文本互相印证。",
  traits: ["洞窟壁画的连续叙事", "飞天与经变画", "彩塑与壁画结合", "矿物色与土红底", "多文化图像的叠层"],
  palette: ["#a33b2a", "#1f4f8b", "#c9a227", "#efe0b8", "#3f6b5a"],
  artists: ["无名画工"],
  works: [
    { title: "莫高窟第220窟壁画", year: "初唐" },
    { title: "第45窟彩塑", year: "盛唐" },
    { title: "藏经洞绢画", year: "9—10 世纪" }
  ],
  relations: [
    { target: "tibetan-thangka", type: "parallel" },
    { target: "blue-green-landscape", type: "influence" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/dunhuang.jpg",
    alt: "敦煌莫高窟飞天壁画",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dunhuang_mural"
  },
  sources: [
    { label: "Getty · Cave Temples of Dunhuang", url: "https://www.getty.edu/research/exhibitions_events/exhibitions/dunhuang/" },
    { label: "Britannica · Dunhuang", url: "https://www.britannica.com/place/Dunhuang" }
  ],
  keywords: ["敦煌", "莫高窟", "飞天", "壁画", "dunhuang"],
  updated: "2026-11"
},
{
  id: "coptic",
  name: { zh: "科普特艺术", en: "Coptic Art", aliases: ["科普特基督教艺术"] },
  category: "sacred",
  period: { start: 300, end: 700, label: "公元 300—700", precision: "century" },
  regions: ["africa", "west-central-asia"],
  origin: "埃及 · 尼罗河谷",
  media: ["painting", "textile", "sculpture", "manuscript"],
  themes: ["religion", "portrait"],
  summary: "把古埃及的正面律与基督教的圣像结合，眼睛格外大，空间格外平。",
  description: "埃及基督教化之后，本地工匠延续法尤姆肖像的传统，画出正面、大眼、几乎不带阴影的圣徒与圣母；纺织品上则是密集的葡萄藤、猎人与尼罗河动植物。科普特艺术是古埃及图像、希腊化写实与基督教象征之间的过渡带，也是埃塞俄比亚与拜占庭艺术的共同源头之一。",
  traits: ["正面律与超大的眼睛", "平面化的空间", "密集的织物纹样", "圣徒与修道院题材", "古埃及母题的延续"],
  palette: ["#8c3b2a", "#2e4a62", "#c9a227", "#e8ddc8", "#3f6b5a"],
  artists: ["无名修士与工匠"],
  works: [
    { title: "巴维特修道院壁画", year: "6—7 世纪" },
    { title: "科普特织物圆片", year: "5—7 世纪" },
    { title: "法尤姆式圣像", year: "6 世纪" }
  ],
  relations: [
    { target: "roman", type: "origin" },
    { target: "byzantine", type: "parallel" },
    { target: "ethiopian-christian", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/coptic.jpg", alt: "科普特圣像或织物", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Coptic art", url: "https://www.metmuseum.org/toah/hd/copt/hd_copt.htm" },
    { label: "Britannica · Coptic art", url: "https://www.britannica.com/art/Coptic-art" }
  ],
  keywords: ["科普特", "埃及", "基督教", "织物", "coptic"],
  updated: "2026-11"
},
{
  id: "armenian-manuscript",
  name: { zh: "亚美尼亚手抄本", en: "Armenian Manuscript Illumination", aliases: ["亚美尼亚细密画"] },
  category: "sacred",
  period: { start: 900, end: 1400, label: "9—14 世纪", precision: "century" },
  regions: ["west-central-asia"],
  origin: "亚美尼亚 · 修道院写经房",
  media: ["manuscript", "painting"],
  themes: ["religion", "myth"],
  summary: "在金底与几何边饰之间，用浓烈的红蓝与细密的卷草书写福音。",
  description: "亚美尼亚在 5 世纪创制字母后，修道院成为书籍生产的中心。手抄本以华丽的首字页、 Canon 表拱廊与整页细密画著称：金底、饱和的朱红与群青、几何化的边饰、扁平的人物。它同时吸收拜占庭与伊斯兰的装饰语汇，形成一种边界地带的独特混合。",
  traits: ["华丽的首字页", "拱廊式 Canon 表", "金底与饱和红蓝", "几何化边饰", "扁平的人物造型"],
  palette: ["#c9a227", "#8c3b2a", "#2e4a62", "#e8ddc8", "#3f6b5a"],
  artists: ["托罗斯·罗斯林", "无名修士"],
  works: [
    { title: "《罗斯林福音书》", year: "1262" },
    { title: "《埃奇米阿津福音书》", year: "989" },
    { title: "哈赫帕特修道院福音书", year: "13 世纪" },
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "insular", type: "parallel" },
    { target: "islamic-ornament", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/armenian-manuscript.jpg", alt: "亚美尼亚手抄本的首字页", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Armenian manuscripts", url: "https://www.metmuseum.org/toah/hd/arme/hd_arme.htm" },
    { label: "Britannica · Armenian art", url: "https://www.britannica.com/art/Armenian-art" }
  ],
  keywords: ["亚美尼亚", "手抄本", "细密画", "罗斯林", "armenian"],
  updated: "2026-11"
}
);
