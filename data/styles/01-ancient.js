window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "prehistoric-rock-art",
  name: { zh: "史前岩画", en: "Prehistoric Rock Art", aliases: ["洞穴壁画", "岩刻"] },
  category: "ancient",
  period: { start: -40000, end: -2000, label: "旧石器时代—新石器时代", precision: "circa" },
  regions: ["europe", "africa", "oceania", "global"],
  origin: "欧洲、非洲、亚洲与大洋洲",
  media: ["painting", "drawing"],
  themes: ["myth", "nature", "religion"],
  summary: "以矿物颜料与刻痕在岩石上记录动物、狩猎与仪式，形象叠压、随岩面起伏。",
  description: "旧石器时代的洞穴壁画与岩刻不是随意涂抹，而是与仪式、记忆和动物观察绑定的图像实践。画者利用岩壁的凸凹制造体积，反复在同一位置叠绘，形成今天看到的重影；动物多为侧面，几乎没有地面线，空间由形象之间的关系而非透视建立。",
  traits: ["动物以侧面呈现，极少地面线", "赭石、炭黑与高岭土构成三色系", "利用岩面凸凹塑造体积", "同一岩面反复叠绘，形成重影", "手印、刻线与喷绘并用"],
  palette: ["#8c3b2a", "#d9a441", "#1b1b1b", "#e8ddc8", "#6b6257"],
  artists: ["无名工匠"],
  works: [
    { title: "拉斯科洞穴壁画", year: "约前17000" },
    { title: "阿尔塔米拉洞穴壁画", year: "约前14000" },
    { title: "肖维洞穴壁画", year: "约前30000" }
  ],
  relations: [
    { target: "aboriginal-art", type: "parallel" },
    { target: "egyptian", type: "parallel" },
    { target: "celtic", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/prehistoric-rock-art.jpg",
    alt: "拉斯科洞穴中的野牛与马壁画",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"
  },
  sources: [
    { label: "UNESCO · Lascaux Cave", url: "https://whc.unesco.org/en/list/85/" },
    { label: "Britannica · Rock art", url: "https://www.britannica.com/art/rock-art" }
  ],
  keywords: ["史前", "岩画", "洞穴", "拉斯科", "cave painting", "rock art"],
  updated: "2026-11"
},
{
  id: "egyptian",
  name: { zh: "古埃及艺术", en: "Ancient Egyptian Art", aliases: ["法老艺术"] },
  category: "ancient",
  period: { start: -3100, end: -30, label: "法老时期", precision: "century" },
  regions: ["africa"],
  origin: "埃及 · 尼罗河谷",
  media: ["architecture", "painting", "sculpture", "metalwork"],
  themes: ["religion", "myth", "portrait", "text"],
  summary: "以正侧复合视点、等级比例与水平分层组织图像，服务王权、祭祀与来世。",
  description: "埃及艺术的核心不是“画得像”，而是让图像在永恒秩序中可读。人物头部侧面、眼睛正面、肩胸正面、双腿侧面被拼合为最清晰的角度；尺度按身份而非距离决定；场景以水平线分层登记，象形文字与图像互为注解。矿物颜料平涂、深色轮廓，使形象在数千年后仍然清楚。",
  traits: ["头侧、眼正、肩正的复合视点", "尺度由身份等级而非距离决定", "水平分层，形体沿基线排列", "矿物颜料平涂，深色轮廓收边", "图像与象形文字并列互注"],
  palette: ["#c9a227", "#1f4f8b", "#a33b2a", "#e8ddc8", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "纳尔迈调色板", year: "约前3100" },
    { title: "图坦卡蒙金面具", year: "约前1323" },
    { title: "阿布辛贝大神庙", year: "约前1264" }
  ],
  relations: [
    { target: "mesopotamian", type: "parallel" },
    { target: "greek-archaic", type: "influence" },
    { target: "prehistoric-rock-art", type: "parallel" },
    { target: "aegean-bronze", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/egyptian.jpg",
    alt: "图坦卡蒙金面具",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tutanchamun_Maske.jpg"
  },
  sources: [
    { label: "The Met · Egyptian Art", url: "https://www.metmuseum.org/about-the-met/collection-areas/egyptian-art" },
    { label: "Britannica · Egyptian art", url: "https://www.britannica.com/art/Egyptian-art" }
  ],
  keywords: ["埃及", "法老", "金字塔", "象形文字", "egyptian", "nile"],
  updated: "2026-11"
},
{
  id: "mesopotamian",
  name: { zh: "美索不达米亚艺术", en: "Mesopotamian Art", aliases: ["两河艺术", "苏美尔艺术"] },
  category: "ancient",
  period: { start: -3500, end: -539, label: "苏美尔—巴比伦—亚述", precision: "century" },
  regions: ["west-central-asia"],
  origin: "伊拉克 · 底格里斯河与幼发拉底河",
  media: ["architecture", "sculpture", "ceramics", "metalwork"],
  themes: ["myth", "religion", "politics", "text"],
  summary: "以泥砖、浮雕与楔形文字建立最早的城邦图像秩序，人物按身份排布。",
  description: "苏美尔、阿卡德、巴比伦与亚述共享一套以神庙和宫殿为核心的视觉制度。人物以侧面或正面排列，尺度随地位变化；滚筒印章把叙事压进可重复的微型图像；亚述浮雕则用连续画面记录战争与狩猎，让王权在墙壁上持续表演。",
  traits: ["人物侧面或正面，尺度按地位", "连续浮雕带叙述战事", "楔形文字与图像并置", "泥砖、琉璃砖与石雕", "滚筒印章的微型叙事"],
  palette: ["#b98a5a", "#1f4f8b", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "乌尔军旗", year: "约前2600" },
    { title: "汉谟拉比法典碑", year: "约前1754" },
    { title: "亚述巴尼拔猎狮浮雕", year: "约前645" }
  ],
  relations: [
    { target: "egyptian", type: "parallel" },
    { target: "greek-archaic", type: "influence" },
    { target: "sassanian", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/mesopotamian.jpg",
    alt: "乌尔军旗中的战争与宴饮场景",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Standard_of_Ur"
  },
  sources: [
    { label: "The Met · Mesopotamia", url: "https://www.metmuseum.org/toah/hd/mesu/hd_mesu.htm" },
    { label: "Britannica · Mesopotamian art", url: "https://www.britannica.com/art/Mesopotamian-art" }
  ],
  keywords: ["美索不达米亚", "苏美尔", "巴比伦", "亚述", "楔形文字", "mesopotamia"],
  updated: "2026-11"
},
{
  id: "aegean-bronze",
  name: { zh: "爱琴海青铜艺术", en: "Aegean Bronze Age Art", aliases: ["米诺斯艺术", "迈锡尼艺术", "基克拉迪艺术"] },
  category: "ancient",
  period: { start: -3200, end: -1100, label: "青铜时代", precision: "century" },
  regions: ["europe"],
  origin: "希腊 · 克里特、基克拉迪、迈锡尼",
  media: ["painting", "sculpture", "ceramics", "architecture"],
  themes: ["myth", "nature", "ornament"],
  summary: "以海洋生物、公牛与宫廷仪典为母题，流动曲线与鲜明色块构成爱琴海青铜视觉。",
  description: "基克拉迪的大理石偶像、米诺斯的宫殿壁画与迈锡尼的黄金面具共同构成爱琴海青铜艺术。形象强调轮廓与运动，人物腰部收紧、身体前倾；章鱼、海豚与百合以曲线填满器物表面，空间是装饰性的而非透视的。",
  traits: ["流动曲线与海洋母题", "腰部收紧的侧面人物", "平涂色块与强轮廓", "大理石偶像的几何简化", "黄金与青铜器物"],
  palette: ["#1f4f8b", "#c9a227", "#a33b2a", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "克诺索斯宫壁画", year: "约前1500" },
    { title: "基克拉迪大理石偶像", year: "约前2500" },
    { title: "迈锡尼金面具", year: "约前1500" }
  ],
  relations: [
    { target: "egyptian", type: "parallel" },
    { target: "greek-archaic", type: "influence" },
    { target: "nok", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/aegean-bronze.jpg",
    alt: "克诺索斯宫中的跳牛壁画",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Knossos_bull_leaping_fresco"
  },
  sources: [
    { label: "The Met · Aegean Art", url: "https://www.metmuseum.org/toah/hd/aege/hd_aege.htm" },
    { label: "Britannica · Aegean art", url: "https://www.britannica.com/art/Aegean-art" }
  ],
  keywords: ["爱琴海", "米诺斯", "迈锡尼", "基克拉迪", "克里特", "aegean"],
  updated: "2026-11"
},
{
  id: "greek-archaic",
  name: { zh: "希腊古风艺术", en: "Greek Archaic Art", aliases: ["古风时期", "黑绘陶"] },
  category: "ancient",
  period: { start: -900, end: -480, label: "几何—古风时期", precision: "century" },
  regions: ["europe"],
  origin: "希腊 · 雅典、科林斯",
  media: ["ceramics", "sculpture", "architecture"],
  themes: ["myth", "religion", "body"],
  summary: "以几何纹样、黑绘陶与古风微笑雕像建立希腊图像的早期秩序。",
  description: "几何风格把人物简化为三角形与同心圆；东方化时期引入狮、斯芬克斯与植物纹；黑绘陶在红底上以黑色剪影叙事，古风雕像则正面站立、嘴角上扬，衣褶与发式高度程式化。它是古典比例与解剖研究之前的“可读性优先”阶段。",
  traits: ["几何化人体与同心圆纹", "黑绘剪影与刻线", "正面站立、左脚前迈", "古风微笑与程式化发辫", "东方化动物母题"],
  palette: ["#c8722e", "#1b1b1b", "#d9a441", "#e8ddc8", "#3a2b25"],
  artists: ["埃克塞基亚斯", "索菲洛斯"],
  works: [
    { title: "弗朗索瓦花瓶", year: "约前570" },
    { title: "阿喀琉斯与埃阿斯掷骰子", year: "约前540" },
    { title: "苏尼翁库罗斯", year: "约前600" }
  ],
  relations: [
    { target: "mesopotamian", type: "origin" },
    { target: "egyptian", type: "origin" },
    { target: "greek-classical", type: "influence" },
    { target: "aegean-bronze", type: "origin" },
    { target: "etruscan", type: "influence" },
    { target: "scythian", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/greek-archaic.jpg",
    alt: "埃克塞基亚斯绘制的黑绘陶瓶",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ajax_Achilles_Exekias"
  },
  sources: [
    { label: "The Met · Archaic Greek", url: "https://www.metmuseum.org/toah/hd/argr/hd_argr.htm" },
    { label: "Britannica · Greek art", url: "https://www.britannica.com/art/Greek-art" }
  ],
  keywords: ["希腊", "古风", "黑绘", "陶瓶", "库罗斯", "archaic"],
  updated: "2026-11"
},
{
  id: "greek-classical",
  name: { zh: "希腊古典与希腊化", en: "Classical & Hellenistic Greek Art", aliases: ["古典时期", "希腊化时期"] },
  category: "ancient",
  period: { start: -480, end: -31, label: "古典—希腊化", precision: "century" },
  regions: ["europe", "west-central-asia"],
  origin: "希腊 · 雅典、罗德岛、帕加马",
  media: ["sculpture", "architecture", "painting"],
  themes: ["myth", "body", "politics"],
  summary: "以理想比例、对立平衡与戏剧性姿态，把人体与神庙变成可计算的秩序。",
  description: "古典时期追求比例与重心的平衡：多立克与爱奥尼柱式确立神庙骨架，青铜雕像以对立平衡让身体在静止中运动。希腊化时期转向夸张的肌肉、扭动的群体与强烈情绪，把古典秩序推向戏剧化，也为罗马与文艺复兴提供了可复制的范本。",
  traits: ["对立平衡与重心转移", "理想化比例与解剖", "柱式与三角山花", "衣褶随身体运动", "希腊化时期的夸张情绪"],
  palette: ["#e8ddc8", "#1f4f8b", "#c9a227", "#8a8174", "#1b1b1b"],
  artists: ["菲狄亚斯", "普拉克西特列斯", "留西波斯"],
  works: [
    { title: "帕特农神庙", year: "前447—432" },
    { title: "米洛的维纳斯", year: "约前150" },
    { title: "拉奥孔群像", year: "约前40" }
  ],
  relations: [
    { target: "greek-archaic", type: "origin" },
    { target: "roman", type: "origin" },
    { target: "italian-renaissance", type: "influence" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/greek-classical.jpg",
    alt: "帕特农神庙",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Parthenon"
  },
  sources: [
    { label: "The Met · Classical Greece", url: "https://www.metmuseum.org/toah/hd/grcl/hd_grcl.htm" },
    { label: "Britannica · Classical art", url: "https://www.britannica.com/art/Classical-art" }
  ],
  keywords: ["希腊", "古典", "希腊化", "帕特农", "雕塑", "classical"],
  updated: "2026-11"
},
{
  id: "etruscan",
  name: { zh: "伊特鲁里亚艺术", en: "Etruscan Art", aliases: ["伊特鲁里亚墓室壁画"] },
  category: "ancient",
  period: { start: -800, end: -100, label: "伊特鲁里亚文明", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 托斯卡纳、拉齐奥",
  media: ["painting", "sculpture", "ceramics", "metalwork"],
  themes: ["religion", "myth", "genre"],
  summary: "以墓室壁画、赤陶与青铜器物保存前罗马意大利的活泼图像世界。",
  description: "伊特鲁里亚艺术最完整地保存在墓葬中：壁画以鲜艳的矿物色描绘宴会、舞蹈与狩猎，人物动作松弛、表情直接；赤陶棺盖上的人物斜倚取食，青铜与金器则显示与希腊、近东的贸易联系。它既吸收希腊母题，又保留了更日常、更身体化的趣味。",
  traits: ["墓室壁画的宴饮与舞蹈", "松弛的斜倚姿态", "鲜艳平涂与深轮廓", "赤陶与青铜器物", "希腊母题的本地化"],
  palette: ["#a33b2a", "#c9a227", "#1f4f8b", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "塔尔奎尼亚豹之墓壁画", year: "约前470" },
    { title: "韦伊的阿波罗像", year: "约前500" },
    { title: "切尔韦泰里陶棺", year: "约前520" }
  ],
  relations: [
    { target: "greek-archaic", type: "origin" },
    { target: "roman", type: "influence" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/etruscan.jpg",
    alt: "塔尔奎尼亚墓室壁画中的宴饮场景",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tomb_of_the_Leopards"
  },
  sources: [
    { label: "The Met · Etruscan Art", url: "https://www.metmuseum.org/toah/hd/etru/hd_etru.htm" },
    { label: "Britannica · Etruscan art", url: "https://www.britannica.com/art/Etruscan-art" }
  ],
  keywords: ["伊特鲁里亚", "墓室壁画", "赤陶", "意大利", "etruscan"],
  updated: "2026-11"
},
{
  id: "roman",
  name: { zh: "古罗马艺术", en: "Roman Art", aliases: ["罗马帝国艺术", "庞贝壁画"] },
  category: "ancient",
  period: { start: -509, end: 476, label: "共和国—帝国", precision: "century" },
  regions: ["europe", "west-central-asia", "africa"],
  origin: "意大利 · 罗马",
  media: ["architecture", "sculpture", "painting", "metalwork"],
  themes: ["politics", "myth", "portrait", "city"],
  summary: "以混凝土拱券、写实肖像与叙事浮雕把帝国疆域变成可复制的视觉系统。",
  description: "罗马艺术把希腊形式转为工程与治理的工具：拱券与穹顶创造大跨度内部空间，肖像雕刻追求可辨认的个体特征，纪功柱与凯旋门用连续浮雕叙述战事。庞贝壁画则以四种风格记录室内空间的幻觉实验，从仿大理石到打开“画外风景”。",
  traits: ["拱券、穹顶与混凝土", "写实肖像与年龄痕迹", "连续叙事浮雕", "庞贝壁画的透视幻觉", "马赛克与壁画装饰"],
  palette: ["#b98a5a", "#7d1f2a", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "万神殿", year: "约125" },
    { title: "图拉真纪功柱", year: "113" },
    { title: "庞贝神秘别墅壁画", year: "约前60" }
  ],
  relations: [
    { target: "greek-classical", type: "influence" },
    { target: "byzantine", type: "influence" },
    { target: "italian-renaissance", type: "influence" },
    { target: "etruscan", type: "origin" },
    { target: "celtic", type: "parallel" },
    { target: "early-christian", type: "influence" },
    { target: "coptic", type: "influence" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/roman.jpg",
    alt: "罗马万神殿内部穹顶",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Pantheon_Rome"
  },
  sources: [
    { label: "The Met · Roman Art", url: "https://www.metmuseum.org/toah/hd/romr/hd_romr.htm" },
    { label: "Britannica · Roman art", url: "https://www.britannica.com/art/Roman-art" }
  ],
  keywords: ["罗马", "万神殿", "庞贝", "拱券", "肖像", "roman"],
  updated: "2026-11"
},
{
  id: "celtic",
  name: { zh: "凯尔特艺术", en: "Celtic Art", aliases: ["拉坦诺艺术", "岛屿凯尔特"] },
  category: "ancient",
  period: { start: -500, end: 500, label: "铁器时代—早期中世纪", precision: "century" },
  regions: ["europe"],
  origin: "中欧、不列颠与爱尔兰",
  media: ["metalwork", "sculpture", "manuscript"],
  themes: ["ornament", "myth", "nature"],
  summary: "以曲线缠绕、动物变形与负空间构成前基督教欧洲的几何有机纹样。",
  description: "凯尔特艺术的核心是可无限延展的曲线：金属器物上的涡卷、结绳与动物肢体相互穿插，负空间与实体同等重要。岛屿凯尔特后来把这种语法带入手抄本，形成中世纪装饰字母的源头之一；它不追求对称，而追求在流动中保持平衡。",
  traits: ["涡卷与结绳曲线", "动物肢体变形与互锁", "负空间与实体等重", "金属器物的镶嵌与錾刻", "手抄本装饰字母"],
  palette: ["#c9a227", "#3f6b5a", "#7d1f2a", "#e8ddc8", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "巴特西盾", year: "约前350" },
    { title: "凯尔经", year: "约800" },
    { title: "贡德斯特鲁普大锅", year: "约前100" }
  ],
  relations: [
    { target: "prehistoric-rock-art", type: "parallel" },
    { target: "insular", type: "influence" },
    { target: "roman", type: "parallel" },
    { target: "scythian", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/celtic.jpg",
    alt: "凯尔经中的装饰字母页",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Book_of_Kells"
  },
  sources: [
    { label: "The Met · Celtic Art", url: "https://www.metmuseum.org/toah/hd/celt/hd_celt.htm" },
    { label: "Britannica · Celtic art", url: "https://www.britannica.com/art/Celtic-art" }
  ],
  keywords: ["凯尔特", "结绳", "涡卷", "凯尔经", "celtic", "knotwork"],
  updated: "2026-11"
},
{
  id: "scythian",
  name: { zh: "斯基泰动物风格", en: "Scythian Animal Style", aliases: ["欧亚草原动物风格"] },
  category: "ancient",
  period: { start: -700, end: -200, label: "斯基泰时期", precision: "century" },
  regions: ["west-central-asia", "europe"],
  origin: "欧亚草原 · 黑海北岸至阿尔泰",
  media: ["metalwork", "textile", "sculpture"],
  themes: ["nature", "myth", "body"],
  summary: "以金器上的动物搏斗、蜷曲鹿角与身体变形，构成欧亚草原的流动风格。",
  description: "斯基泰动物风格把猛兽、鹿、马与鹰简化为可弯曲的 S 形，动物的角、尾与肢体常被拉长成装饰线条。金器、马具与纹身共享这套语法，随着草原贸易与迁徙横跨欧亚；它既标记身份，也让器物在佩戴与移动中产生节奏。",
  traits: ["动物搏斗与捕食母题", "蜷曲鹿角与 S 形身体", "金器錾刻与浮雕", "身体纹样与马具装饰", "可弯曲的装饰性解剖"],
  palette: ["#c9a227", "#7d1f2a", "#3f6b5a", "#e8ddc8", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "斯基泰金鹿", year: "约前400" },
    { title: "库尔奥巴金梳", year: "约前400" },
    { title: "巴泽雷克地毯", year: "约前300" }
  ],
  relations: [
    { target: "celtic", type: "parallel" },
    { target: "greek-archaic", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/scythian.jpg",
    alt: "斯基泰金鹿饰牌",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Scythian_gold_deer"
  },
  sources: [
    { label: "The Met · Scythian Art", url: "https://www.metmuseum.org/toah/hd/scyt/hd_scyt.htm" },
    { label: "Britannica · Scythian art", url: "https://www.britannica.com/art/Scythian-art" }
  ],
  keywords: ["斯基泰", "草原", "金器", "动物风格", "scythian"],
  updated: "2026-11"
},
{
  id: "nok",
  name: { zh: "诺克艺术", en: "Nok Art", aliases: ["诺克赤陶"] },
  category: "ancient",
  period: { start: -1000, end: 300, label: "诺克文化", precision: "century" },
  regions: ["africa"],
  origin: "尼日利亚 · 卡杜纳",
  media: ["sculpture", "ceramics"],
  themes: ["portrait", "religion", "body"],
  summary: "以三角形眼睛、夸张发式与穿孔瞳孔构成西非最早的陶塑人像传统。",
  description: "诺克文化的赤陶人像多为头胸像，五官以几何方式概括：三角形或椭圆的眼睛、穿孔的瞳孔、厚唇与复杂发式。它们可能是祖先或权贵形象，显示撒哈拉以南非洲早期成熟的塑形与烧制技术，也影响了后来的伊费与贝宁传统。",
  traits: ["三角形/椭圆眼与穿孔瞳孔", "夸张发式与头饰", "头身比例偏大", "赤陶手塑与粗糙表面", "几何化五官"],
  palette: ["#a35b3a", "#8a6a45", "#d9a441", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "诺克赤陶头像", year: "约前500" },
    { title: "诺克坐姿人像", year: "约前500" }
  ],
  relations: [
    { target: "olmec", type: "parallel" },
    { target: "aegean-bronze", type: "parallel" },
    { target: "moche", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/nok.jpg",
    alt: "诺克赤陶人像",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nok_terracotta"
  },
  sources: [
    { label: "The Met · Nok", url: "https://www.metmuseum.org/toah/hd/nok/hd_nok.htm" },
    { label: "Britannica · Nok culture", url: "https://www.britannica.com/place/Nok-culture" }
  ],
  keywords: ["诺克", "尼日利亚", "赤陶", "非洲", "nok"],
  updated: "2026-11"
},
{
  id: "olmec",
  name: { zh: "奥尔梅克艺术", en: "Olmec Art", aliases: ["巨石头像"] },
  category: "ancient",
  period: { start: -1200, end: -400, label: "奥尔梅克文明", precision: "century" },
  regions: ["latin-america"],
  origin: "墨西哥 · 韦拉克鲁斯、塔巴斯科",
  media: ["sculpture", "ceramics", "metalwork"],
  themes: ["myth", "religion", "portrait"],
  summary: "以巨石头像、美洲豹人与玉器，建立中美洲最早的权力图像体系。",
  description: "奥尔梅克艺术把统治者表现为巨石头像，戴头盔、宽鼻厚唇；美洲豹人、羽蛇与婴儿神等母题在玉器、陶器与浮雕中反复出现。它的图像语法后来被玛雅与特奥蒂瓦坎继承，成为中美洲共享的视觉底层。",
  traits: ["玄武岩巨石头像", "美洲豹人混合形象", "玉器的深绿与抛光", "对称的正面构图", "浮雕中的权力符号"],
  palette: ["#3f6b5a", "#1b1b1b", "#8a6a45", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "圣洛伦索巨石头像", year: "约前900" },
    { title: "拉斯博卡斯石碑", year: "约前900" },
    { title: "奥尔梅克玉面具", year: "约前600" }
  ],
  relations: [
    { target: "maya", type: "influence" },
    { target: "nok", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/olmec.jpg",
    alt: "奥尔梅克巨石头像",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Olmec_colossal_head"
  },
  sources: [
    { label: "The Met · Olmec Art", url: "https://www.metmuseum.org/toah/hd/olme/hd_olme.htm" },
    { label: "Britannica · Olmec", url: "https://www.britannica.com/place/Olmec" }
  ],
  keywords: ["奥尔梅克", "中美洲", "巨石头像", "玉器", "olmec"],
  updated: "2026-11"
},
{
  id: "maya",
  name: { zh: "玛雅艺术", en: "Maya Art", aliases: ["古典玛雅"] },
  category: "ancient",
  period: { start: 250, end: 1500, label: "古典期—后古典期", precision: "century" },
  regions: ["latin-america"],
  origin: "墨西哥、危地马拉、伯利兹、洪都拉斯",
  media: ["architecture", "sculpture", "painting", "ceramics", "manuscript"],
  themes: ["myth", "religion", "politics", "text"],
  summary: "以石灰岩城市、浮雕文字与壁画，把宇宙秩序、王权与历法编进建筑。",
  description: "玛雅艺术把建筑、雕塑与文字合成一套可读的纪念性程序：金字塔台阶与神庙朝向对应天体，门楣与石碑上的浮雕记录统治者即位与战争，壁画以矿物色描绘宫廷与神话。文字与图像互相补足，观看一块石碑等于阅读一段政治与宇宙论。",
  traits: ["金字塔与神庙的天文朝向", "浮雕中的王权叙事", "玛雅文字与图像并置", "矿物蓝与铁的鲜明色", "羽蛇、面具与几何纹"],
  palette: ["#2e4a62", "#a33b2a", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["无名工匠"],
  works: [
    { title: "帕伦克铭文神庙", year: "约690" },
    { title: "博南帕克壁画", year: "约790" },
    { title: "德累斯顿抄本", year: "约1200" }
  ],
  relations: [
    { target: "olmec", type: "origin" },
    { target: "mexican-muralism", type: "influence" },
    { target: "moche", type: "parallel" },
    { target: "teotihuacan", type: "parallel" },
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/maya.jpg",
    alt: "博南帕克壁画中的宫廷场景",
    credit: "待抓取",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bonampak_mural"
  },
  sources: [
    { label: "The Met · Maya", url: "https://www.metmuseum.org/toah/hd/maya/hd_maya.htm" },
    { label: "Britannica · Maya art", url: "https://www.britannica.com/art/Maya-art" }
  ],
  keywords: ["玛雅", "中美洲", "金字塔", "象形文字", "壁画", "maya"],
  updated: "2026-11"
},
{
  id: "aboriginal-art",
  name: { zh: "澳大利亚原住民绘画", en: "Australian Aboriginal Painting", aliases: ["Papunya Tula", "点画"] },
  category: "ancient",
  period: { start: -40000, end: null, label: "远古—今", precision: "circa" },
  regions: ["oceania"],
  origin: "澳大利亚 · 中部沙漠与阿纳姆地",
  media: ["painting", "drawing", "textile"],
  themes: ["myth", "nature", "religion", "identity"],
  summary: "以点、线、圈与身体彩绘承载“梦世纪”地图，把土地、祖先与叙事叠在同一画面。",
  description: "澳大利亚原住民绘画不是风景再现，而是知识地图：点表示水源、动物足迹或沙地，同心圆表示营地或圣地，画面常需配合歌谣与仪式才能读解。20 世纪 Papunya Tula 运动把沙画与身体彩绘转译为丙烯画布，成为当代原住民艺术的核心，也引发关于授权与神圣知识的持续讨论。",
  traits: ["点阵与同心圆地图", "俯视、无地平线", "矿物色与有限色盘", "叙事与歌谣绑定", "沙画/树皮画/丙烯的媒介转换"],
  palette: ["#a33b2a", "#d9a441", "#1b1b1b", "#e8ddc8", "#8a6a45"],
  artists: ["克利福德·波萨姆·贾帕尔贾里", "艾米丽·卡梅·金瓦雷", "罗弗·托马斯"],
  works: [
    { title: "《乌托邦泛神论》", year: "1981" },
    { title: "Papunya Tula 壁画", year: "1971" },
    { title: "阿纳姆地树皮画", year: "20 世纪" }
  ],
  relations: [
    { target: "prehistoric-rock-art", type: "parallel" },
    { target: "ndebele-wall-painting", type: "parallel" }
  ],
  preview: {
    kind: "image",
    src: "assets/img/styles/aboriginal-art.jpg",
    alt: "澳大利亚原住民点画",
    credit: "待抓取",
    license: "CC BY-SA",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aboriginal_art"
  },
  sources: [
    { label: "National Gallery of Australia · Aboriginal art", url: "https://nga.gov.au/collections/aboriginal-torres-strait-islander-art/" },
    { label: "Britannica · Australian Aboriginal art", url: "https://www.britannica.com/art/Australian-Aboriginal-art" }
  ],
  keywords: ["原住民", "澳大利亚", "点画", "梦世纪", "aboriginal", "papunya"],
  updated: "2026-11"
},
{
  id: "moche",
  name: { zh: "莫切艺术", en: "Moche Art", aliases: ["莫奇卡艺术"] },
  category: "ancient",
  period: { start: 100, end: 800, label: "公元 100—800", precision: "century" },
  regions: ["latin-america"],
  origin: "秘鲁 · 北部海岸",
  media: ["ceramics", "metalwork", "mural"],
  themes: ["myth", "religion", "portrait", "politics"],
  summary: "把神话、战争与肖像画在马镫形陶壶上，线条像连环画一样连续。",
  description: "莫切人在秘鲁北岸建造土砖金字塔，用陶器与壁画记录仪式与战争。他们的马镫形陶壶既是器物也是画面：赭红、米白与黑三色勾勒出人物、神祇与动物，叙事连续、细节繁密；还有高度写实的肖像壶，记录个体的面部特征与身份。",
  traits: ["马镫形陶壶的立体画面", "赭红、米白、黑三色", "连续叙事的线描", "写实的人物肖像壶", "神祇与战争题材"],
  palette: ["#8c3b2a", "#e8ddc8", "#1b1b1b", "#c9a227", "#5c554a"],
  artists: ["无名工匠"],
  works: [
    { title: "莫切肖像陶壶", year: "300–600" },
    { title: "《斩首者》陶瓶", year: "300–700" },
    { title: "太阳金字塔壁画", year: "100–600" }
  ],
  relations: [
    { target: "maya", type: "parallel" },
    { target: "nok", type: "parallel" },
    { target: "teotihuacan", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/moche.jpg", alt: "莫切肖像陶壶", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Moche", url: "https://www.metmuseum.org/toah/hd/moch/hd_moch.htm" },
    { label: "Britannica · Moche", url: "https://www.britannica.com/topic/Moche" }
  ],
  keywords: ["莫切", "秘鲁", "陶壶", "肖像", "moche"],
  updated: "2026-11"
},
{
  id: "teotihuacan",
  name: { zh: "特奥蒂瓦坎艺术", en: "Teotihuacan Art", aliases: ["特奥蒂瓦坎壁画"] },
  category: "ancient",
  period: { start: 100, end: 700, label: "公元 100—700", precision: "century" },
  regions: ["latin-america"],
  origin: "墨西哥 · 特奥蒂瓦坎",
  media: ["mural", "architecture", "sculpture"],
  themes: ["myth", "religion", "nature"],
  summary: "以重复的几何母题与平涂色带，把整座城市变成一幅壁画。",
  description: "特奥蒂瓦坎是前哥伦布时期美洲最大的城市，其艺术以建筑与壁画为主：羽蛇、雨神、猫科动物与程式化的人形被组织成水平色带，轮廓粗重、色彩平涂，几乎没有透视。图像服务于公共仪式与宇宙秩序，而不是个人表达；这种克制的几何感影响了后来整个中美洲。",
  traits: ["水平分层的色带构图", "粗重的黑色轮廓", "平涂的矿物色", "重复的宗教母题", "建筑与壁画一体"],
  palette: ["#8c3b2a", "#2e4a62", "#c9a227", "#e8ddc8", "#3f6b5a"],
  artists: ["无名工匠"],
  works: [
    { title: "羽蛇神庙", year: "150–250" },
    { title: "特潘蒂特拉壁画", year: "450–650" },
    { title: "太阳金字塔", year: "100–200" }
  ],
  relations: [
    { target: "maya", type: "parallel" },
    { target: "mexican-muralism", type: "influence" },
    { target: "moche", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/teotihuacan.jpg", alt: "特奥蒂瓦坎壁画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Teotihuacan", url: "https://www.metmuseum.org/toah/hd/teot/hd_teot.htm" },
    { label: "Britannica · Teotihuacán", url: "https://www.britannica.com/place/Teotihuacan" }
  ],
  keywords: ["特奥蒂瓦坎", "墨西哥", "壁画", "羽蛇", "teotihuacan"],
  updated: "2026-11"
},
{
  id: "sassanian",
  name: { zh: "萨珊艺术", en: "Sasanian Art", aliases: ["萨珊波斯艺术"] },
  category: "ancient",
  period: { start: 224, end: 651, label: "公元 224—651", precision: "year" },
  regions: ["west-central-asia"],
  origin: "伊朗 · 泰西封",
  media: ["sculpture", "metalwork", "textile", "architecture"],
  themes: ["politics", "myth", "nature", "religion"],
  summary: "正面端坐的君王、连珠纹与猎狮，定义了波斯的宫廷图像。",
  description: "萨珊王朝把王权塑造成一套可视的仪式：岩石浮雕里君王正面骑马、敌人伏于马下；银盘上猎狮与宴饮的场景以连珠纹围边；织物上的对称动物纹样随丝路传播到欧洲与东亚。这套图像后来被伊斯兰艺术大量继承。",
  traits: ["正面或侧身的王权图像", "连珠纹边饰", "对称的动物纹样", "金属器的高浮雕", "猎狮与宴饮题材"],
  palette: ["#c9a227", "#8c3b2a", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["无名工匠"],
  works: [
    { title: "《霍尔木兹二世猎狮银盘》", year: "4 世纪" },
    { title: "塔克·布斯坦岩雕", year: "4 世纪" },
    { title: "萨珊连珠纹锦", year: "6–7 世纪" }
  ],
  relations: [
    { target: "mesopotamian", type: "origin" },
    { target: "byzantine", type: "parallel" },
    { target: "islamic-ornament", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/sassanian.jpg", alt: "萨珊银盘或岩雕", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Sasanian", url: "https://www.metmuseum.org/toah/hd/sasa/hd_sasa.htm" },
    { label: "Britannica · Sasanian art", url: "https://www.britannica.com/art/Sasanian-art" }
  ],
  keywords: ["萨珊", "波斯", "连珠纹", "银盘", "sasanian"],
  updated: "2026-11"
}
);
