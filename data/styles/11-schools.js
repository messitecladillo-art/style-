window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
/* 画派与团体：以师承、地域或宣言组织起来的创作群体。
   与“风格”不同，画派强调成员、传承与共同主张，边界常与风格互相覆盖。 */
window.ART_ATLAS.styles.push(
{
  id: "kano-school",
  name: { zh: "狩野派", en: "Kano School", aliases: ["狩野派障壁画"] },
  category: "school",
  period: { start: 1450, end: 1900, label: "室町—江户", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都、江户",
  media: ["painting"],
  themes: ["nature", "myth", "politics", "ornament"],
  summary: "以汉画题材、强劲墨线与金地装饰，垄断日本武家障壁画四百年。",
  description: "狩野派是日本最持久的职业画师家族，以中国水墨题材（龙、虎、松、梅、山水）结合日本的金地与大屏风，为城堡、寺院与宫廷制作障壁画。它建立严格的作坊训练与粉本传承，既能作出雄浑的巨幅，也能收敛为克制的水墨。",
  traits: ["强劲墨线与金地", "大屏风的装饰性构图", "中国题材的日本化", "粉本与作坊传承", "武家趣味的雄浑"],
  palette: ["#c9a227", "#1b1b1b", "#3f6b5a", "#e8ddc8", "#7d1f2a"],
  artists: ["狩野永德", "狩野探幽"],
  works: [
    { title: "《唐狮子屏风》", year: "16 世纪" },
    { title: "《洛中洛外图屏风》", year: "16 世纪" }
  ],
  relations: [
    { target: "court-painting", type: "origin" },
    { target: "rinpa", type: "parallel" },
    { target: "nanga", type: "parallel" },
    { target: "tosa-school", type: "parallel" },
    { target: "maruyama-shijo", type: "influence" },
    { target: "zhepai", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/kano-school.jpg", alt: "狩野派金地屏风", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kano_school_screen" },
  sources: [
    { label: "The Met · Kano School", url: "https://www.metmuseum.org/toah/hd/kano/hd_kano.htm" },
    { label: "Britannica · Kano school", url: "https://www.britannica.com/art/Kano-school" }
  ],
  keywords: ["狩野派", "障壁画", "金地", "日本", "kano"],
  updated: "2026-11"
},
{
  id: "rinpa",
  name: { zh: "琳派", en: "Rinpa", aliases: ["光琳派"] },
  category: "school",
  period: { start: 1600, end: 1800, label: "江户时代", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都",
  media: ["painting", "ceramics", "textile"],
  themes: ["nature", "ornament", "myth"],
  summary: "以金箔、矿物色与重复纹样，把四季花木压缩成大胆的平面构成。",
  description: "琳派由俵屋宗达开创、尾形光琳得名，把古典文学与四季花木转成高度装饰的平面：金箔作底，矿物色平涂，流水、花瓣与云用“溜込”法让颜色自然积叠。它不追求纵深，而追求图案的节奏与大面积的留白，影响日本设计直到今天。",
  traits: ["金箔底与矿物色", "重复纹样与溜込法", "大胆裁切与留白", "四季花木母题", "平面化装饰构图"],
  palette: ["#c9a227", "#1f4f8b", "#7d1f2a", "#e8ddc8", "#3f6b5a"],
  artists: ["俵屋宗达", "尾形光琳", "酒井抱一"],
  works: [
    { title: "《红白梅图屏风》", year: "1710s" },
    { title: "《风神雷神图屏风》", year: "17 世纪" },
    { title: "《夏秋草图屏风》", year: "19 世纪" }
  ],
  relations: [
    { target: "kano-school", type: "parallel" },
    { target: "ukiyo-e", type: "parallel" },
    { target: "nihonga", type: "influence" },
    { target: "nanga", type: "parallel" },
    { target: "tosa-school", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/rinpa.jpg", alt: "尾形光琳《红白梅图屏风》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Korin_Red_and_White_Plum_Blossoms" },
  sources: [
    { label: "The Met · Rinpa", url: "https://www.metmuseum.org/toah/hd/rinp/hd_rinp.htm" },
    { label: "Britannica · Rinpa", url: "https://www.britannica.com/art/Rinpa" }
  ],
  keywords: ["琳派", "光琳", "宗达", "金箔", "rinpa"],
  updated: "2026-11"
},
{
  id: "nanga",
  name: { zh: "南画", en: "Nanga", aliases: ["文人画", "Bunjinga"] },
  category: "school",
  period: { start: 1700, end: 1900, label: "江户时代", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都、大阪",
  media: ["painting", "drawing"],
  themes: ["landscape", "nature", "text"],
  summary: "以中国文人画为范本，用自由笔触与诗书画结合表达个人性情。",
  description: "南画是江户中期日本画家通过画谱与诗文集间接学习中国文人画的结果。他们无法亲历中国，却以临摹、想象与本地风景重组笔墨：山水、兰竹、人物配上题诗，笔触比中国文人画更自由、更个人，也更容易走向奇崛。",
  traits: ["水墨为主，自由笔触", "诗书画一体", "山水与兰竹题材", "临摹画谱的想象性", "个人性情优先"],
  palette: ["#1b1b1b", "#5c554a", "#8a8174", "#e8ddc8", "#3f6b5a"],
  artists: ["池大雅", "与谢芜村", "富冈铁斋"],
  works: [
    { title: "《山水图》", year: "18 世纪" },
    { title: "《十便十宜图》", year: "1771" }
  ],
  relations: [
    { target: "literati-painting", type: "origin" },
    { target: "rinpa", type: "parallel" },
    { target: "nihonga", type: "influence" },
    { target: "ink-wash", type: "origin" },
    { target: "kano-school", type: "parallel" },
    { target: "maruyama-shijo", type: "parallel" },
    { target: "songjiang-school", type: "parallel" },
    { target: "yangzhou-eight", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/nanga.jpg", alt: "池大雅的水墨山水", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nanga_painting" },
  sources: [
    { label: "The Met · Nanga", url: "https://www.metmuseum.org/toah/hd/nang/hd_nang.htm" },
    { label: "Britannica · Nanga", url: "https://www.britannica.com/art/Nanga" }
  ],
  keywords: ["南画", "文人画", "池大雅", "芜村", "nanga"],
  updated: "2026-11"
},
{
  id: "venetian-school",
  name: { zh: "威尼斯画派", en: "Venetian School", aliases: ["威尼斯派"] },
  category: "school",
  period: { start: 1450, end: 1600, label: "15—16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 威尼斯",
  media: ["painting"],
  themes: ["religion", "portrait", "myth", "nature"],
  summary: "以色彩而非素描建形，用油彩的透明层次造出湿润的光与空气。",
  description: "威尼斯画派把油画材料的长处推到极致：先在画布上铺色，再用透明罩染层层叠加，形体由色彩关系而非轮廓线建立。湿润的空气、丝绸的质感与人物肌肤的温度成为主题本身。贝利尼一家奠定基础，乔尔乔内与提香把它变成欧洲最富丽的绘画语言，丁托列托与委罗内塞则把它推向巨大的墙面。",
  traits: ["色彩优先于素描", "透明罩染层层叠加", "湿润空气与反光", "丝绸与肌肤的质感", "大画面、多人物的舞台感"],
  palette: ["#8c3b2a", "#c9a227", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["乔凡尼·贝利尼", "提香", "丁托列托", "委罗内塞"],
  works: [
    { title: "《圣母升天》", year: "1516–18" },
    { title: "《乌尔比诺的维纳斯》", year: "1538" },
    { title: "《迦拿的婚礼》", year: "1563" }
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "florentine-school", type: "parallel" },
    { target: "baroque", type: "influence" },
    { target: "flemish-school", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/venetian-school.jpg", alt: "提香或委罗内塞的威尼斯画派油画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "National Gallery · Venetian school", url: "https://www.nationalgallery.org.uk/paintings/glossary/venetian-school" },
    { label: "Britannica · Venetian school", url: "https://www.britannica.com/art/Venetian-school" }
  ],
  keywords: ["威尼斯", "提香", "色彩", "油画", "venetian", "titian"],
  updated: "2026-11"
},
{
  id: "florentine-school",
  name: { zh: "佛罗伦萨画派", en: "Florentine School", aliases: ["佛罗伦萨派"] },
  category: "school",
  period: { start: 1400, end: 1600, label: "15—16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 佛罗伦萨",
  media: ["painting", "drawing"],
  themes: ["religion", "portrait", "myth"],
  summary: "以素描与透视立骨，把人物放进可测量的空间里。",
  description: "佛罗伦萨画派相信绘画的根基是素描（disegno）与透视：先解决形体结构与空间秩序，再谈色彩。马萨乔用单一灭点统一画面，波提切利把线条变成韵律，达·芬奇与米开朗基罗把解剖与构图推到极致。它与威尼斯画派构成意大利文艺复兴的两条主线，一个重“形”，一个重“色”。",
  traits: ["素描优先，轮廓清晰", "线性透视与可测空间", "解剖准确的人体", "金字塔式构图", "理性、克制的色彩"],
  palette: ["#8a6a45", "#2e4a62", "#c8392b", "#e8ddc8", "#3a2b25"],
  artists: ["马萨乔", "波提切利", "达·芬奇", "米开朗基罗"],
  works: [
    { title: "《纳税银》", year: "1425" },
    { title: "《维纳斯的诞生》", year: "1485" },
    { title: "《蒙娜丽莎》", year: "1503–19" }
  ],
  relations: [
    { target: "gothic", type: "origin" },
    { target: "sienese-school", type: "parallel" },
    { target: "italian-renaissance", type: "influence" },
    { target: "venetian-school", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/florentine-school.jpg", alt: "佛罗伦萨画派的文艺复兴绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Florentine school", url: "https://www.britannica.com/art/Florentine-school" },
    { label: "The Met · Italian Renaissance", url: "https://www.metmuseum.org/toah/hd/itas/hd_itas.htm" }
  ],
  keywords: ["佛罗伦萨", "素描", "透视", "文艺复兴", "florentine"],
  updated: "2026-11"
},
{
  id: "sienese-school",
  name: { zh: "锡耶纳画派", en: "Sienese School", aliases: ["锡耶纳派"] },
  category: "school",
  period: { start: 1250, end: 1450, label: "13—15 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 锡耶纳",
  media: ["painting"],
  themes: ["religion", "myth"],
  summary: "金底、修长身形与甜美的线条，把宗教场面变成抒情诗。",
  description: "锡耶纳画派与佛罗伦萨同期，却走了一条相反的路：不追求解剖与透视，而保留拜占庭式的金底、修长的比例与流动的轮廓线，把空间压平以换取装饰性与情感强度。杜乔的圣母像与洛伦泽蒂兄弟的市政权寓言，一柔一刚，共同定义了这座城市的视觉气质。",
  traits: ["金底与平面化空间", "修长的人物比例", "流动的轮廓线", "装饰性图案与织锦", "抒情而非叙事"],
  palette: ["#c9a227", "#8c3b2a", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["杜乔", "西蒙内·马蒂尼", "安布罗吉奥·洛伦泽蒂"],
  works: [
    { title: "《庄严圣母》", year: "1308–11" },
    { title: "《受胎告知》", year: "1333" },
    { title: "《好政府的寓言》", year: "1338–39" }
  ],
  relations: [
    { target: "byzantine", type: "origin" },
    { target: "florentine-school", type: "parallel" },
    { target: "gothic", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/sienese-school.jpg", alt: "锡耶纳画派的金底宗教画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Sienese school", url: "https://www.britannica.com/art/Sienese-school" },
    { label: "The Met · Sienese Painting", url: "https://www.metmuseum.org/toah/hd/sien/hd_sien.htm" }
  ],
  keywords: ["锡耶纳", "金底", "杜乔", "sienese"],
  updated: "2026-11"
},
{
  id: "flemish-school",
  name: { zh: "佛兰德斯画派", en: "Flemish School", aliases: ["佛兰德斯巴洛克"] },
  category: "school",
  period: { start: 1600, end: 1700, label: "17 世纪", precision: "century" },
  regions: ["europe"],
  origin: "南尼德兰 · 安特卫普",
  media: ["painting"],
  themes: ["religion", "portrait", "myth", "nature"],
  summary: "以鲁本斯的肉体与动势为核心，把巴洛克变成一场体量巨大的演出。",
  description: "佛兰德斯画派接续早期尼德兰的油画技术，在反宗教改革的天主教市场中转向巨幅祭坛画与宫廷装饰。鲁本斯把米开朗基罗的体量与威尼斯的光色合并，笔触外露、肌肉滚动；凡·戴克把同一套语言压缩成优雅的肖像；约尔丹斯则保留粗朴的民间气息。",
  traits: ["饱满的肉体与动势", "外露的笔触", "对角线构图", "暖调与高光", "巨幅祭坛与宫廷装饰"],
  palette: ["#8c3b2a", "#c9a227", "#e8ddc8", "#3a2b25", "#5c554a"],
  artists: ["鲁本斯", "凡·戴克", "约尔丹斯"],
  works: [
    { title: "《下十字架》", year: "1612–14" },
    { title: "《查理一世骑马像》", year: "1637–38" },
    { title: "《豆王宴》", year: "1638" }
  ],
  relations: [
    { target: "early-netherlandish", type: "origin" },
    { target: "baroque", type: "parallel" },
    { target: "dutch-golden-age", type: "influence" },
    { target: "venetian-school", type: "origin" }
  ],
  preview: { kind: "image", src: "assets/img/styles/flemish-school.jpg", alt: "鲁本斯一系的佛兰德斯巴洛克绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Flemish art", url: "https://www.britannica.com/art/Flemish-art" },
    { label: "Royal Museums · Flemish Primitives", url: "https://www.kmska.be/en" }
  ],
  keywords: ["佛兰德斯", "鲁本斯", "巴洛克", "安特卫普", "flemish"],
  updated: "2026-11"
},
{
  id: "school-of-fontainebleau",
  name: { zh: "枫丹白露派", en: "School of Fontainebleau", aliases: ["枫丹白露画派"] },
  category: "school",
  period: { start: 1530, end: 1610, label: "16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "法国 · 枫丹白露宫",
  media: ["painting", "drawing"],
  themes: ["myth", "portrait", "ornament"],
  summary: "意大利样式主义与法国宫廷趣味混合，造出修长、精致、带情欲的装饰风格。",
  description: "弗朗索瓦一世把意大利艺术家请到枫丹白露，罗索与普里马蒂乔负责装饰，法国本地工匠负责执行，于是产生了一种混合体：拉长的身体、繁复的灰泥与壁画边框、暧昧的神话场景。它把样式主义的“优雅变形”变成法国宫廷的视觉礼仪，也为后来的洛可可埋下伏笔。",
  traits: ["拉长的人体比例", "精细的卷草与灰泥装饰", "神话与情欲并置", "冷艳的肤色", "壁画与灰泥的整体装饰"],
  palette: ["#c9a227", "#8c4a5f", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["罗索", "普里马蒂乔", "让·古戎"],
  works: [
    { title: "《弗朗索瓦一世像》", year: "1540s" },
    { title: "《黛安娜沐浴》", year: "1550s" },
    { title: "枫丹白露宫弗朗索瓦一世长廊", year: "1533–40" }
  ],
  relations: [
    { target: "mannerism", type: "origin" },
    { target: "italian-renaissance", type: "origin" },
    { target: "rococo", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/school-of-fontainebleau.jpg", alt: "枫丹白露派的宫廷绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · School of Fontainebleau", url: "https://www.britannica.com/art/School-of-Fontainebleau" },
    { label: "Louvre · Fontainebleau", url: "https://www.louvre.fr/en" }
  ],
  keywords: ["枫丹白露", "样式主义", "法国宫廷", "fontainebleau"],
  updated: "2026-11"
},
{
  id: "nazarene",
  name: { zh: "拿撒勒派", en: "Nazarene Movement", aliases: ["拿撒勒画派"] },
  category: "school",
  period: { start: 1809, end: 1860, label: "19 世纪上半叶", precision: "decade" },
  regions: ["europe"],
  origin: "德国 · 维也纳、罗马",
  media: ["painting", "drawing"],
  themes: ["religion", "myth"],
  summary: "穿德意志古装、住修道院，用干硬的线条追慕文艺复兴之前的信仰绘画。",
  description: "一群维也纳学生在 1809 年成立圣路加兄弟会，随后移居罗马，住进废弃修道院，蓄长发、穿古装，试图用艺术恢复宗教共同体。他们反对学院派的甜腻，转向佩鲁吉诺与早期尼德兰的清晰线条与平面色彩；技术上刻意回到壁画与湿壁画的质朴感。",
  traits: ["清晰的轮廓线", "平面化的色彩", "宗教与中世纪题材", "集体作坊式创作", "拒绝学院派的表面光泽"],
  palette: ["#8a6a45", "#2e4a62", "#c8392b", "#e8ddc8", "#5c554a"],
  artists: ["奥韦尔贝克", "普福尔", "科内利乌斯"],
  works: [
    { title: "《约瑟被兄弟出卖》", year: "1816–17" },
    { title: "《意大利与德国》", year: "1811–28" },
    { title: "卡萨巴尔托尔迪湿壁画", year: "1816–17" }
  ],
  relations: [
    { target: "neoclassicism", type: "origin" },
    { target: "pre-raphaelite", type: "influence" },
    { target: "gothic", type: "origin" }
  ],
  preview: { kind: "image", src: "assets/img/styles/nazarene.jpg", alt: "拿撒勒派的宗教绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Nazarenes", url: "https://www.britannica.com/art/Nazarene" },
    { label: "Städel · Nazarenes", url: "https://www.staedelmuseum.de/en" }
  ],
  keywords: ["拿撒勒", "圣路加兄弟会", "德国浪漫主义", "nazarene"],
  updated: "2026-11"
},
{
  id: "academism",
  name: { zh: "学院派", en: "Academic Art", aliases: ["学院主义", "沙龙绘画"] },
  category: "school",
  period: { start: 1750, end: 1900, label: "18 世纪中叶—19 世纪末", precision: "century" },
  regions: ["europe"],
  origin: "法国 · 巴黎美术学院",
  media: ["painting", "sculpture", "drawing"],
  themes: ["myth", "history", "portrait", "religion"],
  summary: "以素描、解剖与历史题材为正统，把绘画变成可教学、可评奖的制度。",
  description: "学院派不是一种趣味，而是一套制度：美术学院制定等级（历史画最高、风俗画最低）、设立罗马奖、通过沙龙评审分配名声。技术上要求看不见笔触的平滑表面、准确的解剖与可引经据典的构图。它被印象派与前拉斐尔派共同反抗，却也培养了 19 世纪最扎实的造型能力。",
  traits: ["看不见笔触的平滑表面", "严谨的解剖与透视", "历史与神话的宏大构图", "舞台式打光", "题材等级制度"],
  palette: ["#8a6a45", "#c9a227", "#8c3b2a", "#e8ddc8", "#3a2b25"],
  artists: ["安格尔", "卡巴内尔", "布格罗"],
  works: [
    { title: "《大宫女》", year: "1814" },
    { title: "《维纳斯的诞生》", year: "1863" },
    { title: "《荷马礼赞》", year: "1827" }
  ],
  relations: [
    { target: "neoclassicism", type: "origin" },
    { target: "beaux-arts", type: "influence" },
    { target: "romanticism", type: "parallel" },
    { target: "peredvizhniki", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/academism.jpg", alt: "学院派的沙龙绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Academic art", url: "https://www.tate.org.uk/art/art-terms/a/academic-art" },
    { label: "Britannica · Academic art", url: "https://www.britannica.com/art/academic-art" }
  ],
  keywords: ["学院派", "沙龙", "安格尔", "布格罗", "academic"],
  updated: "2026-11"
},
{
  id: "barbizon",
  name: { zh: "巴比松画派", en: "Barbizon School", aliases: ["巴比松派"] },
  category: "school",
  period: { start: 1830, end: 1875, label: "1830—1870 年代", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 枫丹白露森林边缘",
  media: ["painting"],
  themes: ["nature", "genre"],
  summary: "走出画室去写生，把法国乡野的天气与泥土画成主角。",
  description: "巴比松的画家搬到枫丹白露森林边的村子，直接对景写生，再回画室完成。他们不画神话中的自然，而画具体的树、沼泽、牛群与将雨的天色；笔触变粗，色调变沉，构图常是低地平线加一大片天空。这条路径直接通向印象派的外光画法。",
  traits: ["对景写生", "低地平线与大片天空", "沉着的土色调", "粗放的笔触", "乡村劳动与日常"],
  palette: ["#5c554a", "#8a6a45", "#3f6b5a", "#e8ddc8", "#2e4a62"],
  artists: ["卢梭", "米勒", "柯罗", "杜比尼"],
  works: [
    { title: "《枫丹白露森林的黄昏》", year: "1848–50" },
    { title: "《拾穗者》", year: "1857" },
    { title: "《孟特枫丹的回忆》", year: "1864" }
  ],
  relations: [
    { target: "romanticism", type: "origin" },
    { target: "impressionism", type: "influence" },
    { target: "realism", type: "parallel" },
    { target: "hudson-river-school", type: "parallel" },
    { target: "heidelberg-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/barbizon.jpg", alt: "巴比松画派的风景画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Barbizon school", url: "https://www.metmuseum.org/toah/hd/barz/hd_barz.htm" },
    { label: "Britannica · Barbizon school", url: "https://www.britannica.com/art/Barbizon-school" }
  ],
  keywords: ["巴比松", "枫丹白露", "米勒", "风景画", "barbizon"],
  updated: "2026-11"
},
{
  id: "pont-aven",
  name: { zh: "蓬阿旺派", en: "Pont-Aven School", aliases: ["阿旺桥派", "综合主义"] },
  category: "school",
  period: { start: 1886, end: 1896, label: "1886—1890 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 布列塔尼",
  media: ["painting", "print"],
  themes: ["genre", "religion", "nature"],
  summary: "用平涂色块与粗轮廓把布列塔尼的日常压成象征性的图案。",
  description: "高更与贝尔纳在布列塔尼的蓬阿旺旅店相遇，试验出一种“综合”的画法：关闭透视、把颜色平涂成块、用深色轮廓线围住形状，让画面像彩色玻璃或民间版画。题材转向农妇、十字架与海边的幻象，绘画从此可以脱离写生，直接构造意义。",
  traits: ["平涂色块", "深色粗轮廓", "关闭透视", "象征性题材", "民间与宗教图像的重组"],
  palette: ["#2e4a62", "#c8392b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["高更", "埃米尔·贝尔纳", "塞吕西耶"],
  works: [
    { title: "《布道后的幻象》", year: "1888" },
    { title: "《黄色的基督》", year: "1889" },
    { title: "《护身符》", year: "1888" }
  ],
  relations: [
    { target: "post-impressionism", type: "parallel" },
    { target: "nabis", type: "influence" },
    { target: "symbolism", type: "parallel" },
    { target: "cloisonnism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/pont-aven.jpg", alt: "蓬阿旺派的平涂绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Pont-Aven", url: "https://www.tate.org.uk/art/art-terms/p/pont-aven-school" },
    { label: "Musée de Pont-Aven", url: "https://www.museedepontaven.fr/en" }
  ],
  keywords: ["蓬阿旺", "高更", "综合主义", "布列塔尼", "pont-aven"],
  updated: "2026-11"
},
{
  id: "nabis",
  name: { zh: "那比派", en: "Les Nabis", aliases: ["纳比派", "先知派"] },
  category: "school",
  period: { start: 1888, end: 1905, label: "1888—1900 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "print", "graphic"],
  themes: ["genre", "religion", "myth", "ornament"],
  summary: "把绘画变成平面装饰：纯色、阿拉伯式曲线与日常室内。",
  description: "那比派是一群在朱利安学院结盟的年轻人，自称“先知”。他们受高更与日本版画影响，认为画不该是窗子，而应是墙面上的装饰：大块纯色、起伏的曲线、压缩的空间，题材转向洗澡、餐桌、街景与剧院。他们还大量做海报、屏风与书籍插图，把前卫趣味带进中产家庭。",
  traits: ["大块纯色平涂", "阿拉伯式曲线", "压缩的室内空间", "装饰艺术与日常题材", "版画与海报并重"],
  palette: ["#c9a227", "#8c4a5f", "#2e4a62", "#3f6b5a", "#e8ddc8"],
  artists: ["博纳尔", "维亚尔", "莫里斯·德尼"],
  works: [
    { title: "《梳妆台与镜子》", year: "1908" },
    { title: "《公园》", year: "1894" },
    { title: "《缪斯女神》", year: "1893" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "symbolism", type: "parallel" },
    { target: "art-nouveau", type: "parallel" },
    { target: "pont-aven", type: "origin" },
    { target: "cloisonnism", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/nabis.jpg", alt: "那比派的装饰性绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Les Nabis", url: "https://www.tate.org.uk/art/art-terms/n/nabis" },
    { label: "Britannica · Les Nabis", url: "https://www.britannica.com/art/Les-Nabis" }
  ],
  keywords: ["那比派", "博纳尔", "维亚尔", "装饰", "nabis"],
  updated: "2026-11"
},
{
  id: "die-bruecke",
  name: { zh: "桥社", en: "Die Brücke", aliases: ["桥派"] },
  category: "school",
  period: { start: 1905, end: 1913, label: "1905—1913", precision: "year" },
  regions: ["europe"],
  origin: "德国 · 德累斯顿、柏林",
  media: ["painting", "print"],
  themes: ["city", "body", "nature", "portrait"],
  summary: "用刮刀般的直线与刺目的对比色，把都市焦虑刻进木板与画布。",
  description: "桥社由四个德累斯顿建筑系学生发起，名字取自“通向未来的桥”。他们讨厌学院派的圆润，转向中世纪木刻与非洲、大洋洲雕刻：轮廓锯齿状、颜色生硬对撞、人体被拉长变形。他们每年到莫里茨堡湖写生裸体，也把街头、舞厅与港口画成同一套紧张的语言。",
  traits: ["锯齿状的硬边轮廓", "未经调和的对比色", "粗粝的笔触与刮痕", "裸体与都市并置", "木刻版画的力度"],
  palette: ["#c8392b", "#3f6b5a", "#c9a227", "#2e4a62", "#1b1b1b"],
  artists: ["基什内尔", "施密特-罗特卢夫", "赫克尔"],
  works: [
    { title: "《街道，柏林》", year: "1913" },
    { title: "《莫里茨堡的沐浴者》", year: "1910" },
    { title: "《自画像与模特》", year: "1910" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "expressionism", type: "parallel" },
    { target: "blue-rider", type: "parallel" },
    { target: "new-objectivity", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/die-bruecke.jpg", alt: "桥社的表现主义绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "MoMA · Die Brücke", url: "https://www.moma.org/learn/moma_learning/themes/expressionism" },
    { label: "Britannica · Die Brücke", url: "https://www.britannica.com/art/Die-Brucke" }
  ],
  keywords: ["桥社", "基什内尔", "德国表现主义", "木刻", "brücke"],
  updated: "2026-11"
},
{
  id: "blue-rider",
  name: { zh: "青骑士", en: "Der Blaue Reiter", aliases: ["蓝骑士"] },
  category: "school",
  period: { start: 1911, end: 1914, label: "1911—1914", precision: "year" },
  regions: ["europe"],
  origin: "德国 · 慕尼黑",
  media: ["painting", "print", "text"],
  themes: ["abstraction", "religion", "nature"],
  summary: "把颜色当作内在声音，走向抽象之前的最后一步。",
  description: "青骑士由康定斯基与马尔克在慕尼黑组织，成员还包括克莱、雅夫伦斯基。他们相信色彩与形状能直接对应精神状态，像音乐一样不必描绘具体事物；同名年鉴把民间艺术、儿童画、非洲雕刻与当代实验并置，宣告一种跨文化的现代主义。1914 年战争爆发后团体解散。",
  traits: ["色彩对应“内在声音”", "形状的音乐性", "走向抽象", "跨文化图像并置", "灵性主题"],
  palette: ["#2e4a62", "#c9a227", "#c8392b", "#3f6b5a", "#e8ddc8"],
  artists: ["康定斯基", "弗朗茨·马尔克", "保罗·克莱"],
  works: [
    { title: "《青骑士年鉴》封面", year: "1912" },
    { title: "《蓝马》", year: "1911" },
    { title: "《即兴 26》", year: "1912" }
  ],
  relations: [
    { target: "expressionism", type: "origin" },
    { target: "cubism", type: "parallel" },
    { target: "abstract-expressionism", type: "influence" },
    { target: "orphism", type: "parallel" },
    { target: "die-bruecke", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/blue-rider.jpg", alt: "青骑士团体的表现主义绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Der Blaue Reiter", url: "https://www.tate.org.uk/art/art-terms/b/blaue-reiter" },
    { label: "Britannica · Der Blaue Reiter", url: "https://www.britannica.com/art/Der-Blaue-Reiter" }
  ],
  keywords: ["青骑士", "康定斯基", "抽象", "慕尼黑", "blaue reiter"],
  updated: "2026-11"
},
{
  id: "ecole-de-paris",
  name: { zh: "巴黎画派", en: "École de Paris", aliases: ["巴黎派"] },
  category: "school",
  period: { start: 1900, end: 1945, label: "20 世纪上半叶", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "sculpture"],
  themes: ["portrait", "body", "city", "myth"],
  summary: "不是团体，而是一群外来者在巴黎共同形成的抒情现代主义。",
  description: "“巴黎画派”并非有宣言的社团，而是对 1900—1940 年间在巴黎工作的外国艺术家的统称：夏加尔、苏丁、莫迪利亚尼、藤田嗣治、基斯林。他们各自带着故乡的记忆，却共享一种变形的人体、浓烈的情绪与松动的笔触，与立体主义的理性路线形成对照。",
  traits: ["变形的人体与面孔", "浓烈而忧郁的色彩", "松动的笔触", "乡愁与流亡经验", "具象但不写实"],
  palette: ["#8c4a5f", "#2e4a62", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["夏加尔", "苏丁", "莫迪利亚尼", "藤田嗣治"],
  works: [
    { title: "《我与村庄》", year: "1911" },
    { title: "《穿蓝衣的少女》", year: "1918" },
    { title: "《横卧的裸女》", year: "1917" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "fauvism", type: "origin" },
    { target: "surrealism", type: "parallel" },
    { target: "expressionism", type: "parallel" },
    { target: "ashcan-school", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/ecole-de-paris.jpg", alt: "巴黎画派的抒情绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · École de Paris", url: "https://www.tate.org.uk/art/art-terms/e/ecole-de-paris" },
    { label: "Centre Pompidou", url: "https://www.centrepompidou.fr/en" }
  ],
  keywords: ["巴黎画派", "夏加尔", "莫迪利亚尼", "流亡", "école de paris"],
  updated: "2026-11"
},
{
  id: "peredvizhniki",
  name: { zh: "巡回展览画派", en: "Peredvizhniki", aliases: ["巡回展览派", "漫游者"] },
  category: "school",
  period: { start: 1870, end: 1923, label: "1870—1923", precision: "year" },
  regions: ["europe"],
  origin: "俄罗斯 · 圣彼得堡、莫斯科",
  media: ["painting"],
  themes: ["genre", "politics", "history", "landscape"],
  summary: "把画从学院展厅搬到各省城市，用写实叙事介入社会。",
  description: "巡回展览画派由一批拒绝学院命题创作的莫斯科与彼得堡画家组成，他们自办展览、沿伏尔加河与铁路把画送到外省。题材转向农民、纤夫、流放者与俄罗斯的旷野；技术上坚持写实，但情绪浓重，常带批判意味。列宾、苏里科夫与希什金是其中代表。",
  traits: ["社会题材与批判性", "写实的叙事场景", "俄罗斯旷野与森林", "浓重的情绪", "自办巡回展览"],
  palette: ["#5c554a", "#8a6a45", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["列宾", "苏里科夫", "希什金", "克拉姆斯柯依"],
  works: [
    { title: "《伏尔加河上的纤夫》", year: "1870–73" },
    { title: "《近卫军临刑的早晨》", year: "1881" },
    { title: "《松林的早晨》", year: "1889" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "social-realism", type: "influence" },
    { target: "academism", type: "reaction" }
  ],
  preview: { kind: "image", src: "assets/img/styles/peredvizhniki.jpg", alt: "巡回展览画派的社会写实绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tretyakov Gallery", url: "https://www.tretyakovgallery.ru/en/" },
    { label: "Britannica · Peredvizhniki", url: "https://www.britannica.com/art/Peredvizhniki" }
  ],
  keywords: ["巡回展览", "列宾", "俄罗斯写实", "peredvizhniki"],
  updated: "2026-11"
},
{
  id: "mir-iskusstva",
  name: { zh: "艺术世界", en: "Mir Iskusstva", aliases: ["艺术世界运动"] },
  category: "school",
  period: { start: 1898, end: 1924, label: "1898—1924", precision: "year" },
  regions: ["europe"],
  origin: "俄罗斯 · 圣彼得堡",
  media: ["painting", "graphic", "performance"],
  themes: ["myth", "history", "ornament", "city"],
  summary: "用精致复古的图形与舞台设计，把俄罗斯带上欧洲的装饰艺术潮流。",
  description: "别努阿、巴克斯特与索莫夫创办同名杂志与团体，反对巡回展览派的功利写实，主张“为艺术而艺术”。他们迷恋 18 世纪凡尔赛、俄罗斯古典园林与民间童话，画面精细、色调雅致，并把这种趣味带进芭蕾舞美设计，随佳吉列夫的俄国芭蕾震动巴黎。",
  traits: ["精致的复古趣味", "雅致的灰调色彩", "戏剧化的构图", "书籍与舞台设计并重", "童话与宫廷题材"],
  palette: ["#8c4a5f", "#c9a227", "#2e4a62", "#e8ddc8", "#5c554a"],
  artists: ["亚历山大·别努阿", "列昂·巴克斯特", "康斯坦丁·索莫夫"],
  works: [
    { title: "《凡尔赛的散步》", year: "1906" },
    { title: "《彼得鲁什卡》舞台设计", year: "1911" },
    { title: "《嘲笑》杂志封面", year: "1900s" }
  ],
  relations: [
    { target: "art-nouveau", type: "origin" },
    { target: "symbolism", type: "parallel" },
    { target: "constructivism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/mir-iskusstva.jpg", alt: "艺术世界团体的复古绘画与舞台设计", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Mir Iskusstva", url: "https://www.britannica.com/art/Mir-Iskusstva" },
    { label: "Victoria and Albert Museum · Ballets Russes", url: "https://www.vam.ac.uk/articles/the-ballets-russes" }
  ],
  keywords: ["艺术世界", "巴克斯特", "俄国芭蕾", "mir iskusstva"],
  updated: "2026-11"
},
{
  id: "hudson-river-school",
  name: { zh: "哈德逊河画派", en: "Hudson River School", aliases: ["美国风景画派"] },
  category: "school",
  period: { start: 1825, end: 1875, label: "19 世纪", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约州哈德逊河谷",
  media: ["painting"],
  themes: ["nature", "religion", "landscape"],
  summary: "用巨幅全景风景把美国荒野画成新的神圣景观。",
  description: "哈德逊河画派的画家沿河谷与后来的西部考察路线写生，再把速写放大成巨幅油画。他们承接欧洲浪漫主义的崇高感，却把教堂换成峡谷、瀑布与未开发森林：细节精确到树叶，光线带宗教式的金光。它同时是一套国家叙事——用风景证明这片土地的特殊性。",
  traits: ["巨幅全景构图", "细致到树叶的写实", "宗教式的光线", "荒野与未开发自然", "国家叙事"],
  palette: ["#3f6b5a", "#8a6a45", "#2e4a62", "#c9a227", "#e8ddc8"],
  artists: ["托马斯·科尔", "阿舍·杜兰德", "弗雷德里克·丘奇"],
  works: [
    { title: "《牛轭湖》", year: "1836" },
    { title: "《安第斯山脉的心脏》", year: "1859" },
    { title: "《尼亚加拉瀑布》", year: "1857" }
  ],
  relations: [
    { target: "romanticism", type: "origin" },
    { target: "barbizon", type: "parallel" },
    { target: "group-of-seven", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/hudson-river-school.jpg", alt: "哈德逊河画派的全景风景画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Hudson River School", url: "https://www.metmuseum.org/toah/hd/huds/hd_huds.htm" },
    { label: "Britannica · Hudson River school", url: "https://www.britannica.com/art/Hudson-River-school" }
  ],
  keywords: ["哈德逊河", "美国风景", "科尔", "崇高", "hudson river"],
  updated: "2026-11"
},
{
  id: "ashcan-school",
  name: { zh: "垃圾箱画派", en: "Ashcan School", aliases: ["八人画派"] },
  category: "school",
  period: { start: 1898, end: 1918, label: "20 世纪初", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约",
  media: ["painting", "drawing"],
  themes: ["city", "politics", "genre"],
  summary: "画后巷、酒馆与拳击场，把城市粗粝的日常搬进高雅展厅。",
  description: "这批画家多半做过报纸插图，习惯快速记录街头。他们反对学院派的优雅题材，画移民街区、洗衣房、码头与拳赛；色调偏暗，笔触松动，构图像新闻照片一样直接。1908 年“八人展”让他们成名，也把美国绘画从欧洲的沙龙趣味里拽了出来。",
  traits: ["城市底层题材", "暗调与快速笔触", "新闻式的直接构图", "群像与街景", "反学院趣味"],
  palette: ["#5c554a", "#8a6a45", "#2e4a62", "#c8392b", "#1b1b1b"],
  artists: ["罗伯特·亨利", "约翰·斯隆", "乔治·贝洛斯"],
  works: [
    { title: "《麦克索利酒吧》", year: "1912" },
    { title: "《星期日，妇女晾发》", year: "1912" },
    { title: "《登普西与菲尔波》", year: "1924" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "precisionism", type: "influence" },
    { target: "social-realism", type: "influence" },
    { target: "ecole-de-paris", type: "parallel" },
    { target: "american-regionalism", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/ashcan-school.jpg", alt: "垃圾箱画派的城市街景绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Ashcan School", url: "https://www.metmuseum.org/toah/hd/ashc/hd_ashc.htm" },
    { label: "Britannica · Ashcan School", url: "https://www.britannica.com/art/Ashcan-School" }
  ],
  keywords: ["垃圾箱画派", "八人画派", "纽约", "城市", "ashcan"],
  updated: "2026-11"
},
{
  id: "american-regionalism",
  name: { zh: "美国区域主义", en: "American Regionalism", aliases: ["乡土主义", "美国场景绘画"] },
  category: "school",
  period: { start: 1930, end: 1945, label: "1930—1945", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 中西部",
  media: ["painting", "print"],
  themes: ["genre", "identity", "politics"],
  summary: "用清晰的轮廓与饱和色，把中西部小镇画成一种国家寓言。",
  description: "大萧条时期，一批中西部画家转向本地题材：农田、教堂、谷仓、集市与家族肖像。他们放弃欧洲前卫的变形，采用清晰的边缘、饱满的色彩与略带讽喻的叙事，既迎合了“美国性”的文化需求，也暗含对乡村保守的观察。与之并行的还有侧重社会批判的场景绘画。",
  traits: ["中西部乡土题材", "清晰的轮廓线", "饱和而克制的色彩", "平面化的空间", "寓言式的叙事"],
  palette: ["#8a6a45", "#3f6b5a", "#c8392b", "#e8ddc8", "#5c554a"],
  artists: ["格兰特·伍德", "托马斯·哈特·本顿", "约翰·斯图尔特·柯里"],
  works: [
    { title: "《美国哥特式》", year: "1930" },
    { title: "《七月干草》", year: "1936" },
    { title: "《堪萨斯之洗礼》", year: "1928" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "social-realism", type: "parallel" },
    { target: "pop-art", type: "influence" },
    { target: "ashcan-school", type: "origin" }
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1930, caption: "程序生成样张 · 作品多在版权期内，此处示意的构图与用色" },
  sources: [
    { label: "The Met · American Regionalism", url: "https://www.metmuseum.org/toah/hd/amre/hd_amre.htm" },
    { label: "Britannica · Regionalism", url: "https://www.britannica.com/art/Regionalism-art" }
  ],
  keywords: ["区域主义", "乡土", "格兰特·伍德", "美国", "regionalism"],
  updated: "2026-11"
},
{
  id: "group-of-seven",
  name: { zh: "七人画会", en: "Group of Seven", aliases: ["加拿大七人画派"] },
  category: "school",
  period: { start: 1920, end: 1933, label: "1920—1933", precision: "year" },
  regions: ["north-america"],
  origin: "加拿大 · 多伦多",
  media: ["painting"],
  themes: ["nature", "landscape", "identity"],
  summary: "把加拿大北方的荒野画成几何化的色块，建立一套国家视觉。",
  description: "七人画会最初由商业插画师组成，他们乘火车北上，在阿尔戈马与落基山写生。画面里没有田园牧歌，只有黑松、冰湖、裸岩与极简的天空；树被概括成笔直的符号，色彩强烈而平涂。这套语言让加拿大第一次有了不依赖欧洲母题的现代绘画。",
  traits: ["北方荒野题材", "几何化的树木与岩石", "平涂的强烈色块", "简洁的天空与水", "国家身份建构"],
  palette: ["#2e4a62", "#3f6b5a", "#8a6a45", "#c9a227", "#e8ddc8"],
  artists: ["劳伦·哈里斯", "J.E.H. 麦克唐纳", "汤姆·汤姆森"],
  works: [
    { title: "《北方之湖》", year: "1923" },
    { title: "《松树与岩石》", year: "1920s" },
    { title: "《十月》", year: "1920s" }
  ],
  relations: [
    { target: "hudson-river-school", type: "origin" },
    { target: "post-impressionism", type: "origin" },
    { target: "heidelberg-school", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "organic", seed: 1920, caption: "程序生成样张 · 七人画会作品多在版权期内，此处示意其构图形制" },
  sources: [
    { label: "National Gallery of Canada · Group of Seven", url: "https://www.gallery.ca/collection/group-of-seven" },
    { label: "Britannica · Group of Seven", url: "https://www.britannica.com/art/Group-of-Seven" }
  ],
  keywords: ["七人画会", "加拿大", "荒野", "哈里斯", "group of seven"],
  updated: "2026-11"
},
{
  id: "heidelberg-school",
  name: { zh: "海德堡画派", en: "Heidelberg School", aliases: ["澳大利亚印象派"] },
  category: "school",
  period: { start: 1886, end: 1900, label: "1886—1900", precision: "year" },
  regions: ["oceania"],
  origin: "澳大利亚 · 墨尔本海德堡",
  media: ["painting"],
  themes: ["landscape", "genre", "identity"],
  summary: "在桉树下支起画架，用外光画法画澳大利亚特有的干燥光线。",
  description: "海德堡画派是澳大利亚第一次成规模的外光写生运动：画家在墨尔本郊外的桉树林与牧场作画，捕捉干燥空气里发白的阳光、灰绿的枝叶与远处泛蓝的地平线。他们同时画剪羊毛、赶羊与丛林生活，把“澳大利亚性”具体化为一种色调与光线。",
  traits: ["外光写生", "灰绿与蓝紫的地平线", "干燥空气的强光", "桉树与牧场", "民族叙事"],
  palette: ["#3f6b5a", "#8a6a45", "#c9a227", "#2e4a62", "#e8ddc8"],
  artists: ["汤姆·罗伯茨", "阿瑟·斯特里顿", "查尔斯·康德"],
  works: [
    { title: "《剪羊毛》", year: "1890" },
    { title: "《紫色的正午》", year: "1890s" },
    { title: "《黄金海岸》", year: "1890s" }
  ],
  relations: [
    { target: "barbizon", type: "origin" },
    { target: "impressionism", type: "parallel" },
    { target: "group-of-seven", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "organic", seed: 1886, caption: "程序生成样张 · 示意外光风景的色调结构" },
  sources: [
    { label: "National Gallery of Australia · Heidelberg School", url: "https://nga.gov.au/" },
    { label: "Britannica · Heidelberg School", url: "https://www.britannica.com/art/Heidelberg-school" }
  ],
  keywords: ["海德堡画派", "澳大利亚", "外光", "罗伯茨", "heidelberg"],
  updated: "2026-11"
},
{
  id: "bengal-school",
  name: { zh: "孟加拉画派", en: "Bengal School", aliases: ["孟加拉文艺复兴"] },
  category: "school",
  period: { start: 1895, end: 1940, label: "1895—1940", precision: "decade" },
  regions: ["south-asia"],
  origin: "印度 · 加尔各答",
  media: ["painting", "drawing"],
  themes: ["myth", "identity", "religion"],
  summary: "用淡彩与晕染回到莫卧儿与阿旃陀，为民族主义寻找视觉根。",
  description: "阿巴宁德拉纳特·泰戈尔在加尔各答推动一场“印度风格”的复兴：反对英国学院派的油画写实，转向莫卧儿细密画、阿旃陀壁画与日本水墨的技法，用淡彩、湿画法与朦胧的轮廓画神话与乡村。它既是民族运动的文化表达，也把“东方精神性”塑造成一种可传播的形象。",
  traits: ["淡彩与湿画晕染", "莫卧儿与壁画母题", "朦胧柔化的轮廓", "神话与民族叙事", "对学院写实的反拨"],
  palette: ["#8a6a45", "#3f6b5a", "#8c4a5f", "#e8ddc8", "#5c554a"],
  artists: ["阿巴宁德拉纳特·泰戈尔", "南达拉尔·博斯", "阿姆丽塔·谢尔-吉尔"],
  works: [
    { title: "《Bharat Mata》", year: "1905" },
    { title: "《湿婆与萨蒂》", year: "1910s" },
    { title: "《梳妆》", year: "1910s" }
  ],
  relations: [
    { target: "rajput-pahari", type: "origin" },
    { target: "nihonga", type: "parallel" },
    { target: "company-painting", type: "reaction" }
  ],
  preview: { kind: "image", src: "assets/img/styles/bengal-school.jpg", alt: "孟加拉画派的淡彩神话绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Victoria and Albert Museum · Bengal School", url: "https://www.vam.ac.uk/articles/the-bengal-school" },
    { label: "Britannica · Bengal School", url: "https://www.britannica.com/art/Bengal-school" }
  ],
  keywords: ["孟加拉画派", "泰戈尔", "印度", "民族主义", "bengal school"],
  updated: "2026-11"
},
{
  id: "company-painting",
  name: { zh: "公司画派", en: "Company Painting", aliases: ["东印度公司绘画"] },
  category: "school",
  period: { start: 1750, end: 1900, label: "18 世纪中叶—19 世纪", precision: "century" },
  regions: ["south-asia"],
  origin: "印度 · 莫卧儿故地与南印",
  media: ["painting", "drawing"],
  themes: ["genre", "nature", "city", "portrait"],
  summary: "为东印度公司雇员绘制的“地方志”图像：工种、节庆、鸟兽与名胜。",
  description: "随着英国东印度公司扩张，印度画师开始为欧洲雇主制作成套的水彩图册：记录种姓与职业、节庆游行、寺庙与宫殿、动植物。技术上混合了莫卧儿细密画的细线与欧洲的透视、明暗；题材则被整理成可分类的知识条目，成为殖民凝视最直接的视觉档案。",
  traits: ["成套图册的形式", "细线勾勒加水彩", "职业与节庆分类", "混合透视与平面", "为欧洲雇主制作"],
  palette: ["#8a6a45", "#3f6b5a", "#c9a227", "#2e4a62", "#e8ddc8"],
  artists: ["无名印度画师", "加尔各答画坊"],
  works: [
    { title: "《工种图册》", year: "1800s" },
    { title: "《坦贾武尔寺庙图》", year: "1800s" },
    { title: "《印度鸟类图》", year: "1780s" }
  ],
  relations: [
    { target: "mughal-art", type: "origin" },
    { target: "rajput-pahari", type: "parallel" },
    { target: "chinoiserie", type: "parallel" },
    { target: "bengal-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/company-painting.jpg", alt: "公司画派的水彩图册页", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Victoria and Albert Museum · Company painting", url: "https://www.vam.ac.uk/articles/company-painting" },
    { label: "Britannica · Company school", url: "https://www.britannica.com/art/Company-school" }
  ],
  keywords: ["公司画派", "东印度公司", "水彩", "图册", "company painting"],
  updated: "2026-11"
},
{
  id: "tosa-school",
  name: { zh: "土佐派", en: "Tosa School", aliases: ["土佐派大和绘"] },
  category: "school",
  period: { start: 1400, end: 1900, label: "室町—江户", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都",
  media: ["painting"],
  themes: ["myth", "text", "history"],
  summary: "守着宫廷趣味的大和绘：细线、浓彩、连环画式的叙事。",
  description: "土佐派自称继承大和绘正脉，长期服务于京都宫廷与贵族。与狩野派的中国水墨相对，他们坚持细线勾勒、矿物颜料平涂、金箔点缀，题材多取自《源氏物语》《伊势物语》等古典文学，画面常以建筑内部切割空间，像展开的连环画。",
  traits: ["细线勾勒与浓彩平涂", "金箔与云母装饰", "文学题材连环叙事", "建筑剖面式构图", "宫廷审美"],
  palette: ["#c9a227", "#8c3b2a", "#3f6b5a", "#e8ddc8", "#2e4a62"],
  artists: ["土佐光信", "土佐光起", "住吉具庆"],
  works: [
    { title: "《源氏物语绘卷》摹本", year: "16 世纪" },
    { title: "《车争图》", year: "17 世纪" },
    { title: "《伊势物语图屏风》", year: "17 世纪" }
  ],
  relations: [
    { target: "kano-school", type: "parallel" },
    { target: "rinpa", type: "parallel" },
    { target: "nihonga", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/tosa-school.jpg", alt: "土佐派的宫廷绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Tosa school", url: "https://www.britannica.com/art/Tosa-school" },
    { label: "The Met · Japanese Art", url: "https://www.metmuseum.org/toah/hd/japa/hd_japa.htm" }
  ],
  keywords: ["土佐派", "大和绘", "宫廷", "源氏物语", "tosa"],
  updated: "2026-11"
},
{
  id: "maruyama-shijo",
  name: { zh: "圆山四条派", en: "Maruyama-Shijō School", aliases: ["圆山派", "四条派"] },
  category: "school",
  period: { start: 1730, end: 1868, label: "江户中期—幕末", precision: "century" },
  regions: ["east-asia"],
  origin: "日本 · 京都",
  media: ["painting"],
  themes: ["nature", "genre"],
  summary: "把西洋写生与日本晕染结合，画可辨认的花鸟与市井。",
  description: "圆山应举从西洋透视与博物画里借来写生方法，主张“对着实物画”，同时保留日本画的柔和晕染与留白。他的追随者吴春在四条开设画塾，形成四条派，题材扩展到市井人物与风俗。两派合称圆山四条派，成为京都近代绘画的主流，也滋养了日本画。",
  traits: ["对物写生", "柔和的晕染与留白", "可辨认的花鸟走兽", "市井风俗题材", "融合西洋透视"],
  palette: ["#3f6b5a", "#8a6a45", "#c9a227", "#e8ddc8", "#2e4a62"],
  artists: ["圆山应举", "松村吴春", "吴春一门"],
  works: [
    { title: "《雪松图屏风》", year: "1780s" },
    { title: "《群兽图》", year: "1770s" },
    { title: "《柳鹭图》", year: "18 世纪末" }
  ],
  relations: [
    { target: "kano-school", type: "reaction" },
    { target: "nanga", type: "parallel" },
    { target: "nihonga", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/maruyama-shijo.jpg", alt: "圆山四条派的写生花鸟画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Maruyama-Shijō school", url: "https://www.britannica.com/art/Maruyama-Shijo-school" },
    { label: "Kyoto National Museum", url: "https://www.kyohaku.go.jp/eng/" }
  ],
  keywords: ["圆山四条", "应举", "写生", "京都", "maruyama"],
  updated: "2026-11"
},
{
  id: "wumen-school",
  name: { zh: "吴门画派", en: "Wu School", aliases: ["吴门派", "苏州画派"] },
  category: "school",
  period: { start: 1470, end: 1600, label: "明中期", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 苏州",
  media: ["painting", "text"],
  themes: ["landscape", "text", "nature"],
  summary: "苏州文人的诗书画合体：以笔墨自娱，不为宫廷作画。",
  description: "吴门画派以沈周、文徵明为核心，聚集唐寅、仇英等苏州文人。他们继承元四家的文人画传统，强调笔墨本身的表现力与诗书画的结合，题材多为江南园林、书斋、送别与仿古山水。与宫廷画师的职业化不同，他们以“自娱”为名，实际主导了明代中后期的鉴赏趣味与市场。",
  traits: ["诗书画一体的题跋", "干笔皴擦的笔墨趣味", "江南园林与书斋", "仿古而求变", "文人自娱的姿态"],
  palette: ["#5c554a", "#8a6a45", "#3f6b5a", "#e8ddc8", "#2e4a62"],
  artists: ["沈周", "文徵明", "唐寅", "仇英"],
  works: [
    { title: "《庐山高图》", year: "1467" },
    { title: "《真赏斋图》", year: "1549" },
    { title: "《落花诗意图》", year: "16 世纪" }
  ],
  relations: [
    { target: "literati-painting", type: "origin" },
    { target: "court-painting", type: "parallel" },
    { target: "songjiang-school", type: "influence" },
    { target: "haipai", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/wumen-school.jpg", alt: "吴门画派的文人山水", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Wu School", url: "https://www.metmuseum.org/toah/hd/wush/hd_wush.htm" },
    { label: "故宫博物院 · 吴门画派", url: "https://www.dpm.org.cn/" }
  ],
  keywords: ["吴门", "沈周", "文徵明", "苏州", "wu school"],
  updated: "2026-11"
},
{
  id: "songjiang-school",
  name: { zh: "松江派", en: "Songjiang School", aliases: ["华亭派"] },
  category: "school",
  period: { start: 1570, end: 1650, label: "晚明", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 松江（今上海）",
  media: ["painting", "text"],
  themes: ["landscape", "text"],
  summary: "以董其昌的“南北宗”论重写画史，把笔墨推到绘画的中心。",
  description: "松江派以董其昌、陈继儒为代表，在理论上提出南北宗说，把王维一系的文人画尊为正脉，贬低职业画师的“北宗”。实践上追求笔墨的自足：山石以书法性用笔写出，造型让位于皴法与墨色层次。这套理论主导了此后三百年的中国画评判标准。",
  traits: ["南北宗的理论框架", "书法性用笔", "墨色层次高于造型", "仿古与重组", "士大夫圈子传承"],
  palette: ["#5c554a", "#8a6a45", "#3f6b5a", "#e8ddc8", "#2e4a62"],
  artists: ["董其昌", "陈继儒", "赵左"],
  works: [
    { title: "《秋兴八景图》", year: "1620s" },
    { title: "《婉娈草堂图》", year: "1597" },
    { title: "《画禅室随笔》", year: "17 世纪" }
  ],
  relations: [
    { target: "wumen-school", type: "origin" },
    { target: "nanga", type: "parallel" },
    { target: "haipai", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/songjiang-school.jpg", alt: "松江派的文人山水", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Dong Qichang", url: "https://www.metmuseum.org/toah/hd/qich/hd_qich.htm" },
    { label: "Britannica · Dong Qichang", url: "https://www.britannica.com/biography/Dong-Qichang" }
  ],
  keywords: ["松江", "董其昌", "南北宗", "笔墨", "songjiang"],
  updated: "2026-11"
},
{
  id: "zhepai",
  name: { zh: "浙派", en: "Zhe School", aliases: ["江夏派"] },
  category: "school",
  period: { start: 1400, end: 1550, label: "明前期", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 杭州",
  media: ["painting"],
  themes: ["landscape", "body", "myth"],
  summary: "用斧劈皴与迅疾的用笔，把南宋院体的刚劲重新放大。",
  description: "浙派以戴进、吴伟为代表，取法南宋马远、夏圭，用侧锋斧劈皴画出陡峭的山石与迎风的松树，笔势迅疾、墨气淋漓。他们多服务于宫廷与权贵，作品有强烈的现场感与戏剧性；后来被董其昌一系贬为“野狐禅”，却在日本与朝鲜影响深远。",
  traits: ["侧锋斧劈皴", "迅疾有力的用笔", "陡峭山石与松树", "戏剧性的构图", "宫廷与职业画师背景"],
  palette: ["#5c554a", "#2e4a62", "#8a6a45", "#e8ddc8", "#1b1b1b"],
  artists: ["戴进", "吴伟", "蓝瑛"],
  works: [
    { title: "《风雨归舟图》", year: "15 世纪" },
    { title: "《灞桥风雪图》", year: "15 世纪" },
    { title: "《长江万里图》", year: "16 世纪" }
  ],
  relations: [
    { target: "court-painting", type: "origin" },
    { target: "kano-school", type: "parallel" },
    { target: "literati-painting", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/zhepai.jpg", alt: "浙派的刚劲山水", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Zhe School", url: "https://www.metmuseum.org/toah/hd/zhes/hd_zhes.htm" },
    { label: "Britannica · Zhe school", url: "https://www.britannica.com/art/Zhe-school" }
  ],
  keywords: ["浙派", "戴进", "斧劈皴", "南宋院体", "zhe school"],
  updated: "2026-11"
},
{
  id: "yangzhou-eight",
  name: { zh: "扬州八怪", en: "Eight Eccentrics of Yangzhou", aliases: ["扬州画派"] },
  category: "school",
  period: { start: 1730, end: 1800, label: "清中期", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 扬州",
  media: ["painting", "text"],
  themes: ["nature", "text", "genre"],
  summary: "以“怪”为名：把书法笔法推成极端，卖给盐商与市民。",
  description: "扬州因盐业富庶，形成活跃的书画市场。金农、郑燮、李鱓等人不再依赖宫廷或赞助人，而以卖画为生；他们用夸张的书法性用笔画梅、竹、鬼趣与市井人物，题跋尖锐，造型刻意“生拙”。这种把个性与市场结合的姿态，被视为中国绘画现代性的早期征兆。",
  traits: ["书法性用笔的极端化", "生拙变形的造型", "诗书画印合一", "面向市场的题材", "个性与讥讽的题跋"],
  palette: ["#5c554a", "#8c3b2a", "#3f6b5a", "#e8ddc8", "#c9a227"],
  artists: ["金农", "郑燮", "李鱓", "黄慎"],
  works: [
    { title: "《墨竹图》", year: "18 世纪" },
    { title: "《梅花图册》", year: "1750s" },
    { title: "《鬼趣图》", year: "18 世纪" }
  ],
  relations: [
    { target: "literati-painting", type: "origin" },
    { target: "haipai", type: "influence" },
    { target: "nanga", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/yangzhou-eight.jpg", alt: "扬州八怪的写意花卉", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Yangzhou", url: "https://www.metmuseum.org/toah/hd/yang/hd_yang.htm" },
    { label: "Britannica · Eight Eccentrics", url: "https://www.britannica.com/art/Eight-Eccentrics-of-Yangzhou" }
  ],
  keywords: ["扬州八怪", "金农", "郑板桥", "市场", "yangzhou"],
  updated: "2026-11"
},
{
  id: "haipai",
  name: { zh: "海上画派", en: "Shanghai School", aliases: ["海派"] },
  category: "school",
  period: { start: 1850, end: 1930, label: "晚清—民国", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 上海",
  media: ["painting", "text", "print"],
  themes: ["genre", "nature", "portrait", "myth"],
  summary: "开埠城市的商业绘画：金石笔法、浓艳设色与市民趣味。",
  description: "上海开埠后聚集了大量卖画为生的画家。任伯年、吴昌硕、虚谷等人把金石碑学的笔法带进绘画，颜色浓艳、构图饱满，题材迎合市民：人物故事、花果、吉祥图样，也吸收西画的明暗与速写。海派因此成为中国画从文人自娱转向都市市场的转折点。",
  traits: ["金石笔法的线条", "浓艳饱和的设色", "饱满紧凑的构图", "市民喜爱的题材", "中西混合的观察方式"],
  palette: ["#8c3b2a", "#c9a227", "#3f6b5a", "#e8ddc8", "#1b1b1b"],
  artists: ["任伯年", "吴昌硕", "虚谷", "蒲华"],
  works: [
    { title: "《酸寒尉像》", year: "1888" },
    { title: "《桃实图》", year: "1900s" },
    { title: "《花果四条屏》", year: "19 世纪末" }
  ],
  relations: [
    { target: "literati-painting", type: "origin" },
    { target: "yangzhou-eight", type: "origin" },
    { target: "lingnan-school", type: "influence" },
    { target: "wumen-school", type: "origin" },
    { target: "songjiang-school", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/haipai.jpg", alt: "海上画派的浓艳花鸟", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "The Met · Shanghai School", url: "https://www.metmuseum.org/toah/hd/shsh/hd_shsh.htm" },
    { label: "上海博物馆", url: "https://www.shanghaimuseum.net/" }
  ],
  keywords: ["海派", "任伯年", "吴昌硕", "上海", "shanghai school"],
  updated: "2026-11"
},
{
  id: "lingnan-school",
  name: { zh: "岭南画派", en: "Lingnan School", aliases: ["岭南派"] },
  category: "school",
  period: { start: 1900, end: 1950, label: "20 世纪上半叶", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 广州",
  media: ["painting"],
  themes: ["nature", "politics", "landscape"],
  summary: "折衷中西：用撞水撞粉与写生，把中国画推向现代题材。",
  description: "高剑父、高奇峰、陈树人早年赴日，受日本画融合西洋写生的启发，回国后主张“折衷中西、融汇古今”。他们保留毛笔与宣纸，却引入焦点透视、明暗与实物写生，并发展出撞水撞粉的湿画技法；题材扩展到飞机、灯塔、战场与平民生活。",
  traits: ["撞水撞粉的湿画技法", "焦点透视与明暗", "实物写生", "现代题材", "中日技法的混合"],
  palette: ["#3f6b5a", "#8a6a45", "#2e4a62", "#c8392b", "#e8ddc8"],
  artists: ["高剑父", "高奇峰", "陈树人"],
  works: [
    { title: "《东战场的烈焰》", year: "1932" },
    { title: "《枫鹰图》", year: "20 世纪" },
    { title: "《岭南春色》", year: "1930s" }
  ],
  relations: [
    { target: "nihonga", type: "origin" },
    { target: "haipai", type: "origin" },
    { target: "changan-school", type: "influence" },
    { target: "xinjinling-school", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/lingnan-school.jpg", alt: "岭南画派的写生花鸟", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Lingnan school", url: "https://www.britannica.com/art/Lingnan-school" },
    { label: "广东省博物馆", url: "https://www.gdmuseum.com/" }
  ],
  keywords: ["岭南", "高剑父", "折衷", "撞水撞粉", "lingnan"],
  updated: "2026-11"
},
{
  id: "changan-school",
  name: { zh: "长安画派", en: "Chang'an School", aliases: ["长安画派"] },
  category: "school",
  period: { start: 1950, end: 1970, label: "1950—1960 年代", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 西安",
  media: ["painting"],
  themes: ["landscape", "genre", "politics"],
  summary: "把黄土高原画成新的山水：粗笔、干墨与劳动场景。",
  description: "赵望云、石鲁等人长期在陕北写生，把传统山水里没有的黄土塬、窑洞与修渠开荒搬进画面。他们用干笔焦墨、粗犷的皴法表现干旱的地质，构图贴近实地视角，人物与劳动成为山水的一部分。这条路径试图让中国画承担现实题材，同时不失去笔墨。",
  traits: ["黄土高原的地质感", "干笔焦墨与粗皴", "劳动与建设场景", "实地写生的视角", "现实题材的山水化"],
  palette: ["#8a6a45", "#5c554a", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["赵望云", "石鲁", "何海霞"],
  works: [
    { title: "《转战陕北》", year: "1959" },
    { title: "《黄河两岸度春秋》", year: "1960s" },
    { title: "《陕北秋色》", year: "1950s" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "xinjinling-school", type: "parallel" },
    { target: "social-realism", type: "parallel" },
    { target: "lingnan-school", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1959, caption: "程序生成样张 · 示意黄土高原的干笔与色块结构" },
  sources: [
    { label: "中国美术馆", url: "https://www.namoc.org/" },
    { label: "Britannica · Chinese painting since 1949", url: "https://www.britannica.com/art/Chinese-painting" }
  ],
  keywords: ["长安画派", "石鲁", "赵望云", "黄土高原", "changan"],
  updated: "2026-11"
},
{
  id: "xinjinling-school",
  name: { zh: "新金陵画派", en: "New Jinling School", aliases: ["江苏画派"] },
  category: "school",
  period: { start: 1950, end: 1970, label: "1950—1960 年代", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 南京",
  media: ["painting"],
  themes: ["landscape", "politics", "nature"],
  summary: "以写生改造山水：抱石皴、浓墨重彩与建设中的江南。",
  description: "傅抱石、钱松喦、亚明等人在南京形成群体，1960 年集体长途写生，把工厂、水库、铁路与革命圣地纳入山水。傅抱石的散锋“抱石皴”与泼墨设色，让画面既有速度感又有湿度；钱松喦则用浓墨重彩处理岩体。他们共同把水墨山水推向现实题材。",
  traits: ["散锋抱石皴", "浓墨重彩", "建设场景入画", "集体长途写生", "湿润的江南气质"],
  palette: ["#2e4a62", "#3f6b5a", "#8c3b2a", "#e8ddc8", "#1b1b1b"],
  artists: ["傅抱石", "钱松喦", "亚明", "宋文治"],
  works: [
    { title: "《江山如此多娇》（合作）", year: "1959" },
    { title: "《红岩》", year: "1960s" },
    { title: "《待细把江山图画》", year: "1961" }
  ],
  relations: [
    { target: "lingnan-school", type: "origin" },
    { target: "changan-school", type: "parallel" },
    { target: "literati-painting", type: "origin" }
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1960, caption: "程序生成样张 · 示意浓墨重彩的山水构成" },
  sources: [
    { label: "江苏省国画院", url: "http://www.jsmuseum.com/" },
    { label: "Britannica · Fu Baoshi", url: "https://www.britannica.com/biography/Fu-Baoshi" }
  ],
  keywords: ["新金陵", "傅抱石", "钱松喦", "写生", "xinjinling"],
  updated: "2026-11"
},
);
