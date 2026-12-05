window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "abstract-expressionism",
  name: { zh: "抽象表现主义", en: "Abstract Expressionism", aliases: ["纽约画派", "行动绘画"] },
  category: "contemporary",
  period: { start: 1943, end: 1960, label: "战后纽约", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约",
  media: ["painting"],
  themes: ["abstraction", "body", "politics", "dream"],
  summary: "以巨大的画幅、即兴笔触与整体场域，把绘画变成行动与存在的记录。",
  description: "抽象表现主义把战后纽约推到艺术中心：巨大的画幅让观者被画面包围，笔触不再描述对象，而记录身体的动作、速度与犹豫。波洛克的滴洒、德·库宁的粗暴笔触与克莱因的书法性黑色，共享一种“在画布上发生”的现场感。",
  traits: ["巨大画幅与满幅构图", "即兴/行动笔触", "滴洒、泼溅与厚涂", "无中心、无透视", "身体参与与偶然"],
  palette: ["#1b1b1b", "#c8392b", "#e8ddc8", "#5c554a", "#c9a227"],
  artists: ["杰克逊·波洛克", "威廉·德·库宁", "弗朗茨·克莱因"],
  works: [
    { title: "《秋韵》", year: "1950" },
    { title: "《女人 I》", year: "1950–52" },
    { title: "《挖掘》", year: "1950" }
  ],
  relations: [
    { target: "surrealism", type: "origin" },
    { target: "color-field", type: "branch" },
    { target: "art-informel", type: "parallel" },
    { target: "gutai", type: "parallel" },
    { target: "blue-rider", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1950, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "The Met · Abstract Expressionism", url: "https://www.metmuseum.org/toah/hd/abex/hd_abex.htm" },
    { label: "Britannica · Abstract Expressionism", url: "https://www.britannica.com/art/Abstract-Expressionism" }
  ],
  keywords: ["抽象表现主义", "波洛克", "行动绘画", "纽约", "abex"],
  updated: "2026-11"
},
{
  id: "color-field",
  name: { zh: "色域绘画", en: "Color Field Painting", aliases: ["色域派"] },
  category: "contemporary",
  period: { start: 1950, end: 1970, label: "战后美国", precision: "decade" },
  regions: ["north-america"],
  origin: "美国 · 纽约",
  media: ["painting"],
  themes: ["abstraction", "religion", "body"],
  summary: "以大面积纯色与柔边，制造沉浸式的视觉场与静默。",
  description: "色域绘画把抽象表现主义的行动收束为静止：巨大色块平铺或晕染，边缘柔软，画面没有中心与焦点，观者被色彩包围。罗斯科的暗红与黑、纽曼的“拉链”与路易斯的色带，把绘画推向近乎宗教性的观看经验。",
  traits: ["大面积纯色", "柔边/晕染", "无中心与焦点", "沉浸式尺度", "色彩关系即内容"],
  palette: ["#7d1f2a", "#c9a227", "#1f4f8b", "#e8ddc8", "#1b1b1b"],
  artists: ["马克·罗斯科", "巴内特·纽曼", "莫里斯·路易斯"],
  works: [
    { title: "《橙与红》", year: "1955" },
    { title: "《谁害怕红黄蓝》", year: "1966–67" },
    { title: "《海湾》", year: "1963" }
  ],
  relations: [
    { target: "abstract-expressionism", type: "branch" },
    { target: "minimalism", type: "parallel" },
    { target: "op-art", type: "parallel" },
    { target: "orphism", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "colorfield", seed: 1955, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Color Field", url: "https://www.tate.org.uk/art/art-terms/c/colour-field-painting" },
    { label: "Britannica · Color-field painting", url: "https://www.britannica.com/art/Color-Field-painting" }
  ],
  keywords: ["色域", "罗斯科", "纽曼", "抽象", "color field"],
  updated: "2026-11"
},
{
  id: "art-informel",
  name: { zh: "无形式艺术", en: "Art Informel", aliases: ["Informel", "塔希主义"] },
  category: "contemporary",
  period: { start: 1945, end: 1960, label: "战后欧洲", precision: "decade" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["painting"],
  themes: ["abstraction", "body", "politics"],
  summary: "以厚涂、刮擦与混合材料，让非几何的“无形”成为战后欧洲的绘画。",
  description: "无形式艺术是欧洲对战后创伤的回应：绘画不再构图，而是通过厚涂、刮擦、堆叠与混合材料，让画面成为物质与身体的痕迹。它与美国抽象表现主义平行，但更强调材料的浑浊、破损与存在主义式的焦虑。",
  traits: ["厚涂与刮擦", "非几何、无构图", "材料混合与破损", "身体痕迹", "存在主义焦虑"],
  palette: ["#5c554a", "#8a6a45", "#1b1b1b", "#c8392b", "#e8ddc8"],
  artists: ["让·福特里耶", "安东尼·塔皮埃斯", "让·杜布菲"],
  works: [
    { title: "《人质》", year: "1945" },
    { title: "《大墙》", year: "1957" },
    { title: "《女人身体》", year: "1950" }
  ],
  relations: [
    { target: "surrealism", type: "origin" },
    { target: "abstract-expressionism", type: "parallel" },
    { target: "arte-povera", type: "influence" },
    { target: "dansaekhwa", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1948, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Art Informel", url: "https://www.tate.org.uk/art/art-terms/a/art-informel" },
    { label: "Britannica · Art Informel", url: "https://www.britannica.com/art/Art-Informel" }
  ],
  keywords: ["无形式", "塔希", "福特里耶", "塔皮埃斯", "informel"],
  updated: "2026-11"
},
{
  id: "gutai",
  name: { zh: "具体美术", en: "Gutai", aliases: ["具体美术协会"] },
  category: "contemporary",
  period: { start: 1954, end: 1972, label: "战后日本", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 大阪、芦屋",
  media: ["painting", "performance", "installation"],
  themes: ["body", "abstraction", "nature", "technology"],
  summary: "以身体、材料与事件的直接碰撞，把绘画推向行动与现场。",
  description: "具体美术协会的口号是“做前所未有的事”：画家用脚在颜料上滑行、用身体撞破纸屏、让颜料在自然中流淌，把材料、身体与场地直接碰撞。它比欧美的行动绘画更强调事件与物性，也影响了后来的装置与行为艺术。",
  traits: ["身体行动", "材料实验", "现场/事件", "打破画框", "物性与具体性"],
  palette: ["#c8392b", "#1b1b1b", "#e8ddc8", "#1f4f8b", "#c9a227"],
  artists: ["吉原治良", "白发一雄", "田中敦子"],
  works: [
    { title: "《足绘》", year: "1956" },
    { title: "《电气服》", year: "1956" },
    { title: "《圆相》", year: "1960s" }
  ],
  relations: [
    { target: "abstract-expressionism", type: "parallel" },
    { target: "fluxus", type: "influence" },
    { target: "mono-ha", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1954, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Gutai", url: "https://www.tate.org.uk/art/art-terms/g/gutai" },
    { label: "Britannica · Gutai", url: "https://www.britannica.com/art/Gutai" }
  ],
  keywords: ["具体", "日本", "白发一雄", "行动", "gutai"],
  updated: "2026-11"
},
{
  id: "pop-art",
  name: { zh: "波普艺术", en: "Pop Art", aliases: ["波普", "大众艺术"] },
  category: "contemporary",
  period: { start: 1955, end: 1970, label: "战后英美", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "英国 · 伦敦，美国 · 纽约",
  media: ["painting", "print", "sculpture", "graphic"],
  themes: ["city", "identity", "politics", "ornament"],
  summary: "以广告、漫画与商品图像，把大众消费文化搬进艺术。",
  description: "波普艺术把商业社会的图像直接拿来：罐头、可乐、明星、漫画框与广告排版被放大、重复、平涂。它既赞美消费文化，也保持反讽的距离；丝网印刷与批量复制让“作者性”本身成为问题，直接通向当代艺术与设计。",
  traits: ["高饱和商业色", "网点/漫画框", "重复排列", "商品/明星/广告", "平涂与丝网印刷"],
  palette: ["#e4572e", "#f2c14e", "#1f4f8b", "#e8ddc8", "#1b1b1b"],
  artists: ["安迪·沃霍尔", "罗伊·利希滕斯坦", "理查德·汉密尔顿"],
  works: [
    { title: "《坎贝尔汤罐》", year: "1962" },
    { title: "《哇!》", year: "1963" },
    { title: "《究竟是什么让今天的家如此不同》", year: "1956" }
  ],
  relations: [
    { target: "dada", type: "origin" },
    { target: "surrealism", type: "origin" },
    { target: "superflat", type: "influence" },
    { target: "political-pop", type: "influence" },
    { target: "photorealism", type: "parallel" },
    { target: "japanese-postwar-graphic", type: "origin" },
    { target: "anime", type: "parallel" },
    { target: "nouveau-realisme", type: "parallel" },
    { target: "appropriation-art", type: "influence" },
    { target: "anti-design", type: "influence" },
    { target: "american-regionalism", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "pop", seed: 1962, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Pop Art", url: "https://www.tate.org.uk/art/art-terms/p/pop-art" },
    { label: "Britannica · Pop art", url: "https://www.britannica.com/art/Pop-art" }
  ],
  keywords: ["波普", "沃霍尔", "利希滕斯坦", "消费", "pop art"],
  updated: "2026-11"
},
{
  id: "fluxus",
  name: { zh: "激浪派", en: "Fluxus", aliases: ["Fluxus"] },
  category: "contemporary",
  period: { start: 1960, end: 1978, label: "1960—70 年代", precision: "year" },
  regions: ["europe", "north-america", "east-asia"],
  origin: "德国 · 威斯巴登，美国 · 纽约",
  media: ["performance", "installation", "graphic", "film"],
  themes: ["body", "politics", "text", "genre"],
  summary: "以事件、指令与日常动作，消解艺术与生活、作者与观众的边界。",
  description: "激浪派把达达的挑衅变成可执行的事件：一份“事件乐谱”可能只写“听雨”或“削一个苹果”，任何人都可以表演；邮件艺术、音乐会、出版与日常动作被混在一起。它反对艺术市场与天才作者，强调参与、幽默与短暂。",
  traits: ["事件乐谱与指令", "日常动作", "幽默/反严肃", "观众参与", "跨媒介与出版"],
  palette: ["#1b1b1b", "#e8ddc8", "#c8392b", "#1f4f8b", "#c9a227"],
  artists: ["乔治·麦素纳斯", "小野洋子", "白南准"],
  works: [
    { title: "《切割事件》", year: "1964" },
    { title: "《电视大提琴》", year: "1965" },
    { title: "《葡萄柚》", year: "1964" }
  ],
  relations: [
    { target: "dada", type: "origin" },
    { target: "gutai", type: "parallel" },
    { target: "conceptual-art", type: "influence" },
    { target: "nouveau-realisme", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1962, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Fluxus", url: "https://www.tate.org.uk/art/art-terms/f/fluxus" },
    { label: "Britannica · Fluxus", url: "https://www.britannica.com/art/Fluxus" }
  ],
  keywords: ["激浪派", "事件", "小野洋子", "白南准", "fluxus"],
  updated: "2026-11"
},
{
  id: "minimalism",
  name: { zh: "极简主义", en: "Minimalism", aliases: ["极少主义", "ABC 艺术"] },
  category: "contemporary",
  period: { start: 1960, end: 1975, label: "1960—70 年代", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国 · 纽约",
  media: ["sculpture", "painting", "installation"],
  themes: ["abstraction", "city", "technology"],
  summary: "以工业材料、几何重复与无表情的表面，削减到“物”本身。",
  description: "极简主义拒绝抽象表现主义的情绪与作者痕迹：作品用工业材料（金属、荧光灯、亚克力）制成，形状简单、排列重复，表面无表情。它不要求观者“读懂”，而要求观者在空间中与物相遇，注意身体、尺度与光。",
  traits: ["几何重复与序列", "工业材料", "无表情表面", "观众与空间", "去作者化"],
  palette: ["#8a8174", "#1b1b1b", "#e8ddc8", "#c8392b", "#1f4f8b"],
  artists: ["唐纳德·贾德", "丹·弗莱文", "索尔·勒维特"],
  works: [
    { title: "《无题堆叠》", year: "1968" },
    { title: "《荧光灯》", year: "1964" },
    { title: "《墙绘》", year: "1968" }
  ],
  relations: [
    { target: "color-field", type: "parallel" },
    { target: "op-art", type: "parallel" },
    { target: "conceptual-art", type: "influence" },
    { target: "land-art", type: "influence" },
    { target: "arte-povera", type: "influence" },
    { target: "neo-expressionism", type: "influence" },
    { target: "dansaekhwa", type: "parallel" },
    { target: "mono-ha", type: "parallel" },
    { target: "zen-garden", type: "origin" },
    { target: "postminimalism", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "minimal", seed: 1965, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Minimalism", url: "https://www.tate.org.uk/art/art-terms/m/minimalism" },
    { label: "Britannica · Minimalism", url: "https://www.britannica.com/art/Minimalism" }
  ],
  keywords: ["极简", "贾德", "弗莱文", "工业", "minimalism"],
  updated: "2026-11"
},
{
  id: "op-art",
  name: { zh: "欧普艺术", en: "Op Art", aliases: ["光效应艺术", "视幻艺术"] },
  category: "contemporary",
  period: { start: 1960, end: 1970, label: "1960 年代", precision: "decade" },
  regions: ["europe", "north-america", "latin-america"],
  origin: "英国、美国、委内瑞拉",
  media: ["painting", "print", "graphic"],
  themes: ["abstraction", "body", "technology"],
  summary: "以黑白或高对比几何，制造视网膜上的运动与眩晕。",
  description: "欧普艺术利用视觉系统的错觉：黑白条纹、同心圆、波纹与高对比色块在静止画面上制造振动、闪烁与深度。它不表达情绪或叙事，而把观者的眼睛与身体当作作品的一部分；1960 年代的时尚、海报与设计迅速吸收了这套语法。",
  traits: ["黑白/高对比几何", "波纹与同心圆", "视错觉与振动", "观众身体参与", "无叙事"],
  palette: ["#1b1b1b", "#e8ddc8", "#c8392b", "#1f4f8b", "#f2c14e"],
  artists: ["布里奇特·赖利", "维克托·瓦萨雷利", "耶稣·拉斐尔·索托"],
  works: [
    { title: "《流》", year: "1964" },
    { title: "《斑马》", year: "1937" },
    { title: "《振动》", year: "1965" }
  ],
  relations: [
    { target: "minimalism", type: "parallel" },
    { target: "color-field", type: "parallel" },
    { target: "psychedelic-poster", type: "influence" },
    { target: "generative-art", type: "parallel" },
    { target: "pixel-art", type: "parallel" },
    { target: "pointillism", type: "origin" },
    { target: "supergraphics", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "psychedelic", seed: 1964, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Op Art", url: "https://www.tate.org.uk/art/art-terms/o/op-art" },
    { label: "Britannica · Op art", url: "https://www.britannica.com/art/Op-art" }
  ],
  keywords: ["欧普", "视错觉", "赖利", "瓦萨雷利", "op art"],
  updated: "2026-11"
},
{
  id: "conceptual-art",
  name: { zh: "观念艺术", en: "Conceptual Art", aliases: ["概念艺术"] },
  category: "contemporary",
  period: { start: 1965, end: null, label: "1960 年代—今", precision: "decade" },
  regions: ["north-america", "europe", "global"],
  origin: "美国、英国",
  media: ["installation", "text", "photography", "performance"],
  themes: ["text", "politics", "identity", "technology"],
  summary: "以文字、指令与档案取代物体，把“观念”本身当作作品。",
  description: "观念艺术认为作品的核心是想法，而不是可售卖的物体：文字、指令、地图、照片、档案与制度本身都可以成为媒介。它批判艺术市场、博物馆与作者神话，也把观众从“看”变成“读”和“执行”。",
  traits: ["文字/指令/档案", "去物质化", "制度批判", "观众完成", "反市场"],
  palette: ["#1b1b1b", "#e8ddc8", "#5c554a", "#c8392b", "#1f4f8b"],
  artists: ["约瑟夫·科苏斯", "劳伦斯·韦纳", "汉斯·哈克"],
  works: [
    { title: "《一把和三把椅子》", year: "1965" },
    { title: "《意图宣言》", year: "1968" },
    { title: "《液化》", year: "1986" }
  ],
  relations: [
    { target: "minimalism", type: "origin" },
    { target: "fluxus", type: "influence" },
    { target: "land-art", type: "parallel" },
    { target: "net-art", type: "influence" },
    { target: "typology-photography", type: "origin" },
    { target: "generative-art", type: "origin" },
    { target: "appropriation-art", type: "parallel" },
    { target: "postminimalism", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1969, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Conceptual Art", url: "https://www.tate.org.uk/art/art-terms/c/conceptual-art" },
    { label: "Britannica · Conceptual art", url: "https://www.britannica.com/art/conceptual-art" }
  ],
  keywords: ["观念", "概念", "科苏斯", "文字", "conceptual"],
  updated: "2026-11"
},
{
  id: "land-art",
  name: { zh: "大地艺术", en: "Land Art", aliases: ["地景艺术", "Earth Art"] },
  category: "contemporary",
  period: { start: 1968, end: 1980, label: "1960—70 年代", precision: "year" },
  regions: ["north-america", "europe"],
  origin: "美国 · 西部",
  media: ["installation", "sculpture", "photography"],
  themes: ["nature", "landscape", "politics"],
  summary: "以大地、岩石与尺度，把作品放在画廊之外的自然与时间中。",
  description: "大地艺术把作品搬出画廊：艺术家在沙漠、盐湖、森林与采石场中挖掘、堆叠、标记，作品面对的是风、水、侵蚀与时间。照片与图纸成为作品进入市场的替代物，也暴露了“记录”与“现场”之间的距离。",
  traits: ["大地尺度", "自然材料", "远离城市", "时间/侵蚀", "照片作为记录"],
  palette: ["#8a6a45", "#c9a227", "#3f6b5a", "#e8ddc8", "#5c554a"],
  artists: ["罗伯特·史密森", "迈克尔·海泽", "南希·霍尔特"],
  works: [
    { title: "《螺旋堤》", year: "1970" },
    { title: "《双重否定》", year: "1969" },
    { title: "《太阳隧道》", year: "1973–76" }
  ],
  relations: [
    { target: "minimalism", type: "influence" },
    { target: "conceptual-art", type: "parallel" },
    { target: "arte-povera", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "lowpoly", seed: 1970, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Land Art", url: "https://www.tate.org.uk/art/art-terms/l/land-art" },
    { label: "Britannica · Land art", url: "https://www.britannica.com/art/land-art" }
  ],
  keywords: ["大地艺术", "史密森", "螺旋堤", "自然", "land art"],
  updated: "2026-11"
},
{
  id: "arte-povera",
  name: { zh: "贫穷艺术", en: "Arte Povera", aliases: ["贫困艺术"] },
  category: "contemporary",
  period: { start: 1967, end: 1980, label: "1960—70 年代", precision: "year" },
  regions: ["europe"],
  origin: "意大利 · 都灵、米兰",
  media: ["installation", "sculpture", "performance"],
  themes: ["nature", "politics", "body", "city"],
  summary: "以废旧材料、自然物与过程，抵抗消费社会的光滑与永恒。",
  description: "贫穷艺术拒绝工业化的精致物体，使用树枝、石头、旧布、煤、活体植物与废旧金属，让材料保持自己的重量、气味与时间。作品常常是“过程”而非“成品”，在意大利的工业北方与农业南方之间，提出一种反消费的诗学。",
  traits: ["废旧/自然材料", "过程性", "能量与重量", "反形式", "意大利语境"],
  palette: ["#8a6a45", "#3f6b5a", "#5c554a", "#c8392b", "#e8ddc8"],
  artists: ["马里奥·梅尔茨", "朱塞佩·佩诺内", "阿里杰罗·波提"],
  works: [
    { title: "《冰屋》", year: "1968" },
    { title: "《呼吸的树》", year: "1969" },
    { title: "《地图》", year: "1971–73" }
  ],
  relations: [
    { target: "art-informel", type: "origin" },
    { target: "minimalism", type: "reaction" },
    { target: "land-art", type: "parallel" },
    { target: "mono-ha", type: "parallel" },
    { target: "nouveau-realisme", type: "origin" },
    { target: "postminimalism", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1968, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Arte Povera", url: "https://www.tate.org.uk/art/art-terms/a/arte-povera" },
    { label: "Britannica · Arte Povera", url: "https://www.britannica.com/art/Arte-Povera" }
  ],
  keywords: ["贫穷艺术", "梅尔茨", "佩诺内", "材料", "arte povera"],
  updated: "2026-11"
},
{
  id: "photorealism",
  name: { zh: "照相写实主义", en: "Photorealism", aliases: ["超写实主义", "Hyperrealism"] },
  category: "contemporary",
  period: { start: 1968, end: 1980, label: "1960—70 年代", precision: "year" },
  regions: ["north-america", "europe"],
  origin: "美国 · 纽约、加州",
  media: ["painting", "sculpture"],
  themes: ["city", "genre", "body", "still-life"],
  summary: "以照片为蓝本，用极细笔触把日常场景画得比照片更清晰。",
  description: "照相写实主义以照片（常为幻灯片投影）为蓝本，用喷枪或极细笔触放大日常场景：橱窗、汽车、霓虹、肖像。画面去除笔触与情绪，追求比照片更高的清晰度；它既赞美摄影时代的视觉，也暗示一种冷静的疏离。",
  traits: ["照片蓝本与投影", "极细笔触/喷枪", "高清晰与高光", "日常/城市", "去情绪化"],
  palette: ["#1f4f8b", "#c8392b", "#e8ddc8", "#5c554a", "#c9a227"],
  artists: ["查克·克洛斯", "理查德·埃斯特斯", "奥黛丽·弗拉克"],
  works: [
    { title: "《自画像》", year: "1968" },
    { title: "《药店》", year: "1971" },
    { title: "《玛丽莲》", year: "1975" }
  ],
  relations: [
    { target: "precisionism", type: "origin" },
    { target: "pop-art", type: "parallel" },
    { target: "new-objectivity", type: "origin" },
    { target: "trompe-loeil", type: "origin" },
    { target: "magic-realism", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "render3d", seed: 1970, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Photorealism", url: "https://www.tate.org.uk/art/art-terms/p/photorealism" },
    { label: "Britannica · Photorealism", url: "https://www.britannica.com/art/Photorealism" }
  ],
  keywords: ["照相写实", "克洛斯", "埃斯特斯", "超写实", "photorealism"],
  updated: "2026-11"
},
{
  id: "neo-expressionism",
  name: { zh: "新表现主义", en: "Neo-Expressionism", aliases: ["新表现派"] },
  category: "contemporary",
  period: { start: 1978, end: 1990, label: "1980 年代", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "德国、意大利、美国",
  media: ["painting", "sculpture"],
  themes: ["myth", "politics", "body", "identity"],
  summary: "以粗放笔触、巨大尺幅与历史符号，把绘画重新拉回情感与叙事。",
  description: "新表现主义在观念艺术与极简主义之后重新拥抱绘画：粗放笔触、强烈色彩、巨大尺幅，形象在抽象与具象之间摇摆；历史、神话、战争与个人记忆被直接写入画面。它把“绘画已死”的判决变成一次愤怒的回归。",
  traits: ["粗放笔触", "巨大尺幅", "历史/神话符号", "高饱和色", "具象与抽象之间"],
  palette: ["#c8392b", "#1b1b1b", "#c9a227", "#1f4f8b", "#e8ddc8"],
  artists: ["安塞姆·基弗", "让-米歇尔·巴斯奎特", "乔治·巴塞利兹"],
  works: [
    { title: "《占领》", year: "1980" },
    { title: "《无题》", year: "1982" },
    { title: "《倒立的头像》", year: "1983" }
  ],
  relations: [
    { target: "expressionism", type: "origin" },
    { target: "minimalism", type: "reaction" },
    { target: "cynical-realism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1982, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Neo-Expressionism", url: "https://www.tate.org.uk/art/art-terms/n/neo-expressionism" },
    { label: "Britannica · Neo-Expressionism", url: "https://www.britannica.com/art/Neo-Expressionism" }
  ],
  keywords: ["新表现主义", "基弗", "巴斯奎特", "绘画回归", "neo-expressionism"],
  updated: "2026-11"
},
{
  id: "post-internet",
  name: { zh: "后网络艺术", en: "Post-Internet Art", aliases: ["后互联网艺术"] },
  category: "contemporary",
  period: { start: 2008, end: null, label: "2008—今", precision: "year" },
  regions: ["global"],
  origin: "互联网 · 欧美、亚洲",
  media: ["installation", "digital", "sculpture", "print"],
  themes: ["technology", "identity", "city", "politics"],
  summary: "以网络图像、屏幕质感与身份表演，处理“生活在网上”的经验。",
  description: "后网络艺术不再把互联网当作新奇媒介，而当作已经日常化的环境：艺术家处理图像的流通、屏幕的光泽、身份的表演与算法的品味。作品可以是喷绘、雕塑、装置或社交媒体行动，共同点是承认“线上”与“线下”已经无法分开。",
  traits: ["屏幕质感与高光", "网络图像/ meme", "身份表演", "喷绘/打印/雕塑", "线上线下混合"],
  palette: ["#3c5f7a", "#ff71ce", "#01cdfe", "#e8ddc8", "#1b1b1b"],
  artists: ["科里·阿肯吉尔", "阿玛莉亚·乌尔曼", "瑞安·特雷卡丁"],
  works: [
    { title: "《4×4》", year: "2011" },
    { title: "《卓越与完美》", year: "2014" },
    { title: "《俱乐部》", year: "2013" }
  ],
  relations: [
    { target: "net-art", type: "origin" },
    { target: "vaporwave", type: "parallel" },
    { target: "superflat", type: "parallel" },
    { target: "ai-art", type: "parallel" },
    { target: "cyberpunk", type: "origin" },
    { target: "appropriation-art", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 2011, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Post-Internet", url: "https://www.tate.org.uk/art/art-terms/p/post-internet-art" },
    { label: "Britannica · Post-Internet art", url: "https://www.britannica.com/art/post-Internet-art" }
  ],
  keywords: ["后网络", "互联网", "屏幕", "身份", "post-internet"],
  updated: "2026-11"
},
{
  id: "superflat",
  name: { zh: "超扁平", en: "Superflat", aliases: ["超平面"] },
  category: "contemporary",
  period: { start: 1990, end: null, label: "1990 年代—今", precision: "decade" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["painting", "sculpture", "digital", "illustration"],
  themes: ["identity", "technology", "ornament", "city"],
  summary: "以动漫、浮世绘与消费文化的扁平层次，压缩日本战后视觉经验。",
  description: "超扁平由村上隆提出，指日本战后文化中“高雅/低俗”“艺术/动漫”“深度/表面”的界限被压平：浮世绘的平面、动漫的大眼、消费商品的可爱与暴力并置在同一画面。它既是全球化下的日本形象，也是对“深度”本身的怀疑。",
  traits: ["扁平层次", "动漫/御宅母题", "高饱和色", "装饰性重复", "可爱与暴力并置"],
  palette: ["#ff71ce", "#01cdfe", "#f2c14e", "#1b1b1b", "#e8ddc8"],
  artists: ["村上隆", "奈良美智", "会田诚"],
  works: [
    { title: "《727》", year: "1996" },
    { title: "《孤独的夜》", year: "1995" },
    { title: "《战栗》", year: "2004" }
  ],
  relations: [
    { target: "ukiyo-e", type: "origin" },
    { target: "pop-art", type: "origin" },
    { target: "post-internet", type: "parallel" },
    { target: "anime", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "pop", seed: 1996, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Superflat", url: "https://www.tate.org.uk/art/art-terms/s/superflat" },
    { label: "Britannica · Takashi Murakami", url: "https://www.britannica.com/biography/Takashi-Murakami" }
  ],
  keywords: ["超扁平", "村上隆", "动漫", "日本", "superflat"],
  updated: "2026-11"
},
{
  id: "dansaekhwa",
  name: { zh: "单色画", en: "Dansaekhwa", aliases: ["韩国单色画", "Tansaekhwa"] },
  category: "contemporary",
  period: { start: 1970, end: 1980, label: "1970 年代", precision: "decade" },
  regions: ["east-asia"],
  origin: "韩国 · 首尔",
  media: ["painting"],
  themes: ["abstraction", "nature", "body", "religion"],
  summary: "以单色、重复笔触与材料过程，把绘画变成冥想与身体劳动。",
  description: "单色画在 1970 年代的韩国出现，以白、黑、褐等中性色为主，通过反复描线、撕纸、堆叠颜料与摩擦，让材料的时间与身体劳动留在画面。它常被比作西方极简主义，但目的不是去语境化，而是回到自然、空与冥想。",
  traits: ["单色/中性色", "重复笔触与劳动", "材料过程", "冥想与空", "织物/纸/颜料"],
  palette: ["#e8ddc8", "#8a8174", "#5c554a", "#1b1b1b", "#c9a227"],
  artists: ["朴栖甫", "李禹焕", "尹亨根"],
  works: [
    { title: "《描法》", year: "1970s" },
    { title: "《从线》", year: "1978" },
    { title: "《棕蓝》", year: "1987" }
  ],
  relations: [
    { target: "minimalism", type: "parallel" },
    { target: "mono-ha", type: "parallel" },
    { target: "art-informel", type: "origin" }
  ],
  preview: { kind: "svg", recipe: "colorfield", seed: 1975, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Dansaekhwa", url: "https://www.tate.org.uk/art/art-terms/d/dansaekhwa" },
    { label: "Britannica · Dansaekhwa", url: "https://www.britannica.com/art/Dansaekhwa" }
  ],
  keywords: ["单色画", "韩国", "朴栖甫", "李禹焕", "dansaekhwa"],
  updated: "2026-11"
},
{
  id: "mono-ha",
  name: { zh: "物派", en: "Mono-ha", aliases: ["物派艺术"] },
  category: "contemporary",
  period: { start: 1968, end: 1980, label: "1960—70 年代", precision: "year" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["installation", "sculpture"],
  themes: ["nature", "abstraction", "body"],
  summary: "以自然材料与场地的关系，让“物”与“物”的相遇成为作品。",
  description: "物派不制作“形状”，而安排物与物、物与场地之间的关系：石头放在钢板旁、棉花铺在土上、木头悬在空间里。艺术家尽量减少干预，让材料自己的重量、纹理与时间说话；观看变成对“关系”的觉察。",
  traits: ["自然材料", "场地关系", "少干预", "物与物", "反制作"],
  palette: ["#8a6a45", "#5c554a", "#3f6b5a", "#e8ddc8", "#1b1b1b"],
  artists: ["关根伸夫", "李禹焕", "菅木志雄"],
  works: [
    { title: "《位相—大地》", year: "1968" },
    { title: "《关系项》", year: "1969" },
    { title: "《相—软》", year: "1969" }
  ],
  relations: [
    { target: "minimalism", type: "parallel" },
    { target: "arte-povera", type: "parallel" },
    { target: "dansaekhwa", type: "parallel" },
    { target: "gutai", type: "parallel" },
    { target: "provoke", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "minimal", seed: 1968, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Mono-ha", url: "https://www.tate.org.uk/art/art-terms/m/mono-ha" },
    { label: "Britannica · Mono-ha", url: "https://www.britannica.com/art/Mono-ha" }
  ],
  keywords: ["物派", "日本", "关根伸夫", "李禹焕", "mono-ha"],
  updated: "2026-11"
},
{
  id: "political-pop",
  name: { zh: "政治波普", en: "Political Pop", aliases: ["中国政治波普"] },
  category: "contemporary",
  period: { start: 1990, end: 2000, label: "1990 年代", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 北京",
  media: ["painting", "print"],
  themes: ["politics", "identity", "city", "text"],
  summary: "以文革图像与商业符号并置，解构中国消费社会的政治记忆。",
  description: "政治波普把毛泽东时代的宣传画、工农兵形象与西方商品标志、广告排版并置，用波普的平涂与重复制造反讽。它既是对革命视觉遗产的再编码，也是对 1990 年代消费主义突进的回应；在国际展览体系中，它也承受了“被观看”的争论。",
  traits: ["政治符号与商品并置", "高饱和平涂", "重复/拼贴", "反讽", "宣传画语言"],
  palette: ["#c8392b", "#f2c14e", "#1f4f8b", "#e8ddc8", "#1b1b1b"],
  artists: ["王广义", "余友涵", "李山"],
  works: [
    { title: "《大批判》", year: "1990s" },
    { title: "《毛主席像》", year: "1989" },
    { title: "《胭脂》系列", year: "1990s" }
  ],
  relations: [
    { target: "pop-art", type: "origin" },
    { target: "cynical-realism", type: "parallel" },
    { target: "experimental-ink", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "construct", seed: 1992, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Political Pop", url: "https://www.tate.org.uk/art/art-terms/p/political-pop" },
    { label: "Britannica · Chinese contemporary art", url: "https://www.britannica.com/art/Chinese-art" }
  ],
  keywords: ["政治波普", "王广义", "大批判", "中国当代", "political pop"],
  updated: "2026-11"
},
{
  id: "cynical-realism",
  name: { zh: "玩世现实主义", en: "Cynical Realism", aliases: ["泼皮艺术"] },
  category: "contemporary",
  period: { start: 1990, end: 2000, label: "1990 年代", precision: "decade" },
  regions: ["east-asia"],
  origin: "中国 · 北京",
  media: ["painting"],
  themes: ["identity", "city", "politics", "body"],
  summary: "以无聊、傻笑与日常碎片，表达消费社会中一代人的精神悬浮。",
  description: "玩世现实主义用光头、大笑、打哈欠与无所事事的日常形象，表达对宏大叙事的疲惫与调侃。画面常以灰色调、近距离视角和重复的表情出现，既不反抗也不顺从，而是在消费社会的空隙里保持一种“无所谓”的姿态。",
  traits: ["光头/大笑/哈欠", "灰色调", "日常碎片", "反英雄", "近距离视角"],
  palette: ["#8a8174", "#c9a227", "#5c554a", "#e8ddc8", "#1b1b1b"],
  artists: ["方力钧", "岳敏君", "刘炜"],
  works: [
    { title: "《光头系列》", year: "1990s" },
    { title: "《大笑系列》", year: "1990s" },
    { title: "《肉》", year: "1990s" }
  ],
  relations: [
    { target: "political-pop", type: "parallel" },
    { target: "neo-expressionism", type: "parallel" },
    { target: "experimental-ink", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "editorial", seed: 1993, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Cynical Realism", url: "https://www.tate.org.uk/art/art-terms/c/cynical-realism" },
    { label: "Britannica · Chinese contemporary art", url: "https://www.britannica.com/art/Chinese-art" }
  ],
  keywords: ["玩世现实主义", "方力钧", "岳敏君", "光头", "cynical realism"],
  updated: "2026-11"
},
{
  id: "experimental-ink",
  name: { zh: "实验水墨", en: "Experimental Ink", aliases: ["当代水墨", "新水墨"] },
  category: "contemporary",
  period: { start: 1993, end: null, label: "1990 年代—今", precision: "year" },
  regions: ["east-asia"],
  origin: "中国",
  media: ["painting", "installation", "digital"],
  themes: ["abstraction", "text", "body", "identity"],
  summary: "以水墨为材料而非规范，把传统笔法推进到装置、影像与抽象。",
  description: "实验水墨把水墨从“文人画规范”中解放出来，当作一种材料与身体动作：有人把墨泼在纸上再撕开，有人用装置、影像、数码打印扩展水墨的边界，也有人保留笔线却拆解山水结构。它持续追问：水墨的当代性是否只能来自媒介本身。",
  traits: ["水墨作为材料", "抽象/装置/影像", "传统笔法的拆解", "身体与过程", "跨媒介"],
  palette: ["#1b1b1b", "#5c554a", "#e8ddc8", "#c8392b", "#3f6b5a"],
  artists: ["谷文达", "刘庆和", "王天德"],
  works: [
    { title: "《水墨装置》", year: "1990s" },
    { title: "《都市人物》", year: "2000s" },
    { title: "《数码水墨》", year: "2010s" }
  ],
  relations: [
    { target: "ink-wash", type: "origin" },
    { target: "political-pop", type: "parallel" },
    { target: "cynical-realism", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "abstract", seed: 1998, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Experimental Ink", url: "https://www.tate.org.uk/art/art-terms/e/experimental-ink-painting" },
    { label: "Britannica · Chinese painting", url: "https://www.britannica.com/art/Chinese-painting" }
  ],
  keywords: ["实验水墨", "当代水墨", "谷文达", "水墨", "experimental ink"],
  updated: "2026-11"
},
{
  id: "nouveau-realisme",
  name: { zh: "新写实主义", en: "Nouveau Réalisme", aliases: ["新现实主义（法国）"] },
  category: "contemporary",
  period: { start: 1960, end: 1975, label: "1960—1970 年代", precision: "year" },
  regions: ["europe"],
  origin: "法国 · 巴黎",
  media: ["installation", "collage", "performance", "painting"],
  themes: ["city", "politics", "body"],
  summary: "把城市的废弃物、广告牌与撕下的海报直接搬进作品。",
  description: "新写实主义由评论家雷斯塔尼在 1960 年召集，成员包括克莱因、阿尔曼、丁格利、维尔格雷与海恩斯。他们不画现实，而是直接占用现实的碎片：撕下的电影海报、压扁的汽车、被包裹的物件、城市噪音。态度上接近达达，但更强调都市消费社会作为材料来源。",
  traits: ["现成物与废弃物", "撕海报的拼贴", "机械与噪音", "行为与事件", "都市消费材料"],
  palette: ["#c8392b", "#2e4a62", "#c9a227", "#1b1b1b", "#e8ddc8"],
  artists: ["伊夫·克莱因", "阿尔曼", "让·丁格利", "雅克·维尔格雷"],
  works: [
    { title: "《撕下的海报》", year: "1960s" },
    { title: "《静物与罐头》", year: "1960" },
    { title: "《向纽约致敬》", year: "1960" }
  ],
  relations: [
    { target: "dada", type: "origin" },
    { target: "pop-art", type: "parallel" },
    { target: "arte-povera", type: "influence" },
    { target: "fluxus", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1960, caption: "程序生成样张 · 作品多在版权期内，此处示意撕海报的拼贴结构" },
  sources: [
    { label: "Tate · Nouveau Réalisme", url: "https://www.tate.org.uk/art/art-terms/n/nouveau-realisme" },
    { label: "Centre Pompidou · Nouveau Réalisme", url: "https://www.centrepompidou.fr/en" }
  ],
  keywords: ["新写实主义", "克莱因", "现成物", "巴黎", "nouveau réalisme"],
  updated: "2026-11"
},
{
  id: "appropriation-art",
  name: { zh: "挪用艺术", en: "Appropriation Art", aliases: ["图像挪用"] },
  category: "contemporary",
  period: { start: 1977, end: 1995, label: "1977—1990 年代", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国 · 纽约",
  media: ["photography", "installation", "painting", "film"],
  themes: ["identity", "technology"],
  summary: "直接复制现成图像，把“谁在说话”变成作品的主题。",
  description: "挪用艺术家不再自己造图，而是翻拍、复制、重排大众媒体与艺术史中的既有图像：舍曼重拍电影剧照，普林斯剪接广告，莱文直接翻拍韦斯顿的摄影。作品质疑原创性、作者身份与图像的流通方式，也预演了互联网时代的复制文化。",
  traits: ["直接复制既有图像", "取消个人笔迹", "翻拍与重排", "讨论作者与版权", "媒体图像为素材"],
  palette: ["#2e4a62", "#c8392b", "#5c554a", "#e8ddc8", "#1b1b1b"],
  artists: ["谢丽·莱文", "理查德·普林斯", "辛迪·舍曼", "芭芭拉·克鲁格"],
  works: [
    { title: "《无题（电影剧照）》", year: "1977–80" },
    { title: "《After Walker Evans》", year: "1981" },
    { title: "《无题（牛仔）》", year: "1989" }
  ],
  relations: [
    { target: "pop-art", type: "origin" },
    { target: "conceptual-art", type: "parallel" },
    { target: "post-internet", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1981, caption: "程序生成样张 · 作品多在版权期内，此处示意挪用的拼贴结构" },
  sources: [
    { label: "Tate · Appropriation", url: "https://www.tate.org.uk/art/art-terms/a/appropriation" },
    { label: "MoMA · Appropriation", url: "https://www.moma.org/learn/moma_learning/glossary" }
  ],
  keywords: ["挪用", "复制", "作者性", "舍曼", "appropriation"],
  updated: "2026-11"
},
{
  id: "postminimalism",
  name: { zh: "后极简主义", en: "Postminimalism", aliases: ["过程艺术"] },
  category: "contemporary",
  period: { start: 1966, end: 1985, label: "1966—1980 年代", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国 · 纽约",
  media: ["sculpture", "installation"],
  themes: ["body", "abstraction"],
  summary: "保留极简的简单形体，却让材料、过程与身体重新进场。",
  description: "后极简主义从极简主义内部反叛：仍然使用工业材料与简单形式，但强调材料的软硬、重力与时间——莫里斯把毛毡条随意垂下，海塞用乳胶与纱布做出下垂的形体，塞拉用铅板与身体对抗。作品从“物”转向“过程”与观看者的身体经验。",
  traits: ["柔软或易变的材料", "重力与下垂", "制作过程可见", "身体尺度与对抗", "形式简单但语义开放"],
  palette: ["#5c554a", "#8a6a45", "#2e4a62", "#c8392b", "#e8ddc8"],
  artists: ["罗伯特·莫里斯", "伊娃·海塞", "理查德·塞拉"],
  works: [
    { title: "《无题（毛毡）》", year: "1967" },
    { title: "《悬挂》", year: "1966" },
    { title: "《支撑》", year: "1960s" }
  ],
  relations: [
    { target: "minimalism", type: "origin" },
    { target: "arte-povera", type: "parallel" },
    { target: "conceptual-art", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "minimal", seed: 1967, caption: "程序生成样张 · 示意软材料与重力形成的形体" },
  sources: [
    { label: "Tate · Postminimalism", url: "https://www.tate.org.uk/art/art-terms/p/postminimalism" },
    { label: "Britannica · Postminimalism", url: "https://www.britannica.com/art/Postminimalism" }
  ],
  keywords: ["后极简", "过程", "材料", "海塞", "postminimalism"],
  updated: "2026-11"
}
);
