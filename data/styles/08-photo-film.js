window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "pictorialism",
  name: { zh: "画意摄影", en: "Pictorialism", aliases: ["画意派"] },
  category: "photo-film",
  period: { start: 1885, end: 1914, label: "19 世纪末—一战前", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "英国、美国、法国",
  media: ["photography", "print"],
  themes: ["portrait", "landscape", "myth", "religion"],
  summary: "以柔焦、手工印相与绘画式构图，争取摄影作为艺术的名分。",
  description: "画意摄影模仿绘画的柔焦、色调与构图，用树胶、铂金等手工印相让照片脱离“机械记录”。题材多为肖像、风景、裸体与象征场景，情绪柔和、边缘朦胧。它成功让摄影进入美术馆，也因“太像绘画”而被后来的直接摄影反对。",
  traits: ["柔焦与朦胧边缘", "手工印相与暖色调", "绘画式构图", "象征/宗教/裸体题材", "情绪优先于细节"],
  palette: ["#8a6a45", "#5c554a", "#c9a227", "#e8ddc8", "#3a2b25"],
  artists: ["阿尔弗雷德·斯蒂格利茨", "格特鲁德·卡塞比尔", "爱德华·斯泰肯"],
  works: [
    { title: "《熨斗大厦》", year: "1904" },
    { title: "《圣母颂》", year: "1899" },
    { title: "《终点站》", year: "1893" }
  ],
  relations: [
    { target: "romanticism", type: "origin" },
    { target: "straight-photography", type: "reaction" },
    { target: "symbolism", type: "parallel" },
    { target: "veduta", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/pictorialism.jpg", alt: "画意摄影的柔焦肖像", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pictorialism" },
  sources: [
    { label: "The Met · Pictorialism", url: "https://www.metmuseum.org/toah/hd/pict/hd_pict.htm" },
    { label: "Britannica · Pictorialism", url: "https://www.britannica.com/art/Pictorialism" }
  ],
  keywords: ["画意摄影", "柔焦", "斯蒂格利茨", "pictorialism"],
  updated: "2026-11"
},
{
  id: "straight-photography",
  name: { zh: "直接摄影与 f/64", en: "Straight Photography & f/64", aliases: ["f/64 小组", "纯摄影"] },
  category: "photo-film",
  period: { start: 1932, end: 1935, label: "20 世纪前期", precision: "year" },
  regions: ["north-america"],
  origin: "美国 · 加州",
  media: ["photography"],
  themes: ["landscape", "still-life", "portrait", "nature"],
  summary: "以 f/64 的极致锐度与完整影调，主张摄影应信任机器之眼。",
  description: "f/64 小组以“最小光圈、最大清晰度”为旗号，反对画意摄影的柔焦与手工干预：大画幅、全面清晰、完整黑白影调，题材为自然、静物与身体。亚当斯的区域系统与韦斯顿的青椒、沙丘，把摄影的“客观性”变成一种美学。",
  traits: ["全画面清晰", "大画幅与最小光圈", "完整黑白影调", "直接印相", "自然/静物/身体"],
  palette: ["#1b1b1b", "#5c554a", "#8a8174", "#e8ddc8", "#c9a227"],
  artists: ["安塞尔·亚当斯", "爱德华·韦斯顿", "伊莫金·坎宁安"],
  works: [
    { title: "《月升》", year: "1941" },
    { title: "《青椒》", year: "1930" },
    { title: "《沙丘》", year: "1936" }
  ],
  relations: [
    { target: "pictorialism", type: "reaction" },
    { target: "new-vision", type: "parallel" },
    { target: "new-topographics", type: "influence" },
    { target: "new-color-photography", type: "parallel" },
    { target: "street-photography", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/straight-photography.jpg", alt: "亚当斯《月升》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ansel_Adams_Moonrise" },
  sources: [
    { label: "The Met · Straight Photography", url: "https://www.metmuseum.org/toah/hd/strp/hd_strp.htm" },
    { label: "Britannica · Straight photography", url: "https://www.britannica.com/art/straight-photography" }
  ],
  keywords: ["直接摄影", "f64", "亚当斯", "韦斯顿", "straight photography"],
  updated: "2026-11"
},
{
  id: "new-vision",
  name: { zh: "新视觉", en: "New Vision", aliases: ["Neues Sehen"] },
  category: "photo-film",
  period: { start: 1920, end: 1930, label: "两次大战之间", precision: "decade" },
  regions: ["europe"],
  origin: "德国 · 包豪斯，苏联 · 莫斯科",
  media: ["photography", "graphic", "film"],
  themes: ["technology", "city", "abstraction"],
  summary: "以俯瞰、仰视、极端特写与光影实验，探索相机独有的知觉。",
  description: "新视觉把相机从“模仿眼睛”中解放：俯瞰、仰视、极端特写、倾斜构图、物影照片与摄影蒙太奇，探索肉眼看不到的角度与光影。它和包豪斯、构成主义共享“新客观”的信念：技术可以重塑感知，摄影应展示机器之眼的能力。",
  traits: ["极端视角", "特写与裁切", "物影照片/蒙太奇", "几何构图", "光影实验"],
  palette: ["#1b1b1b", "#8a8174", "#c8392b", "#e8ddc8", "#1f4f8b"],
  artists: ["拉斯洛·莫霍利-纳吉", "亚历山大·罗德琴科", "曼·雷"],
  works: [
    { title: "物影照片", year: "1920s" },
    { title: "摄影蒙太奇", year: "1920s" }
  ],
  relations: [
    { target: "constructivism", type: "influence" },
    { target: "straight-photography", type: "parallel" },
    { target: "new-objectivity", type: "influence" }
  ],
  preview: { kind: "image", src: "assets/img/styles/new-vision.jpg", alt: "莫霍利-纳吉的物影照片", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Photogram" },
  sources: [
    { label: "The Met · New Vision", url: "https://www.metmuseum.org/toah/hd/nvis/hd_nvis.htm" },
    { label: "Britannica · Photography", url: "https://www.britannica.com/technology/photography" }
  ],
  keywords: ["新视觉", "莫霍利-纳吉", "物影", "蒙太奇", "new vision"],
  updated: "2026-11"
},
{
  id: "fsa-documentary",
  name: { zh: "FSA 纪实", en: "FSA Documentary", aliases: ["农业安全局摄影"] },
  category: "photo-film",
  period: { start: 1935, end: 1944, label: "大萧条—二战", precision: "year" },
  regions: ["north-america"],
  origin: "美国 · 华盛顿",
  media: ["photography"],
  themes: ["politics", "genre", "landscape", "identity"],
  summary: "以纪实摄影记录大萧条中的美国乡村，把贫困变成公共议题。",
  description: "美国农业安全局（FSA）雇佣摄影师记录农村贫困与迁徙，形成约 27 万张底片的档案。兰格的《移民母亲》、埃文斯的佃农室内与罗斯坦的沙尘暴，把具体的人与处境带给公众；纪实摄影从此成为政策辩论与公共记忆的工具。",
  traits: ["现场光与真实场景", "人物与处境并重", "叙事序列", "公共传播", "档案式记录"],
  palette: ["#8a8174", "#5c554a", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["多萝西娅·兰格", "沃克·埃文斯", "阿瑟·罗斯坦"],
  works: [
    { title: "《移民母亲》", year: "1936" },
    { title: "《阿拉巴马佃农》", year: "1936" },
    { title: "《沙尘暴》", year: "1936" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "new-topographics", type: "parallel" },
    { target: "new-color-photography", type: "influence" },
  ],
  preview: { kind: "image", src: "assets/img/styles/fsa-documentary.jpg", alt: "兰格《移民母亲》", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lange_Migrant_Mother" },
  sources: [
    { label: "The Met · FSA Photography", url: "https://www.metmuseum.org/toah/hd/fsap/hd_fsap.htm" },
    { label: "Britannica · Documentary photography", url: "https://www.britannica.com/art/documentary-photography" }
  ],
  keywords: ["FSA", "纪实", "兰格", "埃文斯", "documentary"],
  updated: "2026-11"
},
{
  id: "new-topographics",
  name: { zh: "新地形摄影", en: "New Topographics", aliases: ["新地志摄影"] },
  category: "photo-film",
  period: { start: 1975, end: null, label: "1975 年至今", precision: "year" },
  regions: ["north-america", "europe"],
  origin: "美国 · 罗切斯特",
  media: ["photography"],
  themes: ["landscape", "city", "nature", "politics"],
  summary: "以冷静、无人的彩色照片记录被人类改造的日常景观。",
  description: "1975 年“新地形摄影”展览把镜头从壮丽自然转向郊区、工业区、停车场与新建住宅：画面冷静、结构清晰、无戏剧光，彩色也不再被视为“庸俗”。它不赞美也不谴责，只让观者看到“人改变过的土地”本身。",
  traits: ["冷面、无戏剧光", "彩色", "人造景观", "无人", "类型化构图"],
  palette: ["#8a8174", "#3c5f7a", "#c9a227", "#e8ddc8", "#5c554a"],
  artists: ["罗伯特·亚当斯", "刘易斯·巴尔茨", "斯蒂芬·肖尔"],
  works: [
    { title: "《新地形摄影》展览", year: "1975" },
    { title: "《丹佛》", year: "1970s" },
    { title: "《洛杉矶》", year: "1970s" }
  ],
  relations: [
    { target: "straight-photography", type: "origin" },
    { target: "typology-photography", type: "parallel" },
    { target: "new-color-photography", type: "parallel" },
    { target: "fsa-documentary", type: "parallel" },
    { target: "provoke", type: "origin" },
  ],
  preview: { kind: "image", src: "assets/img/styles/new-topographics.jpg", alt: "新地形摄影中的郊区景观", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:New_Topographics" },
  sources: [
    { label: "Tate · New Topographics", url: "https://www.tate.org.uk/art/art-terms/n/new-topographics" },
    { label: "Britannica · New Topographics", url: "https://www.britannica.com/art/New-Topographics" }
  ],
  keywords: ["新地形", "亚当斯", "巴尔茨", "景观", "new topographics"],
  updated: "2026-11"
},
{
  id: "typology-photography",
  name: { zh: "类型学摄影", en: "Typology Photography", aliases: ["贝歇学派", "杜塞尔多夫学派"] },
  category: "photo-film",
  period: { start: 1959, end: null, label: "1959 年至今", precision: "year" },
  regions: ["europe"],
  origin: "德国 · 杜塞尔多夫",
  media: ["photography"],
  themes: ["city", "technology", "abstraction"],
  summary: "以同一条件下的重复拍摄与网格排列，把个体变成类型。",
  description: "贝歇夫妇用同一机位、同一光线、同一画幅拍摄水塔、高炉、谷仓等工业构筑物，再排成网格。个体的差异在重复中显现，类型本身成为作品；杜塞尔多夫学派的学生（如托马斯·鲁夫）把这种方法扩展到肖像、建筑与图像本身。",
  traits: ["正面、无人的构图", "阴天/均匀光", "网格排列", "重复与类型", "工业构筑物"],
  palette: ["#8a8174", "#5c554a", "#e8ddc8", "#1b1b1b", "#c9a227"],
  artists: ["贝恩德·贝歇", "希拉·贝歇", "托马斯·鲁夫"],
  works: [
    { title: "《水塔》", year: "1970s" },
    { title: "《高炉》", year: "1970s" },
    { title: "《肖像》", year: "1980s" }
  ],
  relations: [
    { target: "new-topographics", type: "parallel" },
    { target: "new-objectivity", type: "origin" },
    { target: "conceptual-art", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "typology", seed: 1959, caption: "程序生成样张 · 模拟类型学的网格方法，非历史原作" },
  sources: [
    { label: "Tate · Bernd and Hilla Becher", url: "https://www.tate.org.uk/art/artists/bernd-and-hilla-becher-720" },
    { label: "Britannica · Typology", url: "https://www.britannica.com/art/typology-photography" }
  ],
  keywords: ["类型学", "贝歇", "杜塞尔多夫", "网格", "typology"],
  updated: "2026-11"
},
{
  id: "new-color-photography",
  name: { zh: "新彩色摄影", en: "New Color Photography", aliases: ["彩色摄影新浪潮"] },
  category: "photo-film",
  period: { start: 1976, end: null, label: "1976 年至今", precision: "year" },
  regions: ["north-america"],
  origin: "美国",
  media: ["photography"],
  themes: ["genre", "city", "landscape", "identity"],
  summary: "以日常彩色快照的平淡与浓度，证明彩色也能成为艺术。",
  description: "1976 年埃格尔斯顿在 MoMA 的个展让彩色摄影进入艺术殿堂：他用染料转印把加油站、冰箱、招牌与普通房间拍得既平淡又浓烈，证明“庸俗”的彩色可以承载形式与情绪。肖尔与迈耶罗维茨进一步把日常色彩变成结构。",
  traits: ["彩色染料转印", "日常题材", "快照感", "高饱和/浓重色", "平淡中的形式"],
  palette: ["#c8392b", "#3f6b5a", "#c9a227", "#1f4f8b", "#e8ddc8"],
  artists: ["威廉·埃格尔斯顿", "斯蒂芬·肖尔", "乔尔·迈耶罗维茨"],
  works: [
    { title: "《指南》", year: "1976" },
    { title: "《美国表面》", year: "1972–77" },
    { title: "《纽约》", year: "1970s" }
  ],
  relations: [
    { target: "new-topographics", type: "parallel" },
    { target: "fsa-documentary", type: "origin" },
    { target: "straight-photography", type: "parallel" },
    { target: "french-new-wave", type: "parallel" },
    { target: "street-photography", type: "parallel" },
  ],
  preview: { kind: "image", src: "assets/img/styles/new-color-photography.jpg", alt: "埃格尔斯顿的彩色日常", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:William_Eggleston" },
  sources: [
    { label: "MoMA · William Eggleston", url: "https://www.moma.org/artists/1690" },
    { label: "Britannica · Color photography", url: "https://www.britannica.com/technology/color-photography" }
  ],
  keywords: ["新彩色", "埃格尔斯顿", "肖尔", "彩色", "new color"],
  updated: "2026-11"
},
{
  id: "german-expressionist-film",
  name: { zh: "德国表现主义电影", en: "German Expressionist Film", aliases: ["魏玛电影"] },
  category: "photo-film",
  period: { start: 1920, end: 1927, label: "魏玛共和国", precision: "year" },
  regions: ["europe"],
  origin: "德国 · 柏林",
  media: ["film", "graphic"],
  themes: ["dream", "politics", "body", "myth"],
  summary: "以扭曲布景、强光影与怪物形象，把战后焦虑拍成视觉噩梦。",
  description: "德国表现主义电影把绘画的扭曲带进布景与灯光：倾斜的墙壁、画上去的阴影、夸张的楼梯与怪物形象，让现实空间变得像梦境。它受表现主义绘画与 theatre 影响，直接通向黑色电影的阴影美学与恐怖片。",
  traits: ["扭曲/倾斜布景", "画上去的强光影", "怪物/傀儡形象", "主观视角", "黑白高对比"],
  palette: ["#1b1b1b", "#5c554a", "#c8392b", "#e8ddc8", "#8a8174"],
  artists: ["罗伯特·维内", "弗里茨·朗", "F.W. 茂瑙"],
  works: [
    { title: "《卡里加里博士的小屋》", year: "1920" },
    { title: "《大都会》", year: "1927" },
    { title: "《诺斯费拉图》", year: "1922" }
  ],
  relations: [
    { target: "expressionism", type: "origin" },
    { target: "film-noir", type: "influence" },
    { target: "surrealism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "cinema", seed: 1920, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · German Expressionism", url: "https://www.britannica.com/art/German-Expressionism" },
    { label: "BFI · German Expressionism", url: "https://www.bfi.org.uk/features/where-begin-german-expressionism" }
  ],
  keywords: ["德国表现主义", "魏玛电影", "卡里加里", "大都会", "expressionist film"],
  updated: "2026-11"
},
{
  id: "film-noir",
  name: { zh: "黑色电影", en: "Film Noir", aliases: ["黑色片"] },
  category: "photo-film",
  period: { start: 1940, end: 1959, label: "1940—50 年代", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 好莱坞",
  media: ["film", "photography"],
  themes: ["city", "politics", "body", "identity"],
  summary: "以雨夜、百叶窗光与道德暧昧，把犯罪片拍成黑色视觉。",
  description: "黑色电影不是严格流派，而是 1940 年代好莱坞犯罪片共享的视觉与情绪：夜景、雨、百叶窗投下的条纹光、低角度与深阴影，人物在道德灰区里做选择。它受德国表现主义与硬汉小说影响，也塑造了“蛇蝎美人”与孤独侦探的原型。",
  traits: ["黑白高对比", "百叶窗/雨夜光", "低角度与深阴影", "城市夜景", "道德暧昧"],
  palette: ["#0b0b0b", "#3a3a3a", "#8a8174", "#e8ddc8", "#7d1f2a"],
  artists: ["约翰·休斯顿", "比利·怀尔德", "奥森·威尔斯"],
  works: [
    { title: "《马耳他之鹰》", year: "1941" },
    { title: "《双重赔偿》", year: "1944" },
    { title: "《历劫佳人》", year: "1958" }
  ],
  relations: [
    { target: "german-expressionist-film", type: "origin" },
    { target: "italian-neorealism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "cinema", seed: 1944, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Film noir", url: "https://www.britannica.com/art/film-noir" },
    { label: "BFI · Film Noir", url: "https://www.bfi.org.uk/features/where-begin-film-noir" }
  ],
  keywords: ["黑色电影", "noir", "百叶窗", "犯罪", "1940s"],
  updated: "2026-11"
},
{
  id: "italian-neorealism",
  name: { zh: "意大利新现实主义", en: "Italian Neorealism", aliases: ["新现实主义电影"] },
  category: "photo-film",
  period: { start: 1945, end: 1955, label: "战后意大利", precision: "year" },
  regions: ["europe"],
  origin: "意大利 · 罗马、米兰",
  media: ["film"],
  themes: ["politics", "genre", "city", "identity"],
  summary: "以实景、非职业演员与贫困日常，把战后意大利拍成现场。",
  description: "意大利新现实主义在战后废墟上拍摄：实景、自然光、非职业演员、长镜头与开放结局，题材是失业、贫困、抵抗运动与普通人的尊严。它拒绝好莱坞的棚拍与明星制，把电影变成对社会现实的直接记录与伦理立场。",
  traits: ["实景与自然光", "非职业演员", "贫困/失业日常", "长镜头", "开放结局"],
  palette: ["#8a8174", "#5c554a", "#e8ddc8", "#3c5f7a", "#1b1b1b"],
  artists: ["罗伯托·罗西里尼", "维托里奥·德·西卡", "卢基诺·维斯康蒂"],
  works: [
    { title: "《罗马，不设防的城市》", year: "1945" },
    { title: "《偷自行车的人》", year: "1948" },
    { title: "《大地在波动》", year: "1948" }
  ],
  relations: [
    { target: "realism", type: "origin" },
    { target: "french-new-wave", type: "influence" },
    { target: "film-noir", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/italian-neorealism.jpg", alt: "意大利新现实主义电影剧照", credit: "待抓取", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Italian_neorealism" },
  sources: [
    { label: "Britannica · Italian Neorealism", url: "https://www.britannica.com/art/Italian-Neorealism" },
    { label: "BFI · Italian Neorealism", url: "https://www.bfi.org.uk/features/where-begin-italian-neorealism" }
  ],
  keywords: ["新现实主义", "意大利", "德·西卡", "实景", "neorealism"],
  updated: "2026-11"
},
{
  id: "french-new-wave",
  name: { zh: "法国新浪潮", en: "French New Wave", aliases: ["Nouvelle Vague"] },
  category: "photo-film",
  period: { start: 1958, end: 1965, label: "1950—60 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["film"],
  themes: ["city", "identity", "politics", "body"],
  summary: "以手持摄影、跳切与作者导演，把电影变成个人的书写。",
  description: "法国新浪潮由《电影手册》的影评人转为导演：他们用轻便设备、实景、手持摄影、跳切与直接面对镜头的表演，打破古典剪辑的连贯性。戈达尔的政治拼贴、特吕弗的自传性叙事与瓦尔达的散文电影，让“作者”成为电影的中心。",
  traits: ["手持与实景", "跳切/不连贯剪辑", "作者导演", "电影史引用", "即兴表演"],
  palette: ["#1b1b1b", "#e8ddc8", "#c8392b", "#1f4f8b", "#8a8174"],
  artists: ["让-吕克·戈达尔", "弗朗索瓦·特吕弗", "阿涅斯·瓦尔达"],
  works: [
    { title: "《筋疲力尽》", year: "1960" },
    { title: "《四百击》", year: "1959" },
    { title: "《五至七时的克莱奥》", year: "1962" }
  ],
  relations: [
    { target: "italian-neorealism", type: "origin" },
    { target: "new-color-photography", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/french-new-wave.jpg", alt: "法国新浪潮电影剧照", credit: "待抓取", license: "CC BY-SA", sourceUrl: "https://commons.wikimedia.org/wiki/File:French_New_Wave" },
  sources: [
    { label: "Britannica · French New Wave", url: "https://www.britannica.com/art/New-Wave-French-film" },
    { label: "BFI · French New Wave", url: "https://www.bfi.org.uk/features/where-begin-french-new-wave" }
  ],
  keywords: ["新浪潮", "戈达尔", "特吕弗", "瓦尔达", "nouvelle vague"],
  updated: "2026-11"
},
{
  id: "anime",
  name: { zh: "日本动画", en: "Anime", aliases: ["日式动画"] },
  category: "photo-film",
  period: { start: 1960, end: null, label: "1960 年代—今", precision: "decade" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["film", "illustration", "digital"],
  themes: ["myth", "identity", "technology", "nature"],
  summary: "以有限动画、赛璐璐分层与强烈角色设计，形成日本动画的视觉语法。",
  description: "日本动画在电视与电影工业中发展出独特的“有限动画”语法：减少中间帧，用停顿、重复镜头、速度线与角色特写制造动感；赛璐璐分层让背景与人物分离，角色设计强调大眼睛与可识别的发型。手冢治虫、宫崎骏与押井守把它推向全球。",
  traits: ["有限动画与停顿", "赛璐璐分层", "大眼角色与发型符号", "速度线/集中线", "精细背景美术"],
  palette: ["#7ec8f0", "#ff8c1a", "#c8392b", "#3f6b5a", "#e8ddc8"],
  artists: ["手冢治虫", "宫崎骏", "押井守"],
  works: [
    { title: "《铁臂阿童木》", year: "1963" },
    { title: "《千与千寻》", year: "2001" },
    { title: "《攻壳机动队》", year: "1995" }
  ],
  relations: [
    { target: "ukiyo-e", type: "origin" },
    { target: "superflat", type: "influence" },
    { target: "pop-art", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1995, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Anime", url: "https://www.britannica.com/art/anime-Japanese-animation" },
    { label: "BFI · Anime", url: "https://www.bfi.org.uk/features/where-begin-anime" }
  ],
  keywords: ["动画", "anime", "宫崎骏", "押井守", "日本"],
  updated: "2026-11"
},
{
  id: "street-photography",
  name: { zh: "街头摄影", en: "Street Photography", aliases: ["抓拍"] },
  category: "photo-film",
  period: { start: 1930, end: null, label: "1930 年代至今", precision: "decade" },
  regions: ["global"],
  origin: "法国、美国 · 城市街头",
  media: ["photography"],
  themes: ["city", "genre", "body"],
  summary: "不摆布、不裁切，用小型相机在城市里等待一个巧合的瞬间。",
  description: "街头摄影依赖 35mm 相机与快速镜头，让摄影者混入人群、贴近拍摄。布列松的“决定性瞬间”把几何构图与事件的顶点重合；弗兰克则用晃动、失焦与粗糙颗粒记录更私人的美国。它不追求纪实的信息量，而追求画面内部关系的偶然成立。",
  traits: ["不摆布的被摄者", "35mm 与广角近距离", "几何与巧合的重合", "颗粒与动感", "城市日常"],
  palette: ["#5c554a", "#1b1b1b", "#e8ddc8", "#2e4a62", "#8a6a45"],
  artists: ["亨利·卡蒂埃-布列松", "罗伯特·弗兰克", "加里·维诺格兰德", "森山大道"],
  works: [
    { title: "《圣拉扎尔车站背后》", year: "1932" },
    { title: "《美国人》", year: "1958" },
    { title: "《纽约》", year: "1960s" }
  ],
  relations: [
    { target: "straight-photography", type: "origin" },
    { target: "provoke", type: "influence" },
    { target: "new-color-photography", type: "parallel" }
  ],
  preview: { kind: "image", src: "assets/img/styles/street-photography.jpg", alt: "街头抓拍摄影", credit: "待抓取", license: "Public domain", sourceUrl: "" },
  sources: [
    { label: "Tate · Street photography", url: "https://www.tate.org.uk/art/art-terms/s/street-photography" },
    { label: "ICP · Street photography", url: "https://www.icp.org/browse/archive/constituents" }
  ],
  keywords: ["街头摄影", "布列松", "弗兰克", "抓拍", "street"],
  updated: "2026-11"
},
{
  id: "provoke",
  name: { zh: "挑衅", en: "Provoke", aliases: ["Provoke 时代", "粗劣・摇晃・模糊"] },
  category: "photo-film",
  period: { start: 1968, end: 1970, label: "1968—1970", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["photography", "print"],
  themes: ["city", "politics", "body"],
  summary: "以粗颗粒、晃动与失焦对抗“好看的纪实”，让图像本身成为事件。",
  description: "《Provoke》杂志只出了三期，却改变了日本摄影的方向。中平卓马、森山大道、东松照明等人用高感光胶片、广角快拍与粗放印刷，制造出粗糙、倾斜、模糊的画面，拒绝用清晰影像解释现实。他们的口号是“记录而非表现”，实际却把摄影推向一种物质性的挑衅。",
  traits: ["粗颗粒与高反差", "晃动、倾斜与失焦", "近距离广角", "粗糙的印刷质感", "拒绝叙事与解释"],
  palette: ["#1b1b1b", "#5c554a", "#e8ddc8", "#c8392b", "#2e4a62"],
  artists: ["中平卓马", "森山大道", "东松照明", "高梨丰"],
  works: [
    { title: "《Provoke》创刊号", year: "1968" },
    { title: "《日本剧场写真帖》", year: "1968" },
    { title: "《再见，摄影》", year: "1972" }
  ],
  relations: [
    { target: "street-photography", type: "parallel" },
    { target: "mono-ha", type: "parallel" },
    { target: "new-topographics", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1968, caption: "程序生成样张 · 挑衅时代作品仍在版权期内，此处示意其粗粝的版面气质" },
  sources: [
    { label: "MoMA · Provoke", url: "https://www.moma.org/calendar/exhibitions/1461" },
    { label: "Tate · Provoke", url: "https://www.tate.org.uk/art/art-terms/p/provoke" }
  ],
  keywords: ["挑衅", "森山大道", "中平卓马", "粗颗粒", "provoke"],
  updated: "2026-11"
}
);
