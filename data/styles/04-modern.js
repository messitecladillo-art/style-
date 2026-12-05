window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "fauvism",
  name: { zh: "野兽派", en: "Fauvism", aliases: ["野兽主义"] },
  category: "modern",
  period: { start: 1904, end: 1909, label: "20 世纪初", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting"],
  themes: ["landscape", "portrait", "body", "ornament"],
  summary: "以未调和的纯色并置与粗放笔触，把色彩从描述中解放出来。",
  description: "野兽派画家不把颜色当作物体固有色，而当作情绪与结构的独立元素：红脸、绿天、蓝阴影并置，笔触粗放，透视与明暗被削弱。它只持续了几年，却把“色彩可以自主”这件事永久地写进现代艺术。",
  traits: ["未调和的纯色并置", "粗放、可见的笔触", "透视与明暗被削弱", "装饰性图案", "情绪化色彩"],
  palette: ["#e4572e", "#1f6f5c", "#1f4f8b", "#f2c14e", "#e8ddc8"],
  artists: ["亨利·马蒂斯", "安德烈·德兰", "莫里斯·德·弗拉曼克"],
  works: [
    { title: "《戴帽子的妇人》", year: "1905" },
    { title: "《舞蹈》", year: "1910" },
    { title: "《伦敦桥》", year: "1906" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "expressionism", type: "influence" },
    { target: "cubism", type: "parallel" },
    { target: "pointillism", type: "origin" },
    { target: "ecole-de-paris", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/fauvism.jpg", alt: "马蒂斯《戴帽子的妇人》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Matisse_Woman_with_a_Hat" },
  sources: [
    { label: "The Met · Fauvism", url: "https://www.metmuseum.org/toah/hd/fauv/hd_fauv.htm" },
    { label: "Britannica · Fauvism", url: "https://www.britannica.com/art/Fauvism" }
  ],
  keywords: ["野兽派", "马蒂斯", "纯色", "fauvism"],
  updated: "2026-11"
},
{
  id: "expressionism",
  name: { zh: "表现主义", en: "Expressionism", aliases: ["德国表现主义"] },
  category: "modern",
  period: { start: 1905, end: 1930, label: "20 世纪前期", precision: "decade" },
  regions: ["europe"],
  origin: "德国 · 德累斯顿、慕尼黑、柏林",
  media: ["painting", "print", "film"],
  themes: ["city", "body", "politics", "dream"],
  summary: "以扭曲形体、尖锐色彩与粗粝笔触，把内心焦虑推到画布表面。",
  description: "表现主义把“如何感受”置于“如何看见”之上：形体被拉长、扭断，色彩尖锐刺眼，笔触粗粝，城市、战争与性成为反复出现的焦虑来源。桥社与青骑士各有侧重，前者更街头、更木刻感，后者更朝向精神与抽象。",
  traits: ["扭曲变形的形体", "尖锐对比色", "粗粝、快速的笔触", "城市/战争/性焦虑", "木刻般的黑白张力"],
  palette: ["#c8392b", "#1f4f8b", "#3f6b5a", "#f2c14e", "#1b1b1b"],
  artists: ["爱德华·蒙克", "恩斯特·路德维希·基希纳", "埃米尔·诺尔德", "埃贡·席勒"],
  works: [
    { title: "《呐喊》", year: "1893" },
    { title: "《街头的五个女人》", year: "1913" },
    { title: "《最后的晚餐》", year: "1909" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "fauvism", type: "parallel" },
    { target: "new-objectivity", type: "reaction" },
    { target: "german-expressionist-film", type: "influence" },
    { target: "neo-expressionism", type: "influence" },
    { target: "expressionist-architecture", type: "influence" },
    { target: "die-bruecke", type: "parallel" },
    { target: "blue-rider", type: "influence" },
    { target: "ecole-de-paris", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/expressionism.jpg", alt: "蒙克《呐喊》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Munch_The_Scream" },
  sources: [
    { label: "The Met · Expressionism", url: "https://www.metmuseum.org/toah/hd/expr/hd_expr.htm" },
    { label: "Britannica · Expressionism", url: "https://www.britannica.com/art/Expressionism" }
  ],
  keywords: ["表现主义", "蒙克", "桥社", "青骑士", "expressionism"],
  updated: "2026-11"
},
{
  id: "cubism",
  name: { zh: "立体主义", en: "Cubism", aliases: ["立体派"] },
  category: "modern",
  period: { start: 1907, end: 1914, label: "20 世纪前期", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "sculpture", "collage"],
  themes: ["still-life", "portrait", "body", "city"],
  summary: "把对象拆成多视点的几何切面，在平面上重建空间与时间。",
  description: "立体主义拒绝单点透视：同一对象的不同侧面被同时摊开，形体分解为几何切面，空间变成浅浮雕式的推拉。分析阶段几乎单色，综合阶段引入拼贴、文字与现成材料；它把“看”从一瞬间变成一段时间。",
  traits: ["多视点同时呈现", "几何切面与浅空间", "分析/综合两阶段", "拼贴与文字入画", "单色/土色系"],
  palette: ["#8a6a45", "#5c554a", "#1f4f8b", "#c9a227", "#1b1b1b"],
  artists: ["巴勃罗·毕加索", "乔治·布拉克", "胡安·格里斯"],
  works: [
    { title: "《亚维农少女》", year: "1907" },
    { title: "《吉他》", year: "1913" },
    { title: "《三个音乐家》", year: "1921" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "orphism", type: "branch" },
    { target: "futurism", type: "influence" },
    { target: "vorticism", type: "influence" },
    { target: "fauvism", type: "parallel" },
    { target: "suprematism", type: "influence" },
    { target: "de-stijl", type: "influence" },
    { target: "dada", type: "influence" },
    { target: "purism", type: "influence" },
    { target: "precisionism", type: "influence" },
    { target: "rayonism", type: "influence" },
    { target: "blue-rider", type: "parallel" },
    { target: "ecole-de-paris", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/cubism.jpg", alt: "毕加索《亚维农少女》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Picasso_Les_Demoiselles_dAvignon" },
  sources: [
    { label: "The Met · Cubism", url: "https://www.metmuseum.org/toah/hd/cube/hd_cube.htm" },
    { label: "Britannica · Cubism", url: "https://www.britannica.com/art/Cubism" }
  ],
  keywords: ["立体主义", "毕加索", "布拉克", "拼贴", "cubism"],
  updated: "2026-11"
},
{
  id: "orphism",
  name: { zh: "俄耳甫斯主义", en: "Orphism", aliases: ["俄耳甫斯立体主义"] },
  category: "modern",
  period: { start: 1912, end: 1914, label: "20 世纪前期", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting"],
  themes: ["abstraction", "nature", "city"],
  summary: "以同心圆、色环与同时对比，把立体主义推向纯色彩的抽象。",
  description: "俄耳甫斯主义把立体主义的几何拆解转成色彩的运动：同心圆、色环与光谱般的渐变在画面中旋转，形与色不再依附对象，而追求音乐般的“同时性”。它短暂却关键，把抽象从几何结构引向纯色与光。",
  traits: ["同心圆与色环", "同时对比", "光谱渐变", "非具象", "音乐性的节奏"],
  palette: ["#e4572e", "#1f4f8b", "#f2c14e", "#3f6b5a", "#e8ddc8"],
  artists: ["罗贝尔·德劳内", "索尼娅·德劳内", "弗兰蒂谢克·库普卡"],
  works: [
    { title: "《同时圆盘》", year: "1913" },
    { title: "《窗》", year: "1912" }
  ],
  relations: [
    { target: "cubism", type: "branch" },
    { target: "color-field", type: "influence" },
    { target: "blue-rider", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "psychedelic", seed: 1912, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Orphism", url: "https://www.moma.org/collection/terms/orphism" },
    { label: "Britannica · Orphism", url: "https://www.britannica.com/art/Orphism" }
  ],
  keywords: ["俄耳甫斯", "德劳内", "色环", "抽象", "orphism"],
  updated: "2026-11"
},
{
  id: "futurism",
  name: { zh: "未来主义", en: "Futurism", aliases: ["未来派"] },
  category: "modern",
  period: { start: 1910, end: 1930, label: "20 世纪前期", precision: "year" },
  regions: ["europe"],
  origin: "意大利 · 米兰、罗马",
  media: ["painting", "sculpture", "graphic"],
  themes: ["city", "technology", "politics", "body"],
  summary: "以重复、斜线与速度感，把机器、战争与城市运动变成视觉。",
  description: "未来主义崇拜速度、机器与战争，把运动拆成连续的重复形：狗的腿、人的手臂、汽车与光线被画成多重叠影，斜线和对角线把画面推向观者。它同时是艺术运动与政治宣言，排版、海报与建筑都被卷入同一套速度美学。",
  traits: ["速度线与重复叠影", "斜线/对角线构图", "机械与城市", "高饱和色", "艺术与政治宣言合一"],
  palette: ["#c8392b", "#1f4f8b", "#f2c14e", "#1b1b1b", "#e8ddc8"],
  artists: ["翁贝托·波丘尼", "贾科莫·巴拉", "吉诺·塞韦里尼"],
  works: [
    { title: "《城市的兴起》", year: "1910" },
    { title: "《拴着皮带的狗》", year: "1912" },
    { title: "《弹性》", year: "1912" }
  ],
  relations: [
    { target: "cubism", type: "influence" },
    { target: "vorticism", type: "parallel" },
    { target: "constructivism", type: "parallel" },
    { target: "rayonism", type: "parallel" },
    { target: "retro-futurism", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/futurism.jpg", alt: "巴拉《拴着皮带的狗》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Balla_Dynamism_of_a_Dog_on_a_Leash" },
  sources: [
    { label: "The Met · Futurism", url: "https://www.metmuseum.org/toah/hd/futu/hd_futu.htm" },
    { label: "Britannica · Futurism", url: "https://www.britannica.com/art/Futurism" }
  ],
  keywords: ["未来主义", "速度", "波丘尼", "巴拉", "futurism"],
  updated: "2026-11"
},
{
  id: "vorticism",
  name: { zh: "漩涡主义", en: "Vorticism", aliases: ["旋涡派"] },
  category: "modern",
  period: { start: 1914, end: 1920, label: "一战前后", precision: "year" },
  regions: ["europe"],
  origin: "英国 · 伦敦",
  media: ["painting", "print", "graphic"],
  themes: ["city", "technology", "politics"],
  summary: "以硬边几何、机械形式与爆炸性构图，回应英国的城市与战争。",
  description: "漩涡主义是英国对立体主义与未来主义的回应：硬边几何、机械部件与爆炸般的放射线构成画面，黑白版画与杂志排版同样重要。它寿命很短，被战争打断，却把“漩涡”当作能量中心，连接了机器美学与英国现代主义。",
  traits: ["硬边几何", "机械部件与放射线", "爆炸/漩涡构图", "黑白版画与杂志", "短命而激烈"],
  palette: ["#1b1b1b", "#c8392b", "#1f4f8b", "#e8ddc8", "#5c554a"],
  artists: ["温德姆·刘易斯", "雅各布·爱泼斯坦"],
  works: [
    { title: "《爆炸》", year: "1915" },
    { title: "《漩涡》杂志封面", year: "1914" }
  ],
  relations: [
    { target: "cubism", type: "influence" },
    { target: "futurism", type: "parallel" },
    { target: "constructivism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "construct", seed: 1914, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Vorticism", url: "https://www.tate.org.uk/art/art-terms/v/vorticism" },
    { label: "Britannica · Vorticism", url: "https://www.britannica.com/art/Vorticism" }
  ],
  keywords: ["漩涡主义", "英国", "刘易斯", "机械", "vorticism"],
  updated: "2026-11"
},
{
  id: "suprematism",
  name: { zh: "至上主义", en: "Suprematism", aliases: ["至上派"] },
  category: "modern",
  period: { start: 1915, end: 1925, label: "俄国先锋", precision: "year" },
  regions: ["europe"],
  origin: "俄罗斯 · 彼得格勒、维捷布斯克",
  media: ["painting", "graphic", "architecture"],
  themes: ["abstraction", "technology", "politics"],
  summary: "以纯几何形在无物象空间中漂浮，宣告绘画的“零度”。",
  description: "至上主义把绘画削减到最基本的形与色：黑方块、圆、十字与斜线在白色或浅色背景上漂浮，没有透视、没有对象、没有叙事。马列维奇认为这是通往“无物象世界”的入口；它随后被构成主义与设计吸收，成为现代抽象的原点之一。",
  traits: ["黑方块/圆/十字", "纯色几何", "无物象", "漂浮的浅空间", "白底与极简"],
  palette: ["#1b1b1b", "#c8392b", "#f2c14e", "#1f4f8b", "#e8ddc8"],
  artists: ["卡济米尔·马列维奇", "埃尔·李西茨基"],
  works: [
    { title: "《黑方块》", year: "1915" },
    { title: "《白上白》", year: "1918" },
    { title: "《红楔子》", year: "1920" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "constructivism", type: "influence" },
    { target: "de-stijl", type: "parallel" },
    { target: "rayonism", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/suprematism.jpg", alt: "马列维奇《黑方块》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Malevich_Black_Square" },
  sources: [
    { label: "Tate · Suprematism", url: "https://www.tate.org.uk/art/art-terms/s/suprematism" },
    { label: "Britannica · Suprematism", url: "https://www.britannica.com/art/Suprematism" }
  ],
  keywords: ["至上主义", "马列维奇", "黑方块", "抽象", "suprematism"],
  updated: "2026-11"
},
{
  id: "constructivism",
  name: { zh: "构成主义", en: "Constructivism", aliases: ["俄国构成主义"] },
  category: "modern",
  period: { start: 1915, end: 1930, label: "俄国革命时期", precision: "year" },
  regions: ["europe"],
  origin: "俄罗斯 · 莫斯科、彼得格勒",
  media: ["painting", "graphic", "architecture", "typography"],
  themes: ["politics", "technology", "city", "text"],
  summary: "以几何结构、工业材料与文字排版，把艺术变成生产与社会行动。",
  description: "构成主义拒绝“为艺术而艺术”，把艺术家当作工程师：几何形体、红黑对比、斜向排版与照片蒙太奇被用于海报、书籍、舞台与建筑。塔特林的第三国际纪念塔把结构、运动与革命宣传合成一体；它的排版语法后来进入瑞士国际主义。",
  traits: ["几何构成与红黑", "斜向排版", "工业材料", "照片蒙太奇", "宣传与社会功能"],
  palette: ["#c8392b", "#1b1b1b", "#e8ddc8", "#5c554a", "#1f4f8b"],
  artists: ["弗拉基米尔·塔特林", "亚历山大·罗德琴科", "埃尔·李西茨基"],
  works: [
    { title: "第三国际纪念塔", year: "1919" },
    { title: "《罗斯塔窗口》海报", year: "1920" },
    { title: "《关于此》书籍封面", year: "1923" }
  ],
  relations: [
    { target: "suprematism", type: "origin" },
    { target: "bauhaus", type: "parallel" },
    { target: "de-stijl", type: "parallel" },
    { target: "swiss-style", type: "influence" },
    { target: "futurism", type: "parallel" },
    { target: "vorticism", type: "parallel" },
    { target: "new-vision", type: "origin" },
    { target: "rayonism", type: "origin" },
    { target: "mir-iskusstva", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/constructivism.jpg", alt: "罗德琴科构成主义海报", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rodchenko_poster" },
  sources: [
    { label: "MoMA · Constructivism", url: "https://www.moma.org/collection/terms/constructivism" },
    { label: "Britannica · Constructivism", url: "https://www.britannica.com/art/Constructivism-art" }
  ],
  keywords: ["构成主义", "塔特林", "罗德琴科", "排版", "constructivism"],
  updated: "2026-11"
},
{
  id: "de-stijl",
  name: { zh: "风格派", en: "De Stijl", aliases: ["新造型主义", "Neoplasticism"] },
  category: "modern",
  period: { start: 1917, end: 1931, label: "荷兰现代主义", precision: "year" },
  regions: ["europe"],
  origin: "荷兰 · 莱顿、阿姆斯特丹",
  media: ["painting", "architecture", "furniture", "graphic"],
  themes: ["abstraction", "city", "technology"],
  summary: "以水平/垂直线、原色与黑白，把视觉现实压缩成普遍秩序。",
  description: "风格派追求一种普遍、非个人的视觉语言：画面只允许水平与垂直线、红黄蓝三原色与黑白灰，非对称地保持平衡。蒙德里安的绘画、里特维尔德的家具与施罗德住宅共享同一套规则；它把抽象从画面扩展到空间与生活。",
  traits: ["水平/垂直线", "红黄蓝 + 黑白灰", "非对称平衡", "平面与浅空间", "绘画/家具/建筑统一"],
  palette: ["#c8392b", "#f2c14e", "#1f4f8b", "#f5f1e8", "#1b1b1b"],
  artists: ["皮特·蒙德里安", "特奥·凡·杜斯堡", "赫里特·里特维尔德"],
  works: [
    { title: "《红黄蓝构图》", year: "1930" },
    { title: "施罗德住宅", year: "1924" },
    { title: "《风格派》杂志", year: "1917–32" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "bauhaus", type: "parallel" },
    { target: "international-style", type: "influence" },
    { target: "suprematism", type: "parallel" },
    { target: "constructivism", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/de-stijl.jpg", alt: "蒙德里安红黄蓝构图", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Mondrian_Composition_with_Red_Blue_and_Yellow" },
  sources: [
    { label: "Tate · De Stijl", url: "https://www.tate.org.uk/art/art-terms/d/de-stijl" },
    { label: "Britannica · De Stijl", url: "https://www.britannica.com/art/De-Stijl" }
  ],
  keywords: ["风格派", "蒙德里安", "新造型", "原色", "de stijl"],
  updated: "2026-11"
},
{
  id: "dada",
  name: { zh: "达达", en: "Dada", aliases: ["达达主义"] },
  category: "modern",
  period: { start: 1916, end: 1923, label: "一战前后", precision: "year" },
  regions: ["europe", "north-america"],
  origin: "苏黎世、柏林、巴黎、纽约",
  media: ["collage", "painting", "performance", "graphic"],
  themes: ["politics", "body", "text", "dream"],
  summary: "以拼贴、现成品与荒诞行动，攻击艺术制度与理性本身。",
  description: "达达诞生于一战的荒诞感：如果文明能制造这样的战争，那么艺术的传统也值得怀疑。艺术家用报纸剪贴、照片蒙太奇、现成品与偶然操作，攻击博物馆、语言与理性；它没有统一风格，却为超现实主义、激浪派与朋克提供了方法。",
  traits: ["照片蒙太奇与拼贴", "现成品", "文字游戏与错位", "偶然与即兴", "反艺术与挑衅"],
  palette: ["#1b1b1b", "#c8392b", "#e8ddc8", "#5c554a", "#c9a227"],
  artists: ["马塞尔·杜尚", "汉娜·霍克", "库尔特·施维特斯"],
  works: [
    { title: "《泉》", year: "1917" },
    { title: "《用菜刀切开德国最后的魏玛啤酒肚》", year: "1919" },
    { title: "《旋转》", year: "1919" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "surrealism", type: "influence" },
    { target: "fluxus", type: "influence" },
    { target: "punk-new-wave", type: "influence" },
    { target: "pop-art", type: "influence" },
    { target: "nouveau-realisme", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1916, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Dada", url: "https://www.tate.org.uk/art/art-terms/d/dada" },
    { label: "Britannica · Dada", url: "https://www.britannica.com/art/Dada" }
  ],
  keywords: ["达达", "杜尚", "现成品", "拼贴", "dada"],
  updated: "2026-11"
},
{
  id: "metaphysical",
  name: { zh: "形而上绘画", en: "Metaphysical Painting", aliases: ["形而上派", "Pittura Metafisica"] },
  category: "modern",
  period: { start: 1910, end: 1920, label: "20 世纪前期", precision: "year" },
  regions: ["europe"],
  origin: "意大利 · 费拉拉",
  media: ["painting"],
  themes: ["dream", "city", "myth", "still-life"],
  summary: "以空荡拱廊、人体模型与不祥光影，制造梦境般的静止。",
  description: "形而上绘画把城市画成空荡的舞台：拱廊、广场、钟表、人体模型与石膏像在斜射光下投出长影，透视准确却不合逻辑。它不解释梦境，而是让日常物件在错误的关系中变得陌生，直接通向超现实主义。",
  traits: ["空荡广场与拱廊", "人体模型/石膏像", "长影与斜射光", "准确但不合逻辑的透视", "不祥的静默"],
  palette: ["#c9a227", "#8a6a45", "#2e4a62", "#e8ddc8", "#3a2b25"],
  artists: ["乔治·德·基里科", "卡洛·卡拉", "乔治·莫兰迪"],
  works: [
    { title: "《一条街道的忧郁与神秘》", year: "1914" },
    { title: "《占卜者的报酬》", year: "1913" }
  ],
  relations: [
    { target: "symbolism", type: "origin" },
    { target: "surrealism", type: "influence" },
    { target: "new-objectivity", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "surreal", seed: 1914, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Metaphysical art", url: "https://www.tate.org.uk/art/art-terms/m/metaphysical-art" },
    { label: "Britannica · Metaphysical painting", url: "https://www.britannica.com/art/Metaphysical-painting" }
  ],
  keywords: ["形而上", "基里科", "莫兰迪", "梦境", "metaphysical"],
  updated: "2026-11"
},
{
  id: "surrealism",
  name: { zh: "超现实主义", en: "Surrealism", aliases: ["超现实派"] },
  category: "modern",
  period: { start: 1920, end: 1960, label: "20 世纪", precision: "decade" },
  regions: ["europe", "north-america", "latin-america"],
  origin: "法国 · 巴黎",
  media: ["painting", "collage", "sculpture", "film"],
  themes: ["dream", "body", "politics", "myth"],
  summary: "以梦境、偶然与潜意识，把不可能之物画得如同真实。",
  description: "超现实主义从达达的破坏转向潜意识的勘探：自动书写、催眠、拼贴与“客观偶然”被用来绕过理性。达利与马格利特把荒诞画得极其写实，恩斯特与米罗则让形式自行生长；它同时是一场文学与政治运动。",
  traits: ["精确写实的荒诞", "梦境空间与非逻辑并置", "自动书写/偶然", "拼贴与物体", "潜意识与欲望"],
  palette: ["#2e4a62", "#c9a227", "#7d1f2a", "#e8ddc8", "#3f6b5a"],
  artists: ["萨尔瓦多·达利", "勒内·马格利特", "马克斯·恩斯特", "胡安·米罗"],
  works: [
    { title: "《记忆的永恒》", year: "1931" },
    { title: "《形象的叛逆》", year: "1929" },
    { title: "《被夜莺惊吓的两个孩子》", year: "1924" }
  ],
  relations: [
    { target: "dada", type: "origin" },
    { target: "metaphysical", type: "origin" },
    { target: "abstract-expressionism", type: "influence" },
    { target: "pop-art", type: "influence" },
    { target: "mannerism", type: "origin" },
    { target: "symbolism", type: "origin" },
    { target: "art-informel", type: "influence" },
    { target: "polish-poster", type: "influence" },
    { target: "german-expressionist-film", type: "parallel" },
    { target: "magic-realism", type: "parallel" },
    { target: "ecole-de-paris", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "surreal", seed: 1924, caption: "程序生成样张 · 超现实主义代表作品仍在版权期内，此处展示其视觉语法" },
  sources: [
    { label: "The Met · Surrealism", url: "https://www.metmuseum.org/toah/hd/surr/hd_surr.htm" },
    { label: "Britannica · Surrealism", url: "https://www.britannica.com/art/Surrealism" }
  ],
  keywords: ["超现实主义", "达利", "马格利特", "梦境", "surrealism"],
  updated: "2026-11"
},
{
  id: "bauhaus",
  name: { zh: "包豪斯", en: "Bauhaus", aliases: ["国立包豪斯", "Bauhaus School"] },
  category: "modern",
  period: { start: 1919, end: 1933, label: "魏玛—德绍—柏林", precision: "year" },
  regions: ["europe"],
  origin: "德国",
  media: ["architecture", "graphic", "furniture", "painting", "typography"],
  themes: ["abstraction", "city", "technology"],
  summary: "以几何原型、原色与功能秩序统一艺术与工业，形成可复制的现代设计语言。",
  description: "包豪斯不是单一画派，而是一所把工艺、艺术与工业训练放在同一张课表里的学校。基础课程用圆、方、三角和红黄蓝拆解视觉经验，工作坊则把这些练习带进家具、字体、海报与建筑。它追求的不是装饰风格，而是让形式从材料、结构与使用中长出来。",
  traits: ["圆、方、三角作为基本构件", "红黄蓝与黑白灰构成色系", "无衬线字体与网格化版面", "结构暴露，装饰被取消", "功能先于象征，标准化可复制"],
  palette: ["#d23b2e", "#e8b21a", "#1f4f8b", "#f2efe6", "#1b1b1b"],
  artists: ["瓦尔特·格罗皮乌斯", "保罗·克利", "约瑟夫·阿尔伯斯"],
  works: [
    { title: "包豪斯德绍校舍", year: "1926" },
    { title: "瓦西里椅", year: "1925" },
    { title: "包豪斯展览海报", year: "1923" }
  ],
  relations: [
    { target: "de-stijl", type: "parallel" },
    { target: "constructivism", type: "parallel" },
    { target: "international-style", type: "influence" },
    { target: "swiss-style", type: "influence" },
    { target: "art-deco", type: "parallel" },
    { target: "mid-century-modern", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "bauhaus", seed: 1919, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Bauhaus", url: "https://www.moma.org/collection/terms/bauhaus" },
    { label: "Britannica · Bauhaus", url: "https://www.britannica.com/topic/Bauhaus" }
  ],
  keywords: ["包豪斯", "bauhaus", "现代主义", "网格", "功能主义", "格罗皮乌斯"],
  updated: "2026-11"
},
{
  id: "purism",
  name: { zh: "纯粹主义", en: "Purism", aliases: ["纯粹派"] },
  category: "modern",
  period: { start: 1918, end: 1926, label: "20 世纪前期", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "architecture", "graphic"],
  themes: ["still-life", "abstraction", "technology"],
  summary: "以清晰轮廓、机械比例与纯色平面，净化立体主义的碎片。",
  description: "纯粹主义是奥尚方与勒·柯布西耶对立体主义“混乱”的回应：物体被简化为轮廓清晰的几何体，画面采用机械般的比例与纯色平面，题材多为静物、吉他、瓶子与建筑。它把绘画的秩序感直接转译成建筑与设计的方法。",
  traits: ["清晰轮廓与几何体", "机械比例", "纯色平面", "静物/建筑题材", "秩序与净化"],
  palette: ["#e8ddc8", "#1f4f8b", "#c8392b", "#8a8174", "#1b1b1b"],
  artists: ["阿梅代·奥尚方", "勒·柯布西耶"],
  works: [
    { title: "《静物》", year: "1920" },
    { title: "《纯粹主义宣言》", year: "1918" }
  ],
  relations: [
    { target: "cubism", type: "reaction" },
    { target: "international-style", type: "influence" },
    { target: "art-deco", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "minimal", seed: 1918, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Purism", url: "https://www.moma.org/collection/terms/purism" },
    { label: "Britannica · Purism", url: "https://www.britannica.com/art/Purism" }
  ],
  keywords: ["纯粹主义", "奥尚方", "柯布西耶", "几何", "purism"],
  updated: "2026-11"
},
{
  id: "precisionism",
  name: { zh: "精确主义", en: "Precisionism", aliases: ["美国精确主义"] },
  category: "modern",
  period: { start: 1920, end: 1940, label: "美国两次大战之间", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约、中西部",
  media: ["painting", "photography"],
  themes: ["city", "technology", "landscape", "still-life"],
  summary: "以锐利边缘、工业建筑与空无一人，描绘美国机器的几何。",
  description: "精确主义把美国的新工业景观——工厂、谷仓、摩天楼、桥梁——画成干净、锐利、几乎无人的几何体。画面表面平滑，细节被简化，光影清晰；它既赞美机器时代，也透出一种空旷与疏离。与欧洲立体主义不同，它不打碎形体，而是把形体擦得更亮、更硬。",
  traits: ["锐利边缘与平滑表面", "工厂/谷仓/摩天楼", "空无一人", "几何简化", "清晰光影"],
  palette: ["#8a8174", "#1f4f8b", "#c8392b", "#e8ddc8", "#3a2b25"],
  artists: ["查尔斯·希勒", "乔治亚·欧姬芙", "查尔斯·德穆斯"],
  works: [
    { title: "《福特工厂》", year: "1927" },
    { title: "《曼哈顿》", year: "1932" },
    { title: "《我看到了金色的数字》", year: "1928" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "art-deco", type: "parallel" },
    { target: "photorealism", type: "influence" },
    { target: "new-objectivity", type: "parallel" },
    { target: "ashcan-school", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/precisionism.jpg", alt: "希勒《福特工厂》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sheeler_Ford_Plant" },
  sources: [
    { label: "The Met · Precisionism", url: "https://www.metmuseum.org/toah/hd/prec/hd_prec.htm" },
    { label: "Britannica · Precisionism", url: "https://www.britannica.com/art/Precisionism" }
  ],
  keywords: ["精确主义", "希勒", "欧姬芙", "工业", "precisionism"],
  updated: "2026-11"
},
{
  id: "harlem-renaissance",
  name: { zh: "哈莱姆文艺复兴", en: "Harlem Renaissance", aliases: ["新黑人运动"] },
  category: "modern",
  period: { start: 1920, end: 1940, label: "两次大战之间", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约哈莱姆",
  media: ["painting", "photography", "graphic", "illustration"],
  themes: ["identity", "city", "portrait", "politics"],
  summary: "以肖像、音乐与城市生活，构建非裔美国人的现代身份。",
  description: "哈莱姆文艺复兴是文学、音乐与视觉艺术同时发生的运动：画家以肖像、街景、爵士与迁徙经验构建新的黑人主体形象，既吸收现代主义的几何与平面，也拒绝当时流行的刻板印象。它为后来的民权艺术与身份政治提供了视觉语言。",
  traits: ["肖像与身份建构", "爵士/城市生活", "平面装饰与几何", "非洲母题", "社区叙事"],
  palette: ["#8a6a45", "#c8392b", "#1f4f8b", "#c9a227", "#e8ddc8"],
  artists: ["阿伦·道格拉斯", "雅各布·劳伦斯", "奥古斯塔·萨维奇"],
  works: [
    { title: "《迁徙系列》", year: "1940–41" },
    { title: "《方面布吉伍吉》", year: "1942" },
    { title: "《黑人生命》", year: "1927" }
  ],
  relations: [
    { target: "art-deco", type: "parallel" },
    { target: "social-realism", type: "parallel" },
    { target: "mexican-muralism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "deco", seed: 1925, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "The Met · Harlem Renaissance", url: "https://www.metmuseum.org/toah/hd/harl/hd_harl.htm" },
    { label: "Britannica · Harlem Renaissance", url: "https://www.britannica.com/event/Harlem-Renaissance-American-literature-and-art" }
  ],
  keywords: ["哈莱姆", "非裔美国", "爵士", "身份", "harlem"],
  updated: "2026-11"
},
{
  id: "mexican-muralism",
  name: { zh: "墨西哥壁画运动", en: "Mexican Muralism", aliases: ["墨西哥壁画三杰"] },
  category: "modern",
  period: { start: 1920, end: 1950, label: "墨西哥革命后", precision: "decade" },
  regions: ["latin-america"],
  origin: "墨西哥 · 墨西哥城",
  media: ["painting", "mural"],
  themes: ["politics", "myth", "identity", "city"],
  summary: "以公共墙面、历史叙事与土著母题，把革命变成可读的图像。",
  description: "墨西哥壁画运动把艺术从画廊搬到公共建筑：里维拉、奥罗斯科与西凯罗斯用巨大的墙面讲述前哥伦布历史、殖民、革命与阶级，人物强健、轮廓清晰，构图像舞台。它既是政治宣传，也是拉美现代主义最具公共性的形态。",
  traits: ["大型公共壁画", "历史/革命叙事", "土著与农民形象", "强轮廓与纪念碑式人体", "政治象征"],
  palette: ["#a33b2a", "#c9a227", "#3f6b5a", "#1f4f8b", "#e8ddc8"],
  artists: ["迭戈·里维拉", "何塞·克莱门特·奥罗斯科", "大卫·阿尔法罗·西凯罗斯"],
  works: [
    { title: "《墨西哥历史》", year: "1929–35" },
    { title: "《美国文明》", year: "1933" },
    { title: "《新民主》", year: "1944" }
  ],
  relations: [
    { target: "maya", type: "origin" },
    { target: "social-realism", type: "parallel" },
    { target: "harlem-renaissance", type: "parallel" },
    { target: "teotihuacan", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/mexican-muralism.jpg", alt: "里维拉壁画局部", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Diego_Rivera_mural" },
  sources: [
    { label: "The Met · Mexican Muralism", url: "https://www.metmuseum.org/toah/hd/mexm/hd_mexm.htm" },
    { label: "Britannica · Mexican muralism", url: "https://www.britannica.com/art/Mexican-muralism" }
  ],
  keywords: ["墨西哥", "壁画", "里维拉", "奥罗斯科", "muralism"],
  updated: "2026-11"
},
{
  id: "new-objectivity",
  name: { zh: "新客观主义", en: "New Objectivity", aliases: ["Neue Sachlichkeit"] },
  category: "modern",
  period: { start: 1920, end: 1933, label: "魏玛共和国", precision: "year" },
  regions: ["europe"],
  origin: "德国 · 曼海姆、柏林",
  media: ["painting", "photography", "graphic"],
  themes: ["portrait", "city", "politics", "body"],
  summary: "以冷静、锐利、近乎临床的写实，记录魏玛社会的裂痕。",
  description: "新客观主义是对表现主义情绪泛滥的回应：画家以锐利细节、冷静色彩和近乎临床的观察描绘都市、妓女、伤残者、政客与工厂，讽刺藏在精确里。它与同期的新客观主义摄影共享“正面、清晰、无浪漫化”的方法。",
  traits: ["冷峻写实与锐利细节", "都市/肖像/身体", "讽刺与去浪漫化", "正面构图", "社会裂痕的记录"],
  palette: ["#5c554a", "#8a6a45", "#1f4f8b", "#c8392b", "#e8ddc8"],
  artists: ["奥托·迪克斯", "乔治·格罗斯", "克里斯蒂安·沙德"],
  works: [
    { title: "《大都会》", year: "1927–28" },
    { title: "《柱子》", year: "1926" },
    { title: "《丑闻》", year: "1925" }
  ],
  relations: [
    { target: "expressionism", type: "reaction" },
    { target: "precisionism", type: "parallel" },
    { target: "photorealism", type: "influence" },
    { target: "metaphysical", type: "parallel" },
    { target: "social-realism", type: "parallel" },
    { target: "new-vision", type: "origin" },
    { target: "typology-photography", type: "influence" },
    { target: "magic-realism", type: "influence" },
    { target: "die-bruecke", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1925, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · New Objectivity", url: "https://www.tate.org.uk/art/art-terms/n/new-objectivity" },
    { label: "Britannica · New Objectivity", url: "https://www.britannica.com/art/New-Objectivity" }
  ],
  keywords: ["新客观", "魏玛", "迪克斯", "格罗斯", "new objectivity"],
  updated: "2026-11"
},
{
  id: "art-deco",
  name: { zh: "装饰艺术", en: "Art Deco", aliases: ["Style Moderne", "装饰艺术运动"] },
  category: "modern",
  period: { start: 1920, end: 1940, label: "两次大战之间", precision: "year" },
  regions: ["europe", "north-america", "global"],
  origin: "法国 · 巴黎",
  media: ["architecture", "graphic", "furniture", "ceramics", "metalwork"],
  themes: ["ornament", "city", "technology", "identity"],
  summary: "以几何对称、金属色与流线造型，把现代速度包装成奢华。",
  description: "装饰艺术把现代主义的几何与机器美学转成奢华装饰：放射状太阳纹、锯齿、阶梯形、流线型与人造材料（铬、玻璃、漆）并置，色彩以黑、金、翡翠绿为主。它既服务摩天楼与影院，也进入香水瓶、海报与珠宝。",
  traits: ["几何对称与放射纹", "黑金与宝石色", "流线型与阶梯形", "铬/玻璃/漆等新材料", "奢华装饰与机器美学"],
  palette: ["#c9a227", "#1b1b1b", "#1f6f5c", "#e8ddc8", "#7d1f2a"],
  artists: ["埃米尔-雅克·鲁尔曼", "塔玛拉·德·兰碧卡", "威廉·凡·阿伦"],
  works: [
    { title: "克莱斯勒大厦", year: "1930" },
    { title: "《自画像》", year: "1929" },
    { title: "装饰艺术屏风", year: "1925" }
  ],
  relations: [
    { target: "art-nouveau", type: "reaction" },
    { target: "bauhaus", type: "parallel" },
    { target: "precisionism", type: "parallel" },
    { target: "purism", type: "parallel" },
    { target: "harlem-renaissance", type: "parallel" },
    { target: "memphis", type: "influence" },
    { target: "expressionist-architecture", type: "parallel" },
    { target: "retro-futurism", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "deco", seed: 1925, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "The Met · Art Deco", url: "https://www.metmuseum.org/toah/hd/artd/hd_artd.htm" },
    { label: "Britannica · Art Deco", url: "https://www.britannica.com/art/Art-Deco" }
  ],
  keywords: ["装饰艺术", "art deco", "几何", "金", "流线"],
  updated: "2026-11"
},
{
  id: "social-realism",
  name: { zh: "社会现实主义", en: "Social Realism", aliases: ["社会写实主义"] },
  category: "modern",
  period: { start: 1929, end: 1960, label: "大萧条—战后", precision: "decade" },
  regions: ["north-america", "europe", "latin-america"],
  origin: "美国、墨西哥、苏联",
  media: ["painting", "print", "photography"],
  themes: ["politics", "genre", "city", "identity"],
  summary: "以清晰叙事与英雄化劳动，把艺术变成社会动员与批判。",
  description: "社会现实主义在 1930 年代的大萧条与反法西斯运动中成型：艺术家描绘工人、失业者、罢工与城市贫困，构图清晰、人物可辨，目的是让观者立即理解并行动。它与苏联社会主义现实主义共享“可读性”，但批判对象与政治立场不同。",
  traits: ["清晰叙事与可辨人物", "劳动/贫困/罢工", "英雄化或纪念碑式构图", "写实造型", "宣传与批判并存"],
  palette: ["#8a6a45", "#c8392b", "#1f4f8b", "#5c554a", "#e8ddc8"],
  artists: ["本·沙恩", "托马斯·哈特·本顿", "约翰·斯图尔特·库里"],
  works: [
    { title: "《萨科与万泽蒂》", year: "1931–32" },
    { title: "《美国今天》", year: "1930–31" },
    { title: "《堪萨斯》", year: "1937" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "mexican-muralism", type: "parallel" },
    { target: "new-objectivity", type: "parallel" },
    { target: "harlem-renaissance", type: "parallel" },
    { target: "peredvizhniki", type: "origin" },
    { target: "ashcan-school", type: "origin" },
    { target: "american-regionalism", type: "parallel" },
    { target: "changan-school", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/social-realism.jpg", alt: "沙恩《萨科与万泽蒂》", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ben_Shahn_Sacco_and_Vanzetti" },
  sources: [
    { label: "The Met · Social Realism", url: "https://www.metmuseum.org/toah/hd/socr/hd_socr.htm" },
    { label: "Britannica · Social realism", url: "https://www.britannica.com/art/Social-Realism-art" }
  ],
  keywords: ["社会现实主义", "大萧条", "本·沙恩", "工人", "social realism"],
  updated: "2026-11"
},
{
  id: "pointillism",
  name: { zh: "点彩派", en: "Pointillism", aliases: ["新印象派", "分色主义"] },
  category: "modern",
  period: { start: 1886, end: 1905, label: "1886—1900 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting"],
  themes: ["landscape", "genre", "city"],
  summary: "把纯色点并置，让眼睛在观看距离上自行混色。",
  description: "修拉与西涅克依据色彩理论，把未调和的纯色点规律地铺满画面，主张颜色应在视网膜上混合而非在调色板上。画面因此有均匀的颗粒感与克制的亮度，边缘清晰、氛围安静。它把印象派的瞬时笔触变成可计算的方法，也预示了后来的欧普艺术与像素图像。",
  traits: ["未调和的纯色点", "光学混色", "均匀的颗粒表面", "清晰的轮廓与静谧气氛", "依据色彩理论配色"],
  palette: ["#2e4a62", "#c9a227", "#c8392b", "#3f6b5a", "#e8ddc8"],
  artists: ["乔治·修拉", "保罗·西涅克", "亨利-埃德蒙·克罗斯"],
  works: [
    { title: "《大碗岛的星期天下午》", year: "1884–86" },
    { title: "《阿涅尔的浴场》", year: "1884" },
    { title: "《松树，圣特罗佩》", year: "1900s" }
  ],
  relations: [
    { target: "impressionism", type: "origin" },
    { target: "post-impressionism", type: "parallel" },
    { target: "fauvism", type: "influence" },
    { target: "op-art", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/pointillism.jpg", alt: "点彩派的色点绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Pointillism", url: "https://www.tate.org.uk/art/art-terms/p/pointillism" },
    { label: "Britannica · Pointillism", url: "https://www.britannica.com/art/pointillism" }
  ],
  keywords: ["点彩", "新印象派", "修拉", "光学混合", "pointillism"],
  updated: "2026-11"
},
{
  id: "rayonism",
  name: { zh: "辐射主义", en: "Rayonism", aliases: ["光线主义"] },
  category: "modern",
  period: { start: 1911, end: 1917, label: "1911—1917", precision: "year" },
  regions: ["europe"],
  origin: "俄罗斯 · 莫斯科",
  media: ["painting"],
  themes: ["abstraction", "light", "technology"],
  summary: "用交叉的斜线光束切碎物体，画出视觉的动力学。",
  description: "拉里奥诺夫与冈察洛娃提出辐射主义：物体反射的光线互相交叉，形成有颜色的“射线束”，画面应直接呈现这些光束而非物体本身。作品以密集的斜线、强烈的对比色与锋利的边缘构成，是俄罗斯最早的抽象倾向之一，直接通向至上主义与构成主义。",
  traits: ["密集的交叉斜线", "光束代替形体", "强烈的对比色", "锋利的边缘", "动力与速度感"],
  palette: ["#c8392b", "#2e4a62", "#c9a227", "#1b1b1b", "#e8ddc8"],
  artists: ["米哈伊尔·拉里奥诺夫", "娜塔莉亚·冈察洛娃"],
  works: [
    { title: "《玻璃》", year: "1912" },
    { title: "《辐射主义构成》", year: "1913" },
    { title: "《雄鸡与射线》", year: "1912" }
  ],
  relations: [
    { target: "cubism", type: "origin" },
    { target: "futurism", type: "parallel" },
    { target: "suprematism", type: "influence" },
    { target: "constructivism", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "construct", seed: 1913, caption: "程序生成样张 · 示意交叉光束的构成方式" },
  sources: [
    { label: "Tate · Rayonism", url: "https://www.tate.org.uk/art/art-terms/r/rayonism" },
    { label: "Britannica · Rayonism", url: "https://www.britannica.com/art/Rayonism" }
  ],
  keywords: ["辐射主义", "拉里奥诺夫", "射线", "俄罗斯先锋", "rayonism"],
  updated: "2026-11"
},
{
  id: "magic-realism",
  name: { zh: "魔幻现实主义", en: "Magic Realism", aliases: ["魔幻写实"] },
  category: "modern",
  period: { start: 1925, end: 1955, label: "1925—1950 年代", precision: "decade" },
  regions: ["europe", "latin-america"],
  origin: "德国 · 魏玛共和国；后扩散至美洲",
  media: ["painting", "text"],
  themes: ["genre", "myth", "identity"],
  summary: "用毫不动声色的精确写实，画出日常里不合常理的一瞬。",
  description: "魔幻现实主义最早由德国评论家用来描述新客观主义中的一支：画面技术完全写实，光影清晰、细节准确，但场景的逻辑被悄悄扭了一下——比例、时间或因果出现裂缝，而人物毫不惊讶。它与超现实主义的梦境不同，坚持“看起来像真的”，因此在拉丁美洲文学与绘画中被广泛借用。",
  traits: ["精确的写实技法", "日常场景中的逻辑裂缝", "平静无惊讶的人物", "清晰而略冷的光线", "地方志式的细节"],
  palette: ["#5c554a", "#2e4a62", "#8a6a45", "#c9a227", "#e8ddc8"],
  artists: ["安东尼奥·东希", "费利切·卡索拉蒂", "安德鲁·怀斯"],
  works: [
    { title: "《克里斯蒂娜的世界》", year: "1948" },
    { title: "《午间》", year: "1923" },
    { title: "《算命者》", year: "1920s" }
  ],
  relations: [
    { target: "new-objectivity", type: "origin" },
    { target: "surrealism", type: "parallel" },
    { target: "photorealism", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1948, caption: "程序生成样张 · 作品多在版权期内，此处示意的冷静写实氛围" },
  sources: [
    { label: "Tate · Magic realism", url: "https://www.tate.org.uk/art/art-terms/m/magic-realism" },
    { label: "Britannica · Magic realism", url: "https://www.britannica.com/art/magic-realism" }
  ],
  keywords: ["魔幻现实主义", "写实", "新客观主义", "magic realism"],
  updated: "2026-11"
}
);
