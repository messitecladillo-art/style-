window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "early-netherlandish",
  name: { zh: "早期尼德兰绘画", en: "Early Netherlandish Painting", aliases: ["佛兰德斯原始派"] },
  category: "painting",
  period: { start: 1420, end: 1550, label: "15—16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "尼德兰 · 布鲁日、根特",
  media: ["painting", "manuscript"],
  themes: ["religion", "portrait", "still-life"],
  summary: "以油彩的透明罩染与镜子般的细节，把日常物与神圣叙事放进同一空间。",
  description: "早期尼德兰画家把油彩的慢干特性变成精密控制：多层透明罩染让织物、金属与皮肤呈现出可触摸的质感，室内空间以斜角透视组织，日常器物承载隐藏的宗教象征。它不追求意大利式的理想比例，而追求“每一寸都看得清”的密度。",
  traits: ["油彩多层透明罩染", "极致细节与材质质感", "日常物承载宗教象征", "斜角室内透视", "镜面与窗的反射"],
  palette: ["#7d1f2a", "#1f3a5f", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["扬·凡·艾克", "罗伯特·康平", "汉斯·梅姆林"],
  works: [
    { title: "根特祭坛画", year: "1432" },
    { title: "阿尔诺菲尼夫妇像", year: "1434" },
    { title: "最后审判", year: "约1445" }
  ],
  relations: [
    { target: "gothic", type: "origin" },
    { target: "italian-renaissance", type: "parallel" },
    { target: "northern-renaissance", type: "influence" },
    { target: "flemish-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/early-netherlandish.jpg", alt: "凡·艾克《阿尔诺菲尼夫妇像》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Arnolfini_Portrait" },
  sources: [
    { label: "The Met · Early Netherlandish", url: "https://www.metmuseum.org/toah/hd/enet/hd_enet.htm" },
    { label: "Britannica · Early Netherlandish art", url: "https://www.britannica.com/art/Early-Netherlandish-art" }
  ],
  keywords: ["尼德兰", "凡·艾克", "油彩", "细节", "netherlandish"],
  updated: "2026-11"
},
{
  id: "italian-renaissance",
  name: { zh: "意大利文艺复兴", en: "Italian Renaissance", aliases: ["文艺复兴", "盛期文艺复兴"] },
  category: "painting",
  period: { start: 1400, end: 1600, label: "15–16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 佛罗伦萨、罗马、威尼斯",
  media: ["painting", "sculpture", "architecture", "drawing"],
  themes: ["religion", "portrait", "myth", "landscape"],
  summary: "以线性透视、人体比例与古典母题重建可见世界，把艺术家从工匠推向创作者。",
  description: "文艺复兴并非突然“复活”古代，而是在城市赞助、印刷与观察实践中重建图像的可信度。单点透视把空间交给观者的眼睛，解剖与比例研究让人体成为可计算的秩序，古典柱式与神话母题则提供文化合法性。威尼斯画派以色彩与油彩层次另辟一路。",
  traits: ["单点透视与统一光源", "解剖、比例与姿势研究", "金字塔式稳定构图", "湿壁画与油彩罩染并用", "古典建筑、神话与肖像母题"],
  palette: ["#8a5a3b", "#2e4a62", "#c9a227", "#efe6d4", "#3a2b25"],
  artists: ["列奥纳多·达·芬奇", "拉斐尔", "米开朗基罗"],
  works: [
    { title: "蒙娜丽莎", year: "约1503–19" },
    { title: "雅典学院", year: "1509–11" },
    { title: "大卫像", year: "1501–04" }
  ],
  relations: [
    { target: "roman", type: "origin" },
    { target: "northern-renaissance", type: "parallel" },
    { target: "mannerism", type: "influence" },
    { target: "greek-classical", type: "origin" },
    { target: "early-netherlandish", type: "parallel" },
    { target: "florentine-school", type: "origin" },
    { target: "school-of-fontainebleau", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/italian-renaissance.jpg", alt: "达·芬奇《蒙娜丽莎》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Mona_Lisa" },
  sources: [
    { label: "The Met · Italian Renaissance", url: "https://www.metmuseum.org/toah/hd/itas/hd_itas.htm" },
    { label: "Britannica · Renaissance art", url: "https://www.britannica.com/art/Renaissance-art" }
  ],
  keywords: ["文艺复兴", "透视", "达芬奇", "拉斐尔", "米开朗基罗", "renaissance"],
  updated: "2026-11"
},
{
  id: "northern-renaissance",
  name: { zh: "北方文艺复兴", en: "Northern Renaissance", aliases: ["德国文艺复兴"] },
  category: "painting",
  period: { start: 1450, end: 1600, label: "15—16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "德国、尼德兰、英国",
  media: ["painting", "print", "drawing"],
  themes: ["religion", "portrait", "genre", "nature"],
  summary: "以版画传播、精细写实与宗教改革的紧张，形成阿尔卑斯以北的文艺复兴。",
  description: "北方文艺复兴把意大利的透视与人体研究接进本地传统：丢勒把版画变成可传播的知识媒介，勃鲁盖尔以农民题材和全景风景记录社会，荷尔拜因则以冷静的肖像服务宫廷。宗教改革的图像争论让北方艺术在写实与象征之间保持张力。",
  traits: ["版画与书籍插图", "精细线条与质感", "宗教改革图像", "全景风景", "讽刺与农民题材"],
  palette: ["#3f6b5a", "#7d1f2a", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["阿尔布雷希特·丢勒", "老彼得·勃鲁盖尔", "小汉斯·荷尔拜因"],
  works: [
    { title: "《忧郁 I》", year: "1514" },
    { title: "《农民婚礼》", year: "1567" },
    { title: "《大使们》", year: "1533" }
  ],
  relations: [
    { target: "early-netherlandish", type: "origin" },
    { target: "italian-renaissance", type: "parallel" },
    { target: "mannerism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/northern-renaissance.jpg", alt: "勃鲁盖尔《农民婚礼》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bruegel_Peasant_Wedding" },
  sources: [
    { label: "The Met · Northern Renaissance", url: "https://www.metmuseum.org/toah/hd/nren/hd_nren.htm" },
    { label: "Britannica · Northern Renaissance", url: "https://www.britannica.com/event/Northern-Renaissance" }
  ],
  keywords: ["北方文艺复兴", "丢勒", "勃鲁盖尔", "版画", "northern renaissance"],
  updated: "2026-11"
},
{
  id: "mannerism",
  name: { zh: "样式主义", en: "Mannerism", aliases: ["风格主义", "矫饰主义"] },
  category: "painting",
  period: { start: 1520, end: 1600, label: "16 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 佛罗伦萨、罗马、帕尔马",
  media: ["painting", "sculpture", "architecture"],
  themes: ["religion", "myth", "portrait", "body"],
  summary: "以拉长的人体、扭动的姿态与不稳定的色彩，刻意打破文艺复兴的平衡。",
  description: "样式主义不是“画坏了”，而是把文艺复兴的规则推到极端再故意偏离：人体被拉长，姿态呈蛇形扭转，空间压缩或错位，色彩转向不自然的酸绿、粉紫与冷蓝。它反映宗教危机与宫廷趣味，也为巴洛克的戏剧性准备了语言。",
  traits: ["拉长比例与蛇形姿态", "不自然的高饱和色", "空间压缩与错位", "精致而焦虑的表面", "寓意与隐晦的叙事"],
  palette: ["#7d1f2a", "#3f6b5a", "#c9a227", "#e8ddc8", "#1f3a5f"],
  artists: ["蓬托尔莫", "帕米贾尼诺", "埃尔·格列柯"],
  works: [
    { title: "《长颈圣母》", year: "1534–40" },
    { title: "《卸下圣体》", year: "1525–28" },
    { title: "《奥尔加斯伯爵的葬礼》", year: "1586" }
  ],
  relations: [
    { target: "italian-renaissance", type: "reaction" },
    { target: "baroque", type: "influence" },
    { target: "surrealism", type: "influence" },
    { target: "northern-renaissance", type: "origin" },
    { target: "school-of-fontainebleau", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/mannerism.jpg", alt: "帕米贾尼诺《长颈圣母》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Madonna_with_the_Long_Neck" },
  sources: [
    { label: "The Met · Mannerism", url: "https://www.metmuseum.org/toah/hd/mann/hd_mann.htm" },
    { label: "Britannica · Mannerism", url: "https://www.britannica.com/art/Mannerism" }
  ],
  keywords: ["样式主义", "矫饰", "拉长", "格列柯", "mannerism"],
  updated: "2026-11"
},
{
  id: "baroque",
  name: { zh: "巴洛克", en: "Baroque", aliases: ["巴洛克艺术"] },
  category: "painting",
  period: { start: 1600, end: 1750, label: "17—18 世纪", precision: "century" },
  regions: ["europe", "latin-america"],
  origin: "意大利 · 罗马，扩散至欧洲与拉美",
  media: ["painting", "sculpture", "architecture"],
  themes: ["religion", "myth", "portrait", "politics"],
  summary: "以强烈明暗、对角线运动与戏剧性光线，把图像变成舞台。",
  description: "巴洛克把文艺复兴的稳定构图换成运动：对角线、漩涡与突然的光束把人物推向观者，明暗对照制造道德与心理的张力。它既服务反宗教改革的教堂，也服务绝对君主的宫廷；佛兰德斯、荷兰与西班牙各自发展出不同的强度与题材。",
  traits: ["明暗对照与戏剧光束", "对角线/漩涡构图", "丰富材质与金饰", "宗教与宫廷的公开表演", "拉美巴洛克的本地化"],
  palette: ["#7d1f2a", "#c9a227", "#1f3a5f", "#e8ddc8", "#1b1b1b"],
  artists: ["卡拉瓦乔", "彼得·保罗·鲁本斯", "伦勃朗", "贝尼尼"],
  works: [
    { title: "《圣马太蒙召》", year: "1599–1600" },
    { title: "《劫夺吕西普的女儿》", year: "1618" },
    { title: "《夜巡》", year: "1642" }
  ],
  relations: [
    { target: "mannerism", type: "origin" },
    { target: "dutch-golden-age", type: "parallel" },
    { target: "rococo", type: "influence" },
    { target: "neoclassicism", type: "reaction" },
    { target: "trompe-loeil", type: "influence" },
    { target: "veduta", type: "influence" },
    { target: "venetian-school", type: "origin" },
    { target: "flemish-school", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/baroque.jpg", alt: "鲁本斯《劫夺吕西普的女儿》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rubens_Rape_of_the_Daughters_of_Leucippus" },
  sources: [
    { label: "The Met · Baroque", url: "https://www.metmuseum.org/toah/hd/baro/hd_baro.htm" },
    { label: "Britannica · Baroque art", url: "https://www.britannica.com/art/Baroque-art" }
  ],
  keywords: ["巴洛克", "明暗", "鲁本斯", "贝尼尼", "baroque"],
  updated: "2026-11"
},
{
  id: "dutch-golden-age",
  name: { zh: "荷兰黄金时代", en: "Dutch Golden Age", aliases: ["荷兰画派"] },
  category: "painting",
  period: { start: 1600, end: 1700, label: "17 世纪", precision: "century" },
  regions: ["europe"],
  origin: "荷兰 · 阿姆斯特丹、代尔夫特",
  media: ["painting", "print"],
  themes: ["portrait", "genre", "still-life", "landscape"],
  summary: "以市民肖像、室内风俗与静物，把日常物变成道德与身份的镜子。",
  description: "荷兰黄金时代的艺术市场由市民而非教会主导，因此肖像、风俗、静物与风景成为主流。画面以柔和的窗光组织室内空间，物体被细致描绘，却常带道德暗示：剥开的柠檬、停止的怀表、倾斜的天平。它把“日常”提升为可收藏的图像。",
  traits: ["柔和窗光与室内纵深", "材质质感的极致描绘", "象征性物件", "市民题材与群像", "小画幅与市场导向"],
  palette: ["#8a6a45", "#1f3a5f", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["约翰内斯·维米尔", "伦勃朗", "弗兰斯·哈尔斯"],
  works: [
    { title: "《戴珍珠耳环的少女》", year: "约1665" },
    { title: "《倒牛奶的女仆》", year: "约1658" },
    { title: "《夜巡》", year: "1642" }
  ],
  relations: [
    { target: "baroque", type: "parallel" },
    { target: "realism", type: "influence" },
    { target: "impressionism", type: "influence" },
    { target: "trompe-loeil", type: "parallel" },
    { target: "flemish-school", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/dutch-golden-age.jpg", alt: "维米尔《戴珍珠耳环的少女》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring" },
  sources: [
    { label: "The Met · Dutch Golden Age", url: "https://www.metmuseum.org/toah/hd/dutc/hd_dutc.htm" },
    { label: "Britannica · Dutch art", url: "https://www.britannica.com/art/Dutch-art" }
  ],
  keywords: ["荷兰", "维米尔", "伦勃朗", "静物", "dutch golden age"],
  updated: "2026-11"
},
{
  id: "rococo",
  name: { zh: "洛可可", en: "Rococo", aliases: ["洛可可风格"] },
  category: "painting",
  period: { start: 1730, end: 1780, label: "18 世纪", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "architecture", "furniture", "ceramics"],
  themes: ["genre", "myth", "portrait", "ornament"],
  summary: "以粉彩、曲线与轻佻的享乐场景，把宫廷趣味推向私密与装饰。",
  description: "洛可可把巴洛克的宏大转为私密：粉彩、浅金、贝壳与植物曲线填满室内，画面多描绘调情、游戏、田园与神话的轻松片段。它不追求道德重量，而追求愉悦、机敏与感官的轻盈；也因此成为新古典主义道德反击的主要靶子。",
  traits: ["粉彩与浅金", "C 形/S 形曲线", "不对称装饰", "享乐与田园题材", "轻薄笔触与柔光"],
  palette: ["#e8b4c8", "#c9a227", "#8fbf9f", "#efe0b8", "#7d1f2a"],
  artists: ["弗朗索瓦·布歇", "让-奥诺雷·弗拉戈纳尔", "让-安托万·华托"],
  works: [
    { title: "《秋千》", year: "1767" },
    { title: "《篷巴杜夫人》", year: "1756" },
    { title: "《舟发西苔岛》", year: "1717" }
  ],
  relations: [
    { target: "baroque", type: "origin" },
    { target: "neoclassicism", type: "reaction" },
    { target: "chinoiserie", type: "parallel" },
    { target: "school-of-fontainebleau", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/rococo.jpg", alt: "弗拉戈纳尔《秋千》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Fragonard_The_Swing" },
  sources: [
    { label: "The Met · Rococo", url: "https://www.metmuseum.org/toah/hd/roco/hd_roco.htm" },
    { label: "Britannica · Rococo", url: "https://www.britannica.com/art/Rococo" }
  ],
  keywords: ["洛可可", "布歇", "弗拉戈纳尔", "粉彩", "rococo"],
  updated: "2026-11"
},
{
  id: "neoclassicism",
  name: { zh: "新古典主义", en: "Neoclassicism", aliases: ["新古典"] },
  category: "painting",
  period: { start: 1750, end: 1850, label: "18—19 世纪", precision: "century" },
  regions: ["europe", "north-america"],
  origin: "法国、英国、意大利",
  media: ["painting", "sculpture", "architecture"],
  themes: ["politics", "myth", "portrait", "history"],
  summary: "以考古式准确、理性构图与公民德性，回应洛可可的轻浮。",
  description: "新古典主义借庞贝与赫库兰尼姆的考古发现重建“正确”的古代：对称、稳定、清晰的轮廓，人物像浮雕一样排列，题材转向共和德性、牺牲与历史。它既是革命者的视觉语言，也被帝国用来塑造权威；学院体系把这种规范传播到整个欧洲。",
  traits: ["对称与稳定构图", "考古式服饰与建筑", "冷静克制的色彩", "公民/历史题材", "线条优先于笔触"],
  palette: ["#e8ddc8", "#1f3a5f", "#7d1f2a", "#c9a227", "#3a2b25"],
  artists: ["雅克-路易·大卫", "让-奥古斯特-多米尼克·安格尔", "安东尼奥·卡诺瓦"],
  works: [
    { title: "《荷拉斯兄弟之誓》", year: "1784" },
    { title: "《大宫女》", year: "1814" },
    { title: "《丘比特与普赛克》", year: "1787–93" }
  ],
  relations: [
    { target: "rococo", type: "reaction" },
    { target: "baroque", type: "reaction" },
    { target: "romanticism", type: "parallel" },
    { target: "beaux-arts", type: "influence" },
    { target: "nazarene", type: "influence" },
    { target: "academism", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/neoclassicism.jpg", alt: "大卫《荷拉斯兄弟之誓》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:David_Oath_of_the_Horatii" },
  sources: [
    { label: "The Met · Neoclassicism", url: "https://www.metmuseum.org/toah/hd/neoc/hd_neoc.htm" },
    { label: "Britannica · Neoclassicism", url: "https://www.britannica.com/art/Neoclassicism" }
  ],
  keywords: ["新古典", "大卫", "安格尔", "革命", "neoclassicism"],
  updated: "2026-11"
},
{
  id: "blue-green-landscape",
  name: { zh: "青绿山水", en: "Blue-and-Green Landscape", aliases: ["大青绿", "金碧山水"] },
  category: "painting",
  period: { start: 600, end: null, label: "唐—今", precision: "century" },
  regions: ["east-asia"],
  origin: "中国",
  media: ["painting"],
  themes: ["landscape", "myth", "nature", "ornament"],
  summary: "以石青石绿层层积染，把山川组织成可游可居的理想秩序。",
  description: "青绿山水用矿物颜料石青、石绿覆盖山体，先以墨线勾出结构，再层层积染，必要时以金线提亮轮廓，形成“金碧”效果。它不追求水墨的偶然，而追求可布置、可游览的理想山川；从唐代二李到北宋王希孟，再到明代仇英，色彩与结构的比例不断变化。",
  traits: ["石青石绿层层积染", "墨线定形，色不碍线", "高远、深远、平远", "金碧勾金", "理想化的山川秩序"],
  palette: ["#1f6f5c", "#1f4f8b", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["展子虔", "李思训", "王希孟", "仇英"],
  works: [
    { title: "《千里江山图》", year: "1113" },
    { title: "《江帆楼阁图》", year: "唐" },
    { title: "《桃源仙境图》", year: "明" }
  ],
  relations: [
    { target: "ink-wash", type: "parallel" },
    { target: "gongbi", type: "parallel" },
    { target: "nihonga", type: "influence" },
    { target: "dunhuang", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/blue-green-landscape.jpg", alt: "王希孟《千里江山图》局部", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wang_Ximeng_A_Thousand_Li_of_Rivers_and_Mountains" },
  sources: [
    { label: "The Met · Chinese Landscape Painting", url: "https://www.metmuseum.org/toah/hd/clnd/hd_clnd.htm" },
    { label: "Britannica · Chinese painting", url: "https://www.britannica.com/art/Chinese-painting" }
  ],
  keywords: ["青绿山水", "千里江山图", "矿物色", "山水", "blue green landscape"],
  updated: "2026-11"
},
{
  id: "ink-wash",
  name: { zh: "水墨写意", en: "Ink Wash Painting", aliases: ["写意", "水墨画"] },
  category: "painting",
  period: { start: 900, end: null, label: "五代—今", precision: "century" },
  regions: ["east-asia"],
  origin: "中国",
  media: ["painting", "drawing"],
  themes: ["landscape", "nature", "text", "religion"],
  summary: "以墨的浓淡干湿代替色彩，把山水、花鸟与人格写进一笔。",
  description: "水墨写意把书法用笔带进绘画：中锋、侧锋、干笔、湿笔与泼墨共同构成山石、树皮与花瓣的质感，留白承担云雾、水面与空气。它不追求对象的完整再现，而追求笔势、气韵与作者性情；从董源、倪瓒到徐渭、八大山人，控制与放纵的比例不断变化。",
  traits: ["墨分五色", "书法用笔入画", "留白即空间", "皴法表现地质", "诗书画印一体"],
  palette: ["#1b1b1b", "#5c554a", "#8a8174", "#e8ddc8", "#3f6b5a"],
  artists: ["董源", "倪瓒", "徐渭", "八大山人"],
  works: [
    { title: "《潇湘图》", year: "五代" },
    { title: "《六君子图》", year: "1345" },
    { title: "《墨葡萄图》", year: "明" }
  ],
  relations: [
    { target: "literati-painting", type: "influence" },
    { target: "blue-green-landscape", type: "parallel" },
    { target: "nanga", type: "influence" },
    { target: "experimental-ink", type: "influence" },
    { target: "jiangnan-garden", type: "influence" },
    { target: "zen-garden", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/ink-wash.jpg", alt: "倪瓒《六君子图》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ni_Zan_Six_Gentlemen" },
  sources: [
    { label: "The Met · Chinese Ink Painting", url: "https://www.metmuseum.org/toah/hd/inkp/hd_inkp.htm" },
    { label: "Britannica · Ink painting", url: "https://www.britannica.com/art/ink-painting" }
  ],
  keywords: ["水墨", "写意", "文人", "倪瓒", "ink wash"],
  updated: "2026-11"
},
{
  id: "gongbi",
  name: { zh: "工笔重彩", en: "Gongbi", aliases: ["工笔", "重彩"] },
  category: "painting",
  period: { start: 600, end: null, label: "唐—今", precision: "century" },
  regions: ["east-asia"],
  origin: "中国",
  media: ["painting"],
  themes: ["portrait", "nature", "religion", "ornament"],
  summary: "以细线勾勒、层层渲染与矿物色，把对象刻画到毫发毕现。",
  description: "工笔以极细的线条先定轮廓，再以淡墨与矿物色层层渲染，必要时背面衬色，使表面平整而富丽。它服务宫廷、宗教与贵族生活，题材从仕女、花鸟到故事场景；与写意相比，它把控制力放在“慢”和“准”上，而不是笔势的偶然。",
  traits: ["细线勾勒轮廓", "层层罩染与背衬", "石青石绿与朱砂", "装饰性构图", "精确写实"],
  palette: ["#a33b2a", "#1f6f5c", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["周昉", "黄筌", "仇英"],
  works: [
    { title: "《簪花仕女图》", year: "唐" },
    { title: "《写生珍禽图》", year: "五代" },
    { title: "《汉宫春晓图》", year: "明" }
  ],
  relations: [
    { target: "court-painting", type: "influence" },
    { target: "blue-green-landscape", type: "parallel" },
    { target: "ukiyo-e", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/gongbi.jpg", alt: "周昉《簪花仕女图》局部", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Zhou_Fang_Ladies_with_Flowered_Headdresses" },
  sources: [
    { label: "The Met · Chinese Court Painting", url: "https://www.metmuseum.org/toah/hd/ccrt/hd_ccrt.htm" },
    { label: "Britannica · Gongbi", url: "https://www.britannica.com/art/gongbi" }
  ],
  keywords: ["工笔", "重彩", "仕女", "花鸟", "gongbi"],
  updated: "2026-11"
},
{
  id: "literati-painting",
  name: { zh: "文人画", en: "Literati Painting", aliases: ["士夫画", "南宗"] },
  category: "painting",
  period: { start: 1000, end: 1900, label: "北宋—清", precision: "century" },
  regions: ["east-asia"],
  origin: "中国",
  media: ["painting", "drawing"],
  themes: ["landscape", "nature", "text", "identity"],
  summary: "以笔墨、诗文与人格修养为重，把绘画变成士人的自我表达。",
  description: "文人画把绘画从“再现”转向“修养”：作者多为士大夫，强调诗、书、画、印一体，题材集中在山水、梅兰竹菊与枯木怪石，笔触与题跋共同传达性情。它不排斥技巧，但反对职业画师的炫技；董其昌的“南北宗”论进一步把它确立为正统。",
  traits: ["诗书画印一体", "水墨写意为主", "不求形似，重气韵", "梅兰竹菊题材", "题跋与印章进入构图"],
  palette: ["#1b1b1b", "#5c554a", "#8a8174", "#e8ddc8", "#7d1f2a"],
  artists: ["苏轼", "赵孟頫", "董其昌", "八大山人"],
  works: [
    { title: "《枯木怪石图》", year: "北宋" },
    { title: "《鹊华秋色图》", year: "1295" },
    { title: "《河上花图》", year: "清" }
  ],
  relations: [
    { target: "ink-wash", type: "origin" },
    { target: "court-painting", type: "reaction" },
    { target: "nanga", type: "influence" },
    { target: "chaekgeori", type: "parallel" },
    { target: "wumen-school", type: "influence" },
    { target: "zhepai", type: "parallel" },
    { target: "yangzhou-eight", type: "influence" },
    { target: "haipai", type: "influence" },
    { target: "xinjinling-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/literati-painting.jpg", alt: "苏轼《枯木怪石图》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Su_Shi_Old_Tree_and_Rock" },
  sources: [
    { label: "The Met · Literati Painting", url: "https://www.metmuseum.org/toah/hd/lite/hd_lite.htm" },
    { label: "Britannica · Literati painting", url: "https://www.britannica.com/art/literati-painting" }
  ],
  keywords: ["文人画", "士夫", "南宗", "董其昌", "literati"],
  updated: "2026-11"
},
{
  id: "court-painting",
  name: { zh: "院体画", en: "Court Painting", aliases: ["院画", "两宋院体"] },
  category: "painting",
  period: { start: 960, end: 1279, label: "两宋", precision: "century" },
  regions: ["east-asia"],
  origin: "中国 · 开封、临安",
  media: ["painting"],
  themes: ["nature", "religion", "genre", "myth"],
  summary: "以院体工细、写实与诗意，服务宫廷审美与政治合法性。",
  description: "宋代画院把绘画纳入官僚体系：画家经考试入宫，题材、尺寸与趣味受皇室影响。院体花鸟追求物理与诗意的平衡，山水从全景转向边角，马远、夏圭以“马一角、夏半边”留下大量空白。它既是精湛技艺，也是皇权的文化展示。",
  traits: ["工细写实与诗意", "院体花鸟的物理准确", "边角构图与大面积留白", "皇家趣味与政治寓意", "诗画结合的题签"],
  palette: ["#8a6a45", "#1f6f5c", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["赵佶", "李唐", "马远", "夏圭"],
  works: [
    { title: "《芙蓉锦鸡图》", year: "北宋" },
    { title: "《万壑松风图》", year: "1124" },
    { title: "《寒江独钓图》", year: "南宋" }
  ],
  relations: [
    { target: "gongbi", type: "origin" },
    { target: "literati-painting", type: "parallel" },
    { target: "kano-school", type: "influence" },
    { target: "minhwa", type: "parallel" },
    { target: "wumen-school", type: "parallel" },
    { target: "zhepai", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/court-painting.jpg", alt: "赵佶《芙蓉锦鸡图》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Emperor_Huizong_Hibiscus_and_Golden_Pheasant" },
  sources: [
    { label: "The Met · Song Court Painting", url: "https://www.metmuseum.org/toah/hd/song/hd_song.htm" },
    { label: "Britannica · Chinese court painting", url: "https://www.britannica.com/art/Chinese-painting" }
  ],
  keywords: ["院体", "宋代", "画院", "马远", "court painting"],
  updated: "2026-11"
},
{
  id: "ukiyo-e",
  name: { zh: "浮世绘", en: "Ukiyo-e", aliases: ["江户版画", "锦绘"] },
  category: "painting",
  period: { start: 1603, end: 1868, label: "江户时代", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 江户",
  media: ["print", "painting"],
  themes: ["genre", "portrait", "landscape", "ornament"],
  summary: "多色木版套印描绘市井、美人、役者与名所，平涂色块、清晰墨线、裁切式构图。",
  description: "江户町人文化催生的商业出版体系，由画师、雕版师、摺师分工完成。它放弃文人画的笔情墨趣，转向可复制的鲜明图形：墨线定形、区域平涂、以晕染与云母制造层次，并用大胆裁切把前景压向观者。",
  traits: ["墨线定形，色块平涂", "前景大胆裁切，制造画外空间", "低地平线与装饰性云带", "题签、落款与印章进入画面", "以晕染表现天空与水面"],
  palette: ["#1f3a5f", "#c8452d", "#d9a441", "#e8ddc8", "#2b2b2b"],
  artists: ["葛饰北斋", "歌川广重", "喜多川歌麿"],
  works: [
    { title: "神奈川冲浪里", year: "1831" },
    { title: "东海道五十三次", year: "1833–34" },
    { title: "江户百景", year: "1856–58" }
  ],
  relations: [
    { target: "rinpa", type: "parallel" },
    { target: "impressionism", type: "influence" },
    { target: "nihonga", type: "influence" },
    { target: "gongbi", type: "parallel" },
    { target: "minhwa", type: "parallel" },
    { target: "superflat", type: "influence" },
    { target: "japanese-postwar-graphic", type: "influence" },
    { target: "anime", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/ukiyo-e.jpg", alt: "葛饰北斋《神奈川冲浪里》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg" },
  sources: [
    { label: "The Met · Ukiyo-e", url: "https://www.metmuseum.org/toah/hd/ukiy/hd_ukiy.htm" },
    { label: "Britannica · Ukiyo-e", url: "https://www.britannica.com/art/ukiyo-e" }
  ],
  keywords: ["浮世绘", "木版画", "江户", "北斋", "广重", "ukiyo-e", "woodblock"],
  updated: "2026-11"
},
{
  id: "nihonga",
  name: { zh: "日本画", en: "Nihonga", aliases: ["新日本画"] },
  category: "painting",
  period: { start: 1880, end: null, label: "明治—今", precision: "decade" },
  regions: ["east-asia"],
  origin: "日本 · 东京、京都",
  media: ["painting"],
  themes: ["nature", "myth", "portrait", "landscape"],
  summary: "以岩彩、胶与和纸重新定义“日本画”，在西方冲击下守住材料与技法。",
  description: "日本画是明治时期为对抗洋画而构造的类别：画家以岩彩、胶、和纸与绢为材料，重新调用琳派、狩野派与大和绘的技法，同时吸收西方写实与构图。它不是简单的复古，而是在“传统材料”与“现代题材”之间持续谈判。",
  traits: ["岩彩与胶", "和纸/绢的基底", "传统题材的现代化", "装饰性与留白", "线条与色彩并重"],
  palette: ["#c9a227", "#1f6f5c", "#7d1f2a", "#e8ddc8", "#1b1b1b"],
  artists: ["横山大观", "菱田春草", "上村松园"],
  works: [
    { title: "《潇湘八景》", year: "1912" },
    { title: "《落叶》", year: "1909" },
    { title: "《序之舞》", year: "1936" }
  ],
  relations: [
    { target: "rinpa", type: "origin" },
    { target: "nanga", type: "parallel" },
    { target: "ukiyo-e", type: "origin" },
    { target: "blue-green-landscape", type: "origin" },
    { target: "bengal-school", type: "parallel" },
    { target: "tosa-school", type: "origin" },
    { target: "maruyama-shijo", type: "origin" },
    { target: "lingnan-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/nihonga.jpg", alt: "横山大观《潇湘八景》局部", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nihonga_painting" },
  sources: [
    { label: "The Met · Nihonga", url: "https://www.metmuseum.org/toah/hd/nihg/hd_nihg.htm" },
    { label: "Britannica · Nihonga", url: "https://www.britannica.com/art/Nihonga" }
  ],
  keywords: ["日本画", "岩彩", "横山大观", "明治", "nihonga"],
  updated: "2026-11"
},
{
  id: "minhwa",
  name: { zh: "朝鲜民画", en: "Minhwa", aliases: ["韩国民画"] },
  category: "painting",
  period: { start: 1700, end: 1900, label: "朝鲜后期", precision: "century" },
  regions: ["east-asia"],
  origin: "朝鲜 · 汉城与地方",
  media: ["painting"],
  themes: ["nature", "myth", "genre", "ornament"],
  summary: "以民间画工的吉祥题材、鲜艳色彩与自由构图，表达普通人的愿望。",
  description: "民画由无名或半职业画工为普通人绘制，题材多为十长生、虎鹊、花鸟、册架与文字图，色彩鲜艳、构图自由，常带幽默与夸张。它不遵守宫廷画的法度，却把吉祥符号、民间信仰与日常愿望直接放进画面。",
  traits: ["吉祥符号与十长生", "鲜艳矿物色", "自由透视与夸张", "幽默的动物表情", "屏风与壁饰"],
  palette: ["#c8392b", "#1f4f8b", "#3f6b5a", "#e8ddc8", "#c9a227"],
  artists: ["无名画工", "申师任堂"],
  works: [
    { title: "《十长生图》", year: "19 世纪" },
    { title: "《虎鹊图》", year: "19 世纪" },
    { title: "《册架图》", year: "19 世纪" }
  ],
  relations: [
    { target: "court-painting", type: "parallel" },
    { target: "chaekgeori", type: "parallel" },
    { target: "ukiyo-e", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/minhwa.jpg", alt: "朝鲜民画《虎鹊图》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Minhwa_tiger" },
  sources: [
    { label: "The Met · Korean Art", url: "https://www.metmuseum.org/toah/hd/kore/hd_kore.htm" },
    { label: "Britannica · Korean art", url: "https://www.britannica.com/art/Korean-art" }
  ],
  keywords: ["民画", "朝鲜", "虎鹊", "十长生", "minhwa"],
  updated: "2026-11"
},
{
  id: "chaekgeori",
  name: { zh: "朝鲜册架图", en: "Chaekgeori", aliases: ["册架图", "书册图"] },
  category: "painting",
  period: { start: 1750, end: 1900, label: "朝鲜后期", precision: "century" },
  regions: ["east-asia"],
  origin: "朝鲜 · 汉城",
  media: ["painting"],
  themes: ["still-life", "text", "identity", "ornament"],
  summary: "以书册、文房与器物堆叠成屏风，展示士大夫的学识与品味。",
  description: "册架图在朝鲜后期流行于宫廷与士大夫阶层，把书架、书册、笔砚、花瓶与异国器物以略施透视的方式堆满屏风。它既是室内装饰，也是身份宣言：拥有什么书、什么器物，等于展示学识、品味与政治立场。",
  traits: ["书架式透视", "器物密集堆叠", "对称屏风结构", "文房与古玩主题", "装饰性写实"],
  palette: ["#8a6a45", "#1f4f8b", "#c8392b", "#e8ddc8", "#3f6b5a"],
  artists: ["无名画工"],
  works: [
    { title: "《册架图屏风》", year: "19 世纪" },
    { title: "《书册图》", year: "18 世纪" }
  ],
  relations: [
    { target: "minhwa", type: "parallel" },
    { target: "literati-painting", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/chaekgeori.jpg", alt: "朝鲜册架图屏风", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chaekgeori" },
  sources: [
    { label: "The Met · Chaekgeori", url: "https://www.metmuseum.org/toah/hd/chae/hd_chae.htm" },
    { label: "Britannica · Korean painting", url: "https://www.britannica.com/art/Korean-art" }
  ],
  keywords: ["册架图", "朝鲜", "书册", "屏风", "chaekgeori"],
  updated: "2026-11"
},
{
  id: "rajput-pahari",
  name: { zh: "拉杰普特与帕哈里绘画", en: "Rajput & Pahari Painting", aliases: ["拉杰普特细密画"] },
  category: "painting",
  period: { start: 1600, end: 1900, label: "莫卧儿后期—英属印度", precision: "century" },
  regions: ["south-asia"],
  origin: "印度 · 拉贾斯坦、喜马偕尔",
  media: ["painting", "manuscript"],
  themes: ["myth", "nature", "portrait", "genre"],
  summary: "以浓烈色块、侧面人物与花园夜景，描绘拉杰普特宫廷与克里希纳神话。",
  description: "拉杰普特与帕哈里绘画在莫卧儿细密画之外发展出更强烈的色彩与更自由的构图：人物多为侧面，眼睛大而长，花园、夜景与季风被压缩成装饰性的色块；题材包括宫廷、狩猎、拉格马拉音乐绘画与克里希纳的恋爱神话。",
  traits: ["侧面人物与大眼", "浓烈平涂色块", "花园与夜景", "神话与音乐主题", "装饰性山水"],
  palette: ["#c8392b", "#1f4f8b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["无名画师"],
  works: [
    { title: "《拉格马拉》系列", year: "17 世纪" },
    { title: "《克里希纳与牧女》", year: "18 世纪" }
  ],
  relations: [
    { target: "mughal-art", type: "parallel" },
    { target: "persian-miniature", type: "origin" },
    { target: "bengal-school", type: "influence" },
    { target: "company-painting", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/rajput-pahari.jpg", alt: "拉杰普特细密画中的克里希纳", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rajput_painting" },
  sources: [
    { label: "The Met · Rajput Painting", url: "https://www.metmuseum.org/toah/hd/rajp/hd_rajp.htm" },
    { label: "Britannica · Rajput painting", url: "https://www.britannica.com/art/Rajput-painting" }
  ],
  keywords: ["拉杰普特", "帕哈里", "印度", "细密画", "rajput"],
  updated: "2026-11"
},
{
  id: "romanticism",
  name: { zh: "浪漫主义", en: "Romanticism", aliases: ["浪漫派"] },
  category: "painting",
  period: { start: 1800, end: 1850, label: "19 世纪上半叶", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "英国、德国、法国",
  media: ["painting", "print", "drawing"],
  themes: ["landscape", "myth", "politics", "dream"],
  summary: "以崇高自然、强烈情绪与个人想象，对抗启蒙的理性秩序。",
  description: "浪漫主义把自然从背景变成主角：暴风雨、冰川、废墟与海难让人的尺度缩小，崇高感取代和谐。它重视个人情感、民族传说与中世纪想象，也把政治激情带进画面。弗里德里希的静默、透纳的光雾与德拉克洛瓦的冲突，是同一潮流的不同强度。",
  traits: ["崇高自然与人的渺小", "强烈明暗与漩涡构图", "个人情感与想象", "中世纪/异域题材", "松动笔触与光雾"],
  palette: ["#1f3a5f", "#7d1f2a", "#c9a227", "#8a8174", "#e8ddc8"],
  artists: ["卡斯帕·大卫·弗里德里希", "J.M.W. 透纳", "欧仁·德拉克洛瓦"],
  works: [
    { title: "《雾海上的漫游者》", year: "1818" },
    { title: "《奴隶船》", year: "1840" },
    { title: "《自由引导人民》", year: "1830" }
  ],
  relations: [
    { target: "neoclassicism", type: "reaction" },
    { target: "realism", type: "influence" },
    { target: "symbolism", type: "influence" },
    { target: "pre-raphaelite", type: "parallel" },
    { target: "pictorialism", type: "influence" },
    { target: "veduta", type: "origin" },
    { target: "academism", type: "parallel" },
    { target: "barbizon", type: "influence" },
    { target: "hudson-river-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/romanticism.jpg", alt: "弗里德里希《雾海上的漫游者》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_Wanderer_above_the_Sea_of_Fog" },
  sources: [
    { label: "The Met · Romanticism", url: "https://www.metmuseum.org/toah/hd/roma/hd_roma.htm" },
    { label: "Britannica · Romanticism", url: "https://www.britannica.com/art/Romanticism" }
  ],
  keywords: ["浪漫主义", "崇高", "弗里德里希", "透纳", "romanticism"],
  updated: "2026-11"
},
{
  id: "realism",
  name: { zh: "现实主义", en: "Realism", aliases: ["写实主义"] },
  category: "painting",
  period: { start: 1840, end: 1880, label: "19 世纪中叶", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 巴黎、巴比松",
  media: ["painting", "print"],
  themes: ["genre", "politics", "landscape", "portrait"],
  summary: "以普通人的劳动、城市与乡村生活为题材，拒绝理想化与戏剧化。",
  description: "现实主义把“当代生活”当作严肃题材：农民、工人、洗衣妇与街头行人被画成等身大小，色彩朴素、构图日常，拒绝神话与英雄叙事。库尔贝的宣言、米勒的田野与杜米埃的讽刺共同把艺术从沙龙趣味拉向社会观察。",
  traits: ["普通人的劳动与日常", "朴素克制的色彩", "准确观察与写生", "社会批判", "拒绝理想化"],
  palette: ["#8a6a45", "#5c554a", "#3f6b5a", "#e8ddc8", "#1b1b1b"],
  artists: ["居斯塔夫·库尔贝", "让-弗朗索瓦·米勒", "奥诺雷·杜米埃"],
  works: [
    { title: "《碎石工》", year: "1849" },
    { title: "《拾穗者》", year: "1857" },
    { title: "《三等车厢》", year: "1862" }
  ],
  relations: [
    { target: "romanticism", type: "reaction" },
    { target: "impressionism", type: "influence" },
    { target: "social-realism", type: "influence" },
    { target: "dutch-golden-age", type: "origin" },
    { target: "fsa-documentary", type: "influence" },
    { target: "italian-neorealism", type: "influence" },
    { target: "barbizon", type: "parallel" },
    { target: "peredvizhniki", type: "influence" },
    { target: "ashcan-school", type: "influence" },
    { target: "american-regionalism", type: "influence" },
    { target: "changan-school", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/realism.jpg", alt: "米勒《拾穗者》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Millet_Gleaners" },
  sources: [
    { label: "The Met · Realism", url: "https://www.metmuseum.org/toah/hd/rlsm/hd_rlsm.htm" },
    { label: "Britannica · Realism", url: "https://www.britannica.com/art/Realism-art" }
  ],
  keywords: ["现实主义", "库尔贝", "米勒", "劳动", "realism"],
  updated: "2026-11"
},
{
  id: "pre-raphaelite",
  name: { zh: "拉斐尔前派", en: "Pre-Raphaelite Brotherhood", aliases: ["前拉斐尔派"] },
  category: "painting",
  period: { start: 1848, end: 1880, label: "19 世纪下半叶", precision: "year" },
  regions: ["europe"],
  origin: "英国 · 伦敦",
  media: ["painting", "drawing"],
  themes: ["myth", "religion", "portrait", "nature"],
  summary: "以明亮细节、文学题材与中世纪趣味，追求拉斐尔之前的“真诚”。",
  description: "拉斐尔前派认为学院派与拉斐尔之后的艺术失去了真诚，于是回到中世纪与早期文艺复兴：在湿白底上薄涂，颜色明亮，细节精确到每一片叶子；题材多取文学、神话与宗教，人物常带忧郁的长发与象征物。",
  traits: ["湿白底薄涂，颜色明亮", "极致细节与植物观察", "文学/神话/宗教题材", "平面装饰与象征物", "忧郁的女性形象"],
  palette: ["#3f6b5a", "#7d1f2a", "#c9a227", "#e8ddc8", "#1f4f8b"],
  artists: ["约翰·埃弗里特·米莱", "但丁·加布里埃尔·罗塞蒂", "威廉·霍尔曼·亨特"],
  works: [
    { title: "《奥菲莉亚》", year: "1851–52" },
    { title: "《贝阿塔·贝阿特丽丝》", year: "1864–70" },
    { title: "《世界之光》", year: "1851–53" }
  ],
  relations: [
    { target: "gothic", type: "origin" },
    { target: "romanticism", type: "parallel" },
    { target: "symbolism", type: "influence" },
    { target: "nazarene", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/pre-raphaelite.jpg", alt: "米莱《奥菲莉亚》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Millais_Ophelia" },
  sources: [
    { label: "The Met · Pre-Raphaelites", url: "https://www.metmuseum.org/toah/hd/praf/hd_praf.htm" },
    { label: "Britannica · Pre-Raphaelite Brotherhood", url: "https://www.britannica.com/art/Pre-Raphaelite-Brotherhood" }
  ],
  keywords: ["拉斐尔前派", "奥菲莉亚", "罗塞蒂", "英国", "pre-raphaelite"],
  updated: "2026-11"
},
{
  id: "impressionism",
  name: { zh: "印象派", en: "Impressionism", aliases: ["印象主义"] },
  category: "painting",
  period: { start: 1860, end: 1890, label: "19 世纪下半叶", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting", "print"],
  themes: ["landscape", "genre", "portrait", "city"],
  summary: "以户外光色、短促笔触与日常场景，捕捉瞬间的视觉印象。",
  description: "印象派把画架搬到户外，用短促、未混合的笔触记录光线在物体表面的变化；阴影不再是黑色，而是带有互补色。城市、咖啡馆、火车站与河岸成为题材，构图受摄影与日本版画影响，常以裁切制造“刚看见”的瞬间。",
  traits: ["户外光色与瞬间变化", "短促、未混合的笔触", "阴影带互补色，不用纯黑", "日常与城市题材", "摄影/浮世绘式裁切"],
  palette: ["#7fa8c9", "#c9a227", "#3f6b5a", "#e8ddc8", "#7d1f2a"],
  artists: ["克劳德·莫奈", "皮埃尔-奥古斯特·雷诺阿", "埃德加·德加"],
  works: [
    { title: "《印象·日出》", year: "1872" },
    { title: "《煎饼磨坊的舞会》", year: "1876" },
    { title: "《舞蹈课》", year: "1873–76" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "ukiyo-e", type: "origin" },
    { target: "post-impressionism", type: "influence" },
    { target: "dutch-golden-age", type: "origin" },
    { target: "pointillism", type: "influence" },
    { target: "barbizon", type: "origin" },
    { target: "heidelberg-school", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/impressionism.jpg", alt: "莫奈《印象·日出》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Monet_Impression_Sunrise" },
  sources: [
    { label: "The Met · Impressionism", url: "https://www.metmuseum.org/toah/hd/imml/hd_imml.htm" },
    { label: "Britannica · Impressionism", url: "https://www.britannica.com/art/Impressionism-art" }
  ],
  keywords: ["印象派", "莫奈", "光色", "户外", "impressionism"],
  updated: "2026-11"
},
{
  id: "post-impressionism",
  name: { zh: "后印象派", en: "Post-Impressionism", aliases: ["后期印象派"] },
  category: "painting",
  period: { start: 1886, end: 1905, label: "19 世纪末", precision: "year" },
  regions: ["europe"],
  origin: "法国",
  media: ["painting"],
  themes: ["landscape", "still-life", "portrait", "myth"],
  summary: "在印象派的光色之上，以结构、象征与笔触重新组织画面。",
  description: "后印象派不是统一团体，而是对印象派的几种回应：塞尚用几何体块重建结构，修拉与西涅克用点彩把光色科学化，梵高以厚涂与方向性笔触表达情绪，高更则转向平面色块与象征。他们共同把绘画从“记录光线”推向“组织经验”。",
  traits: ["结构化笔触与体块", "点彩/分割主义", "主观色彩与象征", "平面化与装饰", "情绪化的厚涂"],
  palette: ["#1f4f8b", "#c9a227", "#7d1f2a", "#3f6b5a", "#e8ddc8"],
  artists: ["保罗·塞尚", "文森特·梵高", "保罗·高更", "乔治·修拉"],
  works: [
    { title: "《圣维克多山》", year: "1904–06" },
    { title: "《星夜》", year: "1889" },
    { title: "《大碗岛的星期天下午》", year: "1884–86" }
  ],
  relations: [
    { target: "impressionism", type: "origin" },
    { target: "fauvism", type: "influence" },
    { target: "cubism", type: "influence" },
    { target: "expressionism", type: "influence" },
    { target: "cloisonnism", type: "influence" },
    { target: "pointillism", type: "parallel" },
    { target: "pont-aven", type: "parallel" },
    { target: "nabis", type: "influence" },
    { target: "die-bruecke", type: "influence" },
    { target: "group-of-seven", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/post-impressionism.jpg", alt: "梵高《星夜》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Van_Gogh_Starry_Night" },
  sources: [
    { label: "The Met · Post-Impressionism", url: "https://www.metmuseum.org/toah/hd/poim/hd_poim.htm" },
    { label: "Britannica · Post-Impressionism", url: "https://www.britannica.com/art/Post-Impressionism" }
  ],
  keywords: ["后印象派", "塞尚", "梵高", "高更", "点彩", "post-impressionism"],
  updated: "2026-11"
},
{
  id: "symbolism",
  name: { zh: "象征主义", en: "Symbolism", aliases: ["象征派"] },
  category: "painting",
  period: { start: 1880, end: 1910, label: "19 世纪末", precision: "decade" },
  regions: ["europe"],
  origin: "法国、比利时、奥地利",
  media: ["painting", "print", "drawing"],
  themes: ["dream", "myth", "religion", "body"],
  summary: "以梦境、神话与暧昧的色情，拒绝现实主义的直接描述。",
  description: "象征主义不描绘眼前世界，而描绘“看不见的东西”：梦境、欲望、信仰与死亡。画面常以女性、花卉、怪物与宗教符号组成谜语，色彩冷暗或过分艳丽，空间被压平；它同时通向装饰艺术与早期抽象。",
  traits: ["梦境与象征物", "冷暗或艳丽的非自然色", "平面化空间", "女性/神话/宗教符号", "暧昧与不可解"],
  palette: ["#2e4a62", "#6e5a7a", "#c9a227", "#7d1f2a", "#e8ddc8"],
  artists: ["居斯塔夫·莫罗", "奥迪隆·雷东", "古斯塔夫·克里姆特"],
  works: [
    { title: "《施洗约翰的头》", year: "1877" },
    { title: "《独眼巨人》", year: "1914" },
    { title: "《吻》", year: "1907–08" }
  ],
  relations: [
    { target: "romanticism", type: "origin" },
    { target: "art-nouveau", type: "parallel" },
    { target: "surrealism", type: "influence" },
    { target: "pre-raphaelite", type: "origin" },
    { target: "metaphysical", type: "influence" },
    { target: "pictorialism", type: "parallel" },
    { target: "pont-aven", type: "parallel" },
    { target: "nabis", type: "parallel" },
    { target: "mir-iskusstva", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/symbolism.jpg", alt: "克里姆特《吻》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Klimt_The_Kiss" },
  sources: [
    { label: "The Met · Symbolism", url: "https://www.metmuseum.org/toah/hd/symb/hd_symb.htm" },
    { label: "Britannica · Symbolism", url: "https://www.britannica.com/art/Symbolism-art" }
  ],
  keywords: ["象征主义", "莫罗", "雷东", "克里姆特", "symbolism"],
  updated: "2026-11"
},
{
  id: "cloisonnism",
  name: { zh: "景泰蓝主义", en: "Cloisonnism", aliases: ["掐丝风格", "综合主义画法"] },
  category: "painting",
  period: { start: 1888, end: 1900, label: "1888—1890 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 布列塔尼",
  media: ["painting", "print"],
  themes: ["religion", "genre", "myth"],
  summary: "像掐丝珐琅那样，用深色线条围出平涂色块。",
  description: "景泰蓝主义得名于中世纪掐丝珐琅的工艺：金属丝隔出小格，再填入珐琅色。画家借用这种结构——先勾深色粗线，再在格子里平涂纯色，取消明暗与渐变。高更、贝尔纳与塞吕西耶用它画出彩色玻璃般的宗教与乡村场景，成为象征主义与那比派之间的技术桥梁。",
  traits: ["深色粗轮廓线", "轮廓内平涂纯色", "取消明暗渐变", "彩色玻璃般的平面", "宗教与乡村题材"],
  palette: ["#2e4a62", "#c8392b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["高更", "埃米尔·贝尔纳", "路易·安克坦"],
  works: [
    { title: "《布道后的幻象》", year: "1888" },
    { title: "《护身符》", year: "1888" },
    { title: "《阿旺桥的收成》", year: "1888" }
  ],
  relations: [
    { target: "post-impressionism", type: "origin" },
    { target: "pont-aven", type: "parallel" },
    { target: "nabis", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/cloisonnism.jpg", alt: "景泰蓝主义的平涂绘画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Cloisonnism", url: "https://www.tate.org.uk/art/art-terms/c/cloisonnism" },
    { label: "Britannica · Cloisonnism", url: "https://www.britannica.com/art/Cloisonnism" }
  ],
  keywords: ["景泰蓝", "掐丝", "高更", "平涂", "cloisonnism"],
  updated: "2026-11"
},
{
  id: "trompe-loeil",
  name: { zh: "错视画", en: "Trompe-l'œil", aliases: ["欺骗眼睛的画"] },
  category: "painting",
  period: { start: 1600, end: 1900, label: "17—19 世纪", precision: "century" },
  regions: ["europe"],
  origin: "欧洲 · 尼德兰、法国、意大利",
  media: ["painting", "mural"],
  themes: ["genre", "still-life"],
  summary: "把画框、钉子和信件画得与真物等大，让眼睛先被骗一次。",
  description: "错视画依赖严格的透视、投影与实物比例：画出的木框、绳索、折角的信纸与苍蝇，必须与观看者的站位吻合才成立。17 世纪的尼德兰把这种技巧用于书房与橱柜的“假门”，18—19 世纪则扩展到教堂穹顶与剧场布景。它讨论的是图像与真实之间的信任。",
  traits: ["与实物等大的比例", "精确的投影与透视", "画框与边缘的伪装", "日常物件题材", "观看位置的严格设定"],
  palette: ["#8a6a45", "#5c554a", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["科内利斯·吉斯布雷赫茨", "佩雷·博雷尔", "约翰·佩托"],
  works: [
    { title: "《画框与信插》", year: "1670s" },
    { title: "《错视画：画室墙角》", year: "1800s" },
    { title: "《台阶上的小提琴》", year: "1898" }
  ],
  relations: [
    { target: "baroque", type: "origin" },
    { target: "dutch-golden-age", type: "parallel" },
    { target: "photorealism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/trompe-loeil.jpg", alt: "错视画的画框与信件", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Trompe l'oeil", url: "https://www.britannica.com/art/trompe-loeil" },
    { label: "National Gallery · Still life", url: "https://www.nationalgallery.org.uk/paintings/glossary/still-life" }
  ],
  keywords: ["错视画", "幻觉", "透视", "静物", "trompe l'oeil"],
  updated: "2026-11"
},
{
  id: "veduta",
  name: { zh: "城市景观画", en: "Veduta", aliases: ["威尼斯景致画", "城市风景画"] },
  category: "painting",
  period: { start: 1700, end: 1800, label: "18 世纪", precision: "century" },
  regions: ["europe"],
  origin: "意大利 · 威尼斯",
  media: ["painting", "print"],
  themes: ["city", "landscape"],
  summary: "为旅行者绘制可带走城市：精确透视、地标齐全、光线晴朗。",
  description: "Veduta 是“所见”之意，指 18 世纪为欧洲壮游者绘制的城市景观：运河、广场、遗迹被安排在准确的透视里，地标一个不少，光线明亮，人物只是比例尺。卡纳莱托用相机暗箱辅助取景，瓜尔迪则笔触更松、气氛更湿。这类画既是纪念品，也是城市形象的最早批量生产。",
  traits: ["精确的线性透视", "地标式取景", "明亮的统一光线", "作为比例尺的人物", "绘画与版画并行"],
  palette: ["#2e4a62", "#c9a227", "#e8ddc8", "#8a6a45", "#3f6b5a"],
  artists: ["卡纳莱托", "弗朗切斯科·瓜尔迪", "贝洛托"],
  works: [
    { title: "《威尼斯大运河》", year: "1730s" },
    { title: "《圣马可广场》", year: "1720s" },
    { title: "《德累斯顿的十字教堂》", year: "1740s" }
  ],
  relations: [
    { target: "baroque", type: "origin" },
    { target: "romanticism", type: "influence" },
    { target: "pictorialism", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/veduta.jpg", alt: "威尼斯城市景观画", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Veduta", url: "https://www.britannica.com/art/veduta" },
    { label: "The Met · Canaletto", url: "https://www.metmuseum.org/toah/hd/cana/hd_cana.htm" }
  ],
  keywords: ["景观画", "威尼斯", "卡纳莱托", "透视", "veduta"],
  updated: "2026-11"
},
{
  id: "chinoiserie",
  name: { zh: "中国风", en: "Chinoiserie", aliases: ["中国趣味"] },
  category: "painting",
  period: { start: 1650, end: 1800, label: "17—18 世纪", precision: "century" },
  regions: ["europe"],
  origin: "欧洲 · 法国、英国、荷兰",
  media: ["painting", "glass", "print"],
  themes: ["myth", "nature", "ornament"],
  summary: "欧洲想象中的中国：不对称、宝塔、花鸟与漆器光泽。",
  description: "随着瓷器、漆器与丝绸输入欧洲，一种“想象中的中国”在装饰艺术中成型：不对称的构图、宝塔与凉亭、穿袍的人物、折枝花鸟与描金漆色。它并不忠实于任何真实的东亚图像，而是把洛可可的曲线与异域想象混合，成为 18 世纪宫廷与壁纸的主要趣味。",
  traits: ["不对称的构图", "宝塔、凉亭与折枝花鸟", "描金与漆器光泽", "淡粉淡绿的柔和色", "想象而非写实的东方"],
  palette: ["#c9a227", "#8c4a5f", "#3f6b5a", "#e8ddc8", "#2e4a62"],
  artists: ["让·贝兰", "弗朗索瓦·布歇", "奇彭代尔工坊"],
  works: [
    { title: "《中国花园》壁毯", year: "1740s" },
    { title: "《中国风挂屏》", year: "18 世纪" },
    { title: "布莱顿皇家穹顶宫室内", year: "1815–22" }
  ],
  relations: [
    { target: "blue-and-white-porcelain", type: "origin" },
    { target: "rococo", type: "parallel" },
    { target: "art-nouveau", type: "influence" },
    { target: "cloisonne", type: "origin" },
    { target: "company-painting", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/chinoiserie.jpg", alt: "中国风装饰画或壁纸", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Britannica · Chinoiserie", url: "https://www.britannica.com/art/chinoiserie" },
    { label: "Victoria and Albert Museum · Chinoiserie", url: "https://www.vam.ac.uk/articles/chinoiserie" }
  ],
  keywords: ["中国风", "洛可可", "壁纸", "漆器", "chinoiserie"],
  updated: "2026-11"
}
);
