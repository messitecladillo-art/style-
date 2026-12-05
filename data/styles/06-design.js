window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "art-nouveau",
  name: { zh: "新艺术运动", en: "Art Nouveau", aliases: ["青年风格", "分离派"] },
  category: "design",
  period: { start: 1890, end: 1914, label: "19 世纪末—一战前", precision: "decade" },
  regions: ["europe", "north-america"],
  origin: "法国、比利时、奥地利、西班牙",
  media: ["graphic", "architecture", "furniture", "glass", "metalwork"],
  themes: ["nature", "ornament", "body", "city"],
  summary: "以鞭形曲线、植物纹与手工感字体，把工业时代的城市装进自然。",
  description: "新艺术运动反对历史折衷与学院规则，转向自然的生长逻辑：鞭形曲线、藤蔓、花卉与女性身体被组织成连续装饰，铁艺、玻璃、木作与海报共享同一套线条。它既是城市中产的生活风格，也是“整体艺术”的最后一次大规模实践。",
  traits: ["鞭形曲线与植物纹", "女性形象与花卉", "铁艺/玻璃/木作", "手工感字体与边框", "整体艺术：建筑到器物"],
  palette: ["#3f6b5a", "#c9a227", "#7d1f2a", "#e8ddc8", "#2e4a62"],
  artists: ["阿尔丰斯·穆夏", "安东尼·高迪", "维克多·霍塔"],
  works: [
    { title: "穆夏戏剧海报", year: "1890s" },
    { title: "巴特罗之家", year: "1904–06" },
    { title: "塔塞尔公馆", year: "1893" }
  ],
  relations: [
    { target: "symbolism", type: "parallel" },
    { target: "art-deco", type: "influence" },
    { target: "psychedelic-poster", type: "influence" },
    { target: "beaux-arts", type: "origin" },
    { target: "delftware", type: "origin" },
    { target: "solarpunk", type: "influence" },
    { target: "chinoiserie", type: "origin" },
    { target: "organic-architecture", type: "influence" },
    { target: "nabis", type: "parallel" },
    { target: "mir-iskusstva", type: "influence" },
  ],
  preview: { kind: "svg", recipe: "organic", seed: 1895, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "The Met · Art Nouveau", url: "https://www.metmuseum.org/toah/hd/artn/hd_artn.htm" },
    { label: "Britannica · Art Nouveau", url: "https://www.britannica.com/art/Art-Nouveau" }
  ],
  keywords: ["新艺术", "穆夏", "高迪", "曲线", "art nouveau"],
  updated: "2026-11"
},
{
  id: "swiss-style",
  name: { zh: "瑞士国际主义", en: "Swiss Style", aliases: ["国际主义平面设计", "International Typographic Style"] },
  category: "design",
  period: { start: 1950, end: null, label: "1950 年代至今", precision: "decade" },
  regions: ["europe"],
  origin: "瑞士 · 苏黎世、巴塞尔",
  media: ["graphic", "typography", "print"],
  themes: ["abstraction", "text", "city"],
  summary: "以网格、无衬线字体与非对称版面组织信息，让内容本身成为形式。",
  description: "战后瑞士的设计师把包豪斯的结构意识推进为一套可复用的排版方法：先建立网格，再决定文字、图像与留白的位置；无衬线字体被当作中性容器，字号、字重与对齐承担全部层级。它服务的是清晰传达，而不是个人笔迹。",
  traits: ["严格的网格与栏宽系统", "无衬线字体，左对齐为主", "非对称构图与大面积留白", "客观摄影替代插画", "层级靠字号、字重与位置"],
  palette: ["#d0021b", "#111111", "#f2f2ee", "#8a8174", "#ffffff"],
  artists: ["阿明·霍夫曼", "约瑟夫·米勒-布罗克曼", "马克斯·比尔"],
  works: [
    { title: "《Beethoven》音乐节海报", year: "1955" },
    { title: "《Grid Systems in Graphic Design》", year: "1981" },
    { title: "Helvetica 字体", year: "1957" }
  ],
  relations: [
    { target: "bauhaus", type: "origin" },
    { target: "constructivism", type: "origin" },
    { target: "flat-design", type: "influence" },
    { target: "mid-century-modern", type: "parallel" },
    { target: "japanese-postwar-graphic", type: "parallel" },
    { target: "web-brutalism", type: "influence" },
    { target: "carbon-design", type: "influence" },
    { target: "spectrum-design", type: "influence" },
    { target: "primer-design", type: "influence" },
  ],
  preview: { kind: "web", recipe: "swiss", seed: 1957, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · International Typographic Style", url: "https://www.moma.org/collection/terms/international-typographic-style" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["瑞士风格", "国际主义", "网格", "无衬线", "swiss style", "grid", "helvetica"],
  updated: "2026-11"
},
{
  id: "mid-century-modern",
  name: { zh: "世纪中叶现代主义", en: "Mid-Century Modern", aliases: ["MCM"] },
  category: "design",
  period: { start: 1945, end: 1970, label: "战后 25 年", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国、北欧、意大利",
  media: ["furniture", "graphic", "architecture", "ceramics"],
  themes: ["city", "nature", "abstraction"],
  summary: "以有机几何、暖木与大字排版，把现代主义带进战后日常生活。",
  description: "世纪中叶现代主义把包豪斯的理想转成可消费的家居与品牌：伊姆斯椅的模压胶合板、北欧的柚木与陶器、保罗·兰德的企业标志，共同构成一种乐观、轻盈、功能明确的现代生活。它不追求纪念碑，而追求日常的舒适与效率。",
  traits: ["有机几何与流线", "暖木/中性色", "模压胶合板与玻璃钢", "大字排版与企业标志", "功能与舒适并重"],
  palette: ["#8a6a45", "#3f6b5a", "#c8392b", "#e8ddc8", "#1b1b1b"],
  artists: ["查尔斯·伊姆斯", "雷·伊姆斯", "保罗·兰德"],
  works: [
    { title: "伊姆斯躺椅", year: "1956" },
    { title: "IBM 标志", year: "1956" },
    { title: "世纪中叶海报", year: "1950s" }
  ],
  relations: [
    { target: "bauhaus", type: "origin" },
    { target: "swiss-style", type: "parallel" },
    { target: "memphis", type: "reaction" },
    { target: "mingei", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "motif", seed: 1956, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Vitra Design Museum · Mid-Century Modern", url: "https://www.design-museum.de/en/" },
    { label: "Britannica · Industrial design", url: "https://www.britannica.com/technology/industrial-design" }
  ],
  keywords: ["世纪中叶", "伊姆斯", "北欧", "现代家居", "mid-century"],
  updated: "2026-11"
},
{
  id: "polish-poster",
  name: { zh: "波兰海报学派", en: "Polish Poster School", aliases: ["波兰电影海报"] },
  category: "design",
  period: { start: 1950, end: 1980, label: "冷战时期", precision: "decade" },
  regions: ["europe"],
  origin: "波兰 · 华沙、克拉科夫",
  media: ["graphic", "print", "illustration"],
  themes: ["politics", "myth", "body", "dream"],
  summary: "以隐喻、手绘质感与超现实拼贴，把电影海报变成独立的艺术。",
  description: "波兰海报学派在国家审查与电影发行之间找到缝隙：设计师不直接复述剧情，而用隐喻、变形、拼贴与手绘质感制造不安或诗意。它把商业海报变成可收藏的平面艺术，也影响了后来的迷幻海报与独立音乐视觉。",
  traits: ["隐喻/象征", "手绘质感", "超现实拼贴", "强对比与留白", "手写字体"],
  palette: ["#c8392b", "#1b1b1b", "#c9a227", "#3f6b5a", "#e8ddc8"],
  artists: ["亨里克·托马谢夫斯基", "罗曼·切尔尼", "扬·姆沃多热涅茨"],
  works: [
    { title: "电影海报系列", year: "1950s–70s" },
    { title: "戏剧海报", year: "1960s" }
  ],
  relations: [
    { target: "surrealism", type: "origin" },
    { target: "psychedelic-poster", type: "parallel" },
    { target: "grunge", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1962, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Polish Posters", url: "https://www.moma.org/collection/terms/polish-poster" },
    { label: "Britannica · Poster art", url: "https://www.britannica.com/art/poster-art" }
  ],
  keywords: ["波兰海报", "电影海报", "托马谢夫斯基", "平面", "polish poster"],
  updated: "2026-11"
},
{
  id: "japanese-postwar-graphic",
  name: { zh: "日本战后平面设计", en: "Japanese Postwar Graphic Design", aliases: ["日宣美世代"] },
  category: "design",
  period: { start: 1950, end: 1980, label: "战后日本", precision: "decade" },
  regions: ["east-asia"],
  origin: "日本 · 东京",
  media: ["graphic", "typography", "print"],
  themes: ["identity", "text", "nature", "city"],
  summary: "以传统纹样、摄影与极简排版，把日本性转译成现代平面语言。",
  description: "战后日本平面设计在传统与国际化之间建立自己的语法：龟仓雄策把摄影、几何与大字排版带进奥运视觉，田中一光用琳派式的色块与留白重构日本纹样，横尾忠则则把浮世绘、迷幻与拼贴混成噪杂的现代神话。",
  traits: ["传统纹样的现代转译", "摄影蒙太奇", "极简排版与留白", "高饱和色块", "国际化与本土性并置"],
  palette: ["#c8392b", "#1b1b1b", "#1f4f8b", "#e8ddc8", "#c9a227"],
  artists: ["龟仓雄策", "田中一光", "横尾忠则"],
  works: [
    { title: "东京奥运会海报", year: "1964" },
    { title: "《日本舞蹈》海报", year: "1981" },
    { title: "《玫瑰与武士》", year: "1960s" }
  ],
  relations: [
    { target: "ukiyo-e", type: "origin" },
    { target: "swiss-style", type: "parallel" },
    { target: "pop-art", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "type", seed: 1964, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Japanese Graphic Design", url: "https://www.moma.org/collection/terms/japanese-graphic-design" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["日本平面", "龟仓雄策", "田中一光", "横尾忠则", "japanese graphic"],
  updated: "2026-11"
},
{
  id: "psychedelic-poster",
  name: { zh: "迷幻海报", en: "Psychedelic Poster", aliases: ["旧金山迷幻海报"] },
  category: "design",
  period: { start: 1966, end: 1975, label: "反文化时期", precision: "year" },
  regions: ["north-america", "europe"],
  origin: "美国 · 旧金山，英国 · 伦敦",
  media: ["graphic", "print", "illustration"],
  themes: ["dream", "body", "politics", "ornament"],
  summary: "以扭曲字体、荧光色与漩涡图案，把反文化变成视觉噪音。",
  description: "迷幻海报服务 1960 年代的音乐会与反文化：字体被液化、拉伸、缠绕，荧光粉、橙、蓝在黑底上振动，曼陀罗与漩涡把画面填满。它故意让阅读变得困难，把“看懂”换成“进入”，并直接影响后来的专辑封面与数字视觉。",
  traits: ["扭曲/液化字体", "荧光色与黑底", "漩涡/曼陀罗", "高密度构图", "手绘与丝网印刷"],
  palette: ["#ff4fa3", "#ff8c1a", "#00c2a8", "#1b1b1b", "#f2c14e"],
  artists: ["韦斯·威尔逊", "维克托·莫斯科索", "彼得·马克斯"],
  works: [
    { title: "Fillmore 音乐会海报", year: "1967" },
    { title: "披头士海报", year: "1968" }
  ],
  relations: [
    { target: "op-art", type: "influence" },
    { target: "art-nouveau", type: "origin" },
    { target: "punk-new-wave", type: "influence" },
    { target: "polish-poster", type: "parallel" },
    { target: "supergraphics", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "psychedelic", seed: 1967, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "MoMA · Psychedelic Posters", url: "https://www.moma.org/collection/terms/psychedelic" },
    { label: "Britannica · Poster art", url: "https://www.britannica.com/art/poster-art" }
  ],
  keywords: ["迷幻", "海报", "旧金山", "反文化", "psychedelic"],
  updated: "2026-11"
},
{
  id: "punk-new-wave",
  name: { zh: "朋克与新浪潮", en: "Punk & New Wave", aliases: ["朋克平面"] },
  category: "design",
  period: { start: 1976, end: 1985, label: "1970—80 年代", precision: "year" },
  regions: ["europe", "north-america"],
  origin: "英国 · 伦敦，美国 · 纽约",
  media: ["graphic", "typography", "print", "illustration"],
  themes: ["politics", "identity", "city", "text"],
  summary: "以撕纸、复印、错位字体与高对比，把 DIY 的愤怒变成版面。",
  description: "朋克平面设计把印刷的“错误”变成语言：撕纸、复印噪点、 ransom-note 式剪字、错位与重叠、荧光粉与黑白高对比。它拒绝专业排版的光滑，强调任何人都能用复印机做出一张传单；新浪潮则把这种能量带进杂志与音乐录像。",
  traits: ["撕纸/复印/噪点", "剪字与错位字体", "黑白高对比 + 荧光色", "拼贴与手写", "DIY 与反专业"],
  palette: ["#1b1b1b", "#ff2e88", "#f2c14e", "#e8ddc8", "#c8392b"],
  artists: ["杰米·里德", "维维安·韦斯特伍德", "马尔科姆·加勒特"],
  works: [
    { title: "性手枪《Never Mind the Bollocks》", year: "1977" },
    { title: "i-D 杂志版面", year: "1980s" },
    { title: "朋克传单", year: "1976–80" }
  ],
  relations: [
    { target: "dada", type: "origin" },
    { target: "grunge", type: "influence" },
    { target: "memphis", type: "parallel" },
    { target: "psychedelic-poster", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1977, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Punk", url: "https://www.tate.org.uk/art/art-terms/p/punk" },
    { label: "Britannica · Punk", url: "https://www.britannica.com/art/punk" }
  ],
  keywords: ["朋克", "新浪潮", "杰米·里德", "拼贴", "punk"],
  updated: "2026-11"
},
{
  id: "memphis",
  name: { zh: "孟菲斯", en: "Memphis", aliases: ["孟菲斯集团", "Memphis Group"] },
  category: "design",
  period: { start: 1981, end: 1988, label: "1980 年代", precision: "year" },
  regions: ["europe"],
  origin: "意大利 · 米兰",
  media: ["furniture", "graphic", "ceramics", "textile"],
  themes: ["ornament", "city", "identity"],
  summary: "以撞色几何、黑粗线与装饰图案，故意打破现代主义的克制。",
  description: "孟菲斯集团在 1981 年米兰首次展出，用塑料层压板、彩色几何、黑粗线与不对称造型，嘲笑“形式追随功能”的严肃。它把 1950 年代的美式消费图像、装饰艺术与波普混在一起，成为 1980 年代后现代设计最醒目的视觉。",
  traits: ["撞色几何", "黑粗线", "波浪/格纹/圆点", "不对称与倾斜", "塑料层压板"],
  palette: ["#e63946", "#f2c14e", "#2ec4b6", "#f6efdf", "#161616"],
  artists: ["埃托雷·索特萨斯", "亚历山德罗·门迪尼", "娜塔莉·杜·帕斯奎尔"],
  works: [
    { title: "Carlton 书架", year: "1981" },
    { title: "孟菲斯首次展览", year: "1981" },
    { title: "塔希提灯", year: "1981" }
  ],
  relations: [
    { target: "art-deco", type: "origin" },
    { target: "mid-century-modern", type: "reaction" },
    { target: "y2k", type: "influence" },
    { target: "punk-new-wave", type: "parallel" },
    { target: "anti-design", type: "origin" },
    { target: "supergraphics", type: "origin" },
  ],
  preview: { kind: "web", recipe: "memphis", seed: 1981, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Vitra Design Museum · Memphis", url: "https://www.design-museum.de/en/collection/100-masterpieces/detailseiten/memphis.html" },
    { label: "Britannica · Memphis", url: "https://www.britannica.com/art/Memphis-design-group" }
  ],
  keywords: ["孟菲斯", "索特萨斯", "后现代", "撞色", "memphis"],
  updated: "2026-11"
},
{
  id: "grunge",
  name: { zh: "Grunge", en: "Grunge", aliases: ["垃圾摇滚平面", "Grunge Typography"] },
  category: "design",
  period: { start: 1990, end: 1997, label: "1990 年代", precision: "year" },
  regions: ["north-america", "europe"],
  origin: "美国 · 西雅图，英国 · 伦敦",
  media: ["graphic", "typography", "print"],
  themes: ["identity", "city", "body"],
  summary: "以脏污纹理、层叠字体与低分辨率，表达对精致版面的疲惫。",
  description: "Grunge 平面把 photocopy、划痕、污渍与层叠字体带进杂志与专辑：文字被压扁、重叠、裁切，阅读顺序被打乱，版面像一张反复复印的传单。它是对瑞士网格与商业光滑的反动，也预言了网页粗野主义对“未完成感”的迷恋。",
  traits: ["脏污/划痕/复印", "层叠与错位字体", "低分辨率图像", "暗色与土色", "手工拼贴"],
  palette: ["#1b1b1b", "#5c554a", "#8a6a45", "#c8392b", "#e8ddc8"],
  artists: ["大卫·卡森", "内维尔·布罗迪"],
  works: [
    { title: "Ray Gun 杂志", year: "1992–95" },
    { title: "The Face 版面", year: "1990s" }
  ],
  relations: [
    { target: "punk-new-wave", type: "origin" },
    { target: "web-brutalism", type: "influence" },
    { target: "polish-poster", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "collage", seed: 1993, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Grunge", url: "https://www.tate.org.uk/art/art-terms/g/grunge" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["grunge", "大卫·卡森", "层叠", "脏污", "90年代"],
  updated: "2026-11"
},
{
  id: "flat-design",
  name: { zh: "扁平化设计", en: "Flat Design", aliases: ["扁平化"] },
  category: "design",
  period: { start: 2010, end: null, label: "2010 年代至今", precision: "decade" },
  regions: ["global"],
  origin: "数字界面 · 全球",
  media: ["graphic", "digital", "typography"],
  themes: ["technology", "abstraction", "city"],
  summary: "以纯色块、无阴影与简洁图标，让界面回到平面与清晰。",
  description: "扁平化设计是对拟物化高光与纹理的反动：去掉渐变、阴影与立体按钮，用纯色块、简洁图标与大字排版建立层级。它适应移动端小屏幕与视网膜显示，也让界面变得更轻、更快；但过度使用会牺牲可点击性与空间层次。",
  traits: ["纯色块", "无阴影/无渐变", "简洁图标", "大字排版", "高对比与留白"],
  palette: ["#2f80ed", "#f2c94c", "#27ae60", "#ffffff", "#1b1b1b"],
  artists: ["微软设计团队", "谷歌设计团队"],
  works: [
    { title: "Windows 8 界面", year: "2012" },
    { title: "iOS 7", year: "2013" },
    { title: "Material Design 前身", year: "2014" }
  ],
  relations: [
    { target: "swiss-style", type: "origin" },
    { target: "skeuomorphism", type: "reaction" },
    { target: "material-design", type: "influence" },
    { target: "glassmorphism", type: "influence" },
    { target: "fluent-design", type: "influence" },
    { target: "primer-design", type: "parallel" },
    { target: "polaris-design", type: "parallel" },
    { target: "ant-design", type: "influence" },
  ],
  preview: { kind: "web", recipe: "flat", seed: 2012, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Interaction Design Foundation · Flat Design", url: "https://www.interaction-design.org/literature/topics/flat-design" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["扁平化", "界面", "图标", "flat design", "ui"],
  updated: "2026-11"
},
{
  id: "material-design",
  name: { zh: "材料设计", en: "Material Design", aliases: ["Material You"] },
  category: "design",
  period: { start: 2014, end: null, label: "2014 年至今", precision: "year" },
  regions: ["global"],
  origin: "谷歌 · 全球",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "city", "abstraction"],
  summary: "以纸张隐喻、层级阴影与动效，把界面变成可触摸的表面。",
  description: "材料设计用“纸张与墨水”的隐喻组织界面：不同高度的表面投下不同阴影，元素在点击时通过动效展开、变形与连接。它比扁平化多一层空间秩序，也比拟物化更抽象；动态色彩系统让它能随品牌与用户偏好变化。",
  traits: ["纸张/墨水隐喻", "层级阴影与高度", "圆角与卡片", "有意义的动效", "动态品牌色"],
  palette: ["#6750a4", "#ffffff", "#f1edff", "#1d1b20", "#7d5260"],
  artists: ["谷歌设计团队", "马蒂亚斯·杜阿尔特"],
  works: [
    { title: "Material Design 规范", year: "2014" },
    { title: "Android 界面", year: "2014–今" },
    { title: "Material You", year: "2021" }
  ],
  relations: [
    { target: "flat-design", type: "origin" },
    { target: "skeuomorphism", type: "parallel" },
    { target: "glassmorphism", type: "reaction" },
    { target: "apple-hig", type: "parallel" },
    { target: "fluent-design", type: "parallel" },
    { target: "carbon-design", type: "parallel" },
    { target: "spectrum-design", type: "parallel" },
    { target: "polaris-design", type: "parallel" },
    { target: "ant-design", type: "parallel" },
    { target: "tdesign", type: "parallel" },
    { target: "arco-design", type: "parallel" },
    { target: "one-ui", type: "parallel" },
  ],
  preview: { kind: "web", recipe: "material", seed: 2014, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Google · Material Design", url: "https://m3.material.io/" },
    { label: "Interaction Design Foundation · Material Design", url: "https://www.interaction-design.org/literature/topics/material-design" }
  ],
  keywords: ["材料设计", "material design", "谷歌", "界面", "阴影"],
  updated: "2026-11"
},
{
  id: "skeuomorphism",
  name: { zh: "拟物化设计", en: "Skeuomorphism", aliases: ["拟物化"] },
  category: "design",
  period: { start: 2007, end: 2013, label: "智能手机初期", precision: "year" },
  regions: ["north-america"],
  origin: "美国 · 苹果",
  media: ["digital", "graphic"],
  themes: ["technology", "identity"],
  summary: "以皮革、金属与高光模拟真实材质，让数字界面可被直觉理解。",
  description: "拟物化设计借真实世界的材质与隐喻降低学习成本：便签应用有皮革缝线，录音机有金属网罩，按钮有高光与投影。它在触屏初期帮助用户理解“可点击”，但当界面变得复杂、屏幕变小，纹理与阴影反而成为负担。",
  traits: ["皮革/金属/纸张纹理", "高光与投影", "拟真按钮", "现实隐喻", "细节丰富"],
  palette: ["#8a6a45", "#d8c7a6", "#5b7f4a", "#3b2b1c", "#f4ead4"],
  artists: ["斯科特·福斯托尔", "苹果设计团队"],
  works: [
    { title: "iOS 6", year: "2012" },
    { title: "OS X Aqua", year: "2000" },
    { title: "Notes 应用", year: "2007" }
  ],
  relations: [
    { target: "flat-design", type: "reaction" },
    { target: "frutiger-aero", type: "parallel" },
    { target: "material-design", type: "origin" },
    { target: "apple-hig", type: "origin" },
  ],
  preview: { kind: "web", recipe: "skeuo", seed: 2010, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Interaction Design Foundation · Skeuomorphism", url: "https://www.interaction-design.org/literature/topics/skeuomorphism" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["拟物化", "skeuomorphism", "苹果", "纹理", "界面"],
  updated: "2026-11"
},
{
  id: "glassmorphism",
  name: { zh: "玻璃拟态", en: "Glassmorphism", aliases: ["毛玻璃设计"] },
  category: "design",
  period: { start: 2020, end: null, label: "2020 年代", precision: "year" },
  regions: ["global"],
  origin: "数字界面 · 全球",
  media: ["digital", "graphic"],
  themes: ["technology", "dream", "city"],
  summary: "以半透明、背景模糊与细白边，让界面像漂浮的玻璃层。",
  description: "玻璃拟态用背景模糊、半透明填充与细白边制造“玻璃”质感，让多层界面在渐变或图像上漂浮。它依赖 GPU 模糊与足够对比度，做得好时轻盈有层次，做得差时文字难读、性能吃紧；macOS 与 Windows 的界面更新让它流行。",
  traits: ["背景模糊", "半透明填充", "细白边", "渐变/图像底", "多层漂浮"],
  palette: ["#6d3fa0", "#1b2a5e", "#d66a8a", "#ffffff", "#c9d6ff"],
  artists: ["苹果设计团队", "微软设计团队"],
  works: [
    { title: "macOS Big Sur", year: "2020" },
    { title: "Windows 11", year: "2021" },
    { title: "iOS 控制中心", year: "2020s" }
  ],
  relations: [
    { target: "flat-design", type: "reaction" },
    { target: "material-design", type: "reaction" },
    { target: "frutiger-aero", type: "parallel" },
    { target: "apple-hig", type: "origin" },
    { target: "fluent-design", type: "origin" },
    { target: "one-ui", type: "origin" },
  ],
  preview: { kind: "web", recipe: "glass", seed: 2021, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Interaction Design Foundation · Glassmorphism", url: "https://www.interaction-design.org/literature/topics/glassmorphism" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["玻璃拟态", "毛玻璃", "glassmorphism", "界面", "模糊"],
  updated: "2026-11"
},
{
  id: "web-brutalism",
  name: { zh: "网页粗野主义", en: "Web Brutalism", aliases: ["Brutalist Web Design"] },
  category: "design",
  period: { start: 2014, end: null, label: "2014 年至今", precision: "year" },
  regions: ["global"],
  origin: "独立网页社区",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "politics", "text"],
  summary: "以默认字体、裸露 HTML 与原色链接，拒绝模板化的精致。",
  description: "网页粗野主义把浏览器的默认渲染直接搬上屏幕：系统字体、蓝色下划线链接、粗黑边框、无圆角、无阴影，甚至故意保留未完成的排版。它反对模板化的商业网页与无休止的“优化”，让结构、文字与加载速度本身成为美学。",
  traits: ["系统默认字体", "裸露结构与蓝链接", "粗黑边框", "无圆角/无阴影", "反模板、反精致"],
  palette: ["#ffffff", "#000000", "#0000ee", "#e9e9e4", "#ff0000"],
  artists: ["独立网页社区"],
  works: [
    { title: "个人网站与作品集", year: "2014–今" },
    { title: "艺术节网站", year: "2010s–20s" }
  ],
  relations: [
    { target: "grunge", type: "origin" },
    { target: "swiss-style", type: "reaction" },
    { target: "primer-design", type: "influence" },
  ],
  preview: { kind: "web", recipe: "brutalist", seed: 2016, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "A List Apart · Web Brutalism", url: "https://alistapart.com/article/the-web-aesthetic-of-brutalism/" },
    { label: "Britannica · Web design", url: "https://www.britannica.com/technology/Web-design" }
  ],
  keywords: ["网页粗野", "brutalist web", "默认字体", "独立网页", "html"],
  updated: "2026-11"
},
{
  id: "frutiger-aero",
  name: { zh: "Frutiger Aero", en: "Frutiger Aero", aliases: ["水果航空", "Frutiger Aero 美学"] },
  category: "design",
  period: { start: 2004, end: 2013, label: "2000 年代中—2010 年代初", precision: "year" },
  regions: ["global"],
  origin: "消费电子与广告 · 全球",
  media: ["digital", "graphic", "photography"],
  themes: ["technology", "nature", "dream"],
  summary: "以蓝天草地、玻璃气泡与高光，描绘一个可亲的技术未来。",
  description: "Frutiger Aero 是 2000 年代中期的默认科技视觉：蓝天、草地、水珠、玻璃气泡、半透明图标与高光按钮，配上人文主义无衬线字体。它把技术包装成干净、友好、可持续的未来，既出现在 Windows Vista 与早期 iPhone，也出现在广告、包装与城市导视。",
  traits: ["蓝天/草地/水", "玻璃气泡与高光", "半透明图标", "人文无衬线字体", "干净友好的未来感"],
  palette: ["#7ec8f0", "#8fce6a", "#ffffff", "#1d5b8a", "#bfe8f7"],
  artists: ["微软设计团队", "苹果设计团队"],
  works: [
    { title: "Windows Vista", year: "2006" },
    { title: "早期 iPhone 壁纸", year: "2007" },
    { title: "2000 年代广告视觉", year: "2004–13" }
  ],
  relations: [
    { target: "skeuomorphism", type: "parallel" },
    { target: "y2k", type: "origin" },
    { target: "glassmorphism", type: "influence" },
    { target: "vaporwave", type: "parallel" },
    { target: "solarpunk", type: "parallel" },
  ],
  preview: { kind: "web", recipe: "frutiger", seed: 2007, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Consumer Aesthetics Research Institute · Frutiger Aero", url: "https://cari.institute/aesthetics/frutiger-aero" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["frutiger aero", "水果航空", "2000年代", "玻璃", "科技"],
  updated: "2026-11"
},
{
  id: "y2k",
  name: { zh: "Y2K 美学", en: "Y2K Aesthetic", aliases: ["千禧风", "Y2K"] },
  category: "design",
  period: { start: 1997, end: 2005, label: "千禧年前后", precision: "year" },
  regions: ["global"],
  origin: "消费电子、时尚与音乐 · 全球",
  media: ["graphic", "digital", "textile", "furniture"],
  themes: ["technology", "identity", "dream"],
  summary: "以铬合金、透明塑料与气泡字，表达千禧年的技术乐观。",
  description: "Y2K 美学是千年虫与互联网泡沫时代的视觉：铬合金、透明塑料、气泡字、全息渐变、银色与荧光粉，既未来又幼稚。它相信技术会让一切更酷、更亮、更透明；二十年后，这种乐观被重新包装成怀旧，成为蒸汽波与当代潮流的一部分。",
  traits: ["铬合金/银色", "透明塑料", "气泡字/圆润字体", "全息渐变", "技术乐观"],
  palette: ["#c0c0c0", "#ff3fb4", "#7fe7ff", "#b967ff", "#f7f7ff"],
  artists: ["千禧年设计群体", "音乐与时尚产业"],
  works: [
    { title: "千禧年产品视觉", year: "1997–2005" },
    { title: "音乐专辑封面", year: "1999–2003" },
    { title: "早期网页", year: "1998–2003" }
  ],
  relations: [
    { target: "memphis", type: "origin" },
    { target: "frutiger-aero", type: "origin" },
    { target: "vaporwave", type: "influence" }
  ],
  preview: { kind: "web", recipe: "y2k", seed: 2000, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Consumer Aesthetics Research Institute · Y2K", url: "https://cari.institute/aesthetics/y2k" },
    { label: "Britannica · Y2K", url: "https://www.britannica.com/technology/Y2K-bug" }
  ],
  keywords: ["y2k", "千禧", "铬合金", "透明", "2000"],
  updated: "2026-11"
},
{
  id: "anti-design",
  name: { zh: "反设计", en: "Anti-Design", aliases: ["激进设计", "Radical Design"] },
  category: "design",
  period: { start: 1966, end: 1980, label: "1966—1980", precision: "decade" },
  regions: ["europe"],
  origin: "意大利 · 米兰、佛罗伦萨",
  media: ["furniture", "graphic", "architecture"],
  themes: ["politics", "technology"],
  summary: "故意违反功能与品位：艳色塑料、变形尺度与戏仿的装饰。",
  description: "反设计源于意大利的学生运动与激进团体（如 Archizoom、Superstudio、Sottsass 的工作室）。他们反对现代主义的“好设计”教条，用鲜艳的塑料、夸张的比例、刻意的坏品位与戏仿的装饰做家具与物件，把设计变成对消费社会的评论。它直接孕育了 1980 年代的孟菲斯。",
  traits: ["艳俗的饱和色", "反功能的造型", "廉价塑料与工业材料", "戏仿装饰", "设计作为评论"],
  palette: ["#c8392b", "#c9a227", "#2e4a62", "#3f6b5a", "#e8ddc8"],
  artists: ["埃托雷·索特萨斯", "亚历山德罗·门迪尼", "Superstudio"],
  works: [
    { title: "《Superarchitettura》展览", year: "1966" },
    { title: "《Pratone》草地椅", year: "1971" },
    { title: "《Sacco》豆袋椅", year: "1968" }
  ],
  relations: [
    { target: "pop-art", type: "origin" },
    { target: "memphis", type: "influence" },
    { target: "postmodern-architecture", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "pop", seed: 1966, caption: "程序生成样张 · 示意反设计的艳色几何与戏仿装饰" },
  sources: [
    { label: "Vitra Design Museum · Anti-Design", url: "https://www.design-museum.de/en" },
    { label: "Britannica · Radical design", url: "https://www.britannica.com/art/radical-design" }
  ],
  keywords: ["反设计", "激进设计", "索特萨斯", "意大利", "anti-design"],
  updated: "2026-11"
},
{
  id: "supergraphics",
  name: { zh: "超级图形", en: "Supergraphics", aliases: ["超大图形"] },
  category: "design",
  period: { start: 1967, end: 1980, label: "1967—1970 年代", precision: "decade" },
  regions: ["north-america", "europe"],
  origin: "美国 · 加州",
  media: ["graphic", "installation", "architecture"],
  themes: ["city", "technology"],
  summary: "把巨大的色带、箭头与数字直接刷在建筑表面，改变空间的读法。",
  description: "超级图形把平面设计从纸面放大到建筑尺度：整面墙的斜向色带、跨越楼层的大数字、顺着楼梯转折的箭头。它借自波普与欧普的视觉冲击，也服务于 1960—70 年代的大型公共空间与校园，用图形修正或夸张建筑的透视，让身体在空间中重新定位。",
  traits: ["建筑尺度的图形", "斜向色带与箭头", "高对比的纯色", "修正或夸张透视", "环境与导视合一"],
  palette: ["#c8392b", "#2e4a62", "#c9a227", "#1b1b1b", "#e8ddc8"],
  artists: ["芭芭拉·斯图夫", "劳伦斯·哈普林", "查尔斯·摩尔"],
  works: [
    { title: "《海风住宅区图形》", year: "1970s" },
    { title: "《意大利广场》图形", year: "1978" },
    { title: "《西雅图中心》导视", year: "1970s" }
  ],
  relations: [
    { target: "op-art", type: "origin" },
    { target: "psychedelic-poster", type: "parallel" },
    { target: "memphis", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "construct", seed: 1970, caption: "程序生成样张 · 示意建筑尺度的斜向色带" },
  sources: [
    { label: "MoMA · Supergraphics", url: "https://www.moma.org/collection/terms/supergraphics" },
    { label: "Britannica · Graphic design", url: "https://www.britannica.com/art/graphic-design" }
  ],
  keywords: ["超级图形", "环境图形", "导视", "加州", "supergraphics"],
  updated: "2026-11"
},
{
  id: "apple-hig",
  name: { zh: "苹果人机界面", en: "Apple Human Interface", aliases: ["苹果风", "Aqua", "iOS 设计语言"] },
  category: "design",
  period: { start: 1984, end: null, label: "1984 年至今", precision: "year" },
  regions: ["global"],
  origin: "美国 · 库比蒂诺",
  media: ["digital", "typography", "graphic"],
  themes: ["technology", "identity", "abstraction"],
  summary: "让界面退到内容之后：清晰层级、直接操控与克制的动效。",
  description: "苹果的人机界面指南从 1984 年 Macintosh 开始，历经 Aqua 的玻璃质感、iOS 7 的扁平化与近年的半透明材质。核心始终一致：内容优先于控件、可点区域足够大（44pt）、动效只用来交代空间关系、系统字体与动态字号保证可读。它更像一套判断标准，而不是一张配色表。",
  traits: ["内容优先的层级", "44pt 触控区域", "系统字体与动态字号", "克制的转场动效", "半透明材质与景深"],
  palette: ["#0071e3", "#f5f5f7", "#ffffff", "#1d1d1f", "#6e6e73"],
  artists: ["苹果人机界面团队"],
  works: [
    { title: "《Human Interface Guidelines》", year: "1984–今" },
    { title: "Mac OS X Aqua", year: "2000" },
    { title: "iOS 7 扁平化改版", year: "2013" }
  ],
  relations: [
    { target: "skeuomorphism", type: "influence" },
    { target: "glassmorphism", type: "influence" },
    { target: "material-design", type: "parallel" },
    { target: "one-ui", type: "parallel" },
  ],
  preview: { kind: "web", recipe: "apple", seed: 1984, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#f5f5f7", surface: "#ffffff", surface2: "#ececf0", ink: "#1d1d1f", muted: "#6e6e73",
    line: "#d2d2d7", accent: "#0071e3", accentInk: "#ffffff", radius: "14px",
    font: "-apple-system,'SF Pro Text','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.015em", shadow: "0 6px 28px rgba(0,0,0,.10)", border: "1px solid #d2d2d7"
  },
  sources: [
    { label: "Apple · Human Interface Guidelines", url: "https://developer.apple.com/design/human-interface-guidelines/" },
    { label: "Apple · Design", url: "https://developer.apple.com/design/" }
  ],
  keywords: ["苹果", "apple", "HIG", "iOS", "Aqua", "界面规范"],
  updated: "2026-11"
},
{
  id: "fluent-design",
  name: { zh: "流畅设计", en: "Fluent Design System", aliases: ["微软风", "Fluent", "Windows 11 设计"] },
  category: "design",
  period: { start: 2017, end: null, label: "2017 年至今", precision: "year" },
  regions: ["global"],
  origin: "美国 · 雷德蒙德",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "light", "abstraction"],
  summary: "用光、深度、材质、动效与尺度五个维度，把扁平界面重新做出层次。",
  description: "Fluent 是微软在 Windows 10 提出的设计语言，用“光、深度、动效、材质、尺度”五个要素替代纯扁平：亚克力半透明背景、跟随指针的揭示高光、连贯的页面转场。它为 PC、Xbox 与混合现实提供同一套语汇，强调在不同输入方式（鼠标、手柄、触摸）下都保持可读与可操作。",
  traits: ["亚克力半透明材质", "揭示高光", "层级阴影与深度", "连贯的页面转场", "跨设备一致"],
  palette: ["#0078d4", "#f3f3f3", "#ffffff", "#1b1b1b", "#605e5c"],
  artists: ["微软设计团队"],
  works: [
    { title: "Fluent Design System", year: "2017" },
    { title: "Windows 11 界面", year: "2021" },
    { title: "Microsoft 365 界面", year: "2020s" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "glassmorphism", type: "influence" },
    { target: "flat-design", type: "reaction" }
  ],
  preview: { kind: "web", recipe: "fluent", seed: 2017, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#f3f3f3", surface: "#f9fbfd", surface2: "#e8eef7", ink: "#1b1b1b", muted: "#605e5c",
    line: "#d6d6d6", accent: "#0078d4", accentInk: "#ffffff", radius: "8px",
    font: "'Segoe UI','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.005em", shadow: "0 8px 20px rgba(0,0,0,.14)", border: "1px solid rgba(0,0,0,.08)"
  },
  sources: [
    { label: "Microsoft · Fluent 2", url: "https://fluent2.microsoft.design/" },
    { label: "Microsoft Learn · Fluent", url: "https://learn.microsoft.com/en-us/windows/apps/design/" }
  ],
  keywords: ["流畅设计", "fluent", "微软", "windows", "亚克力"],
  updated: "2026-11"
},
{
  id: "carbon-design",
  name: { zh: "Carbon 设计系统", en: "IBM Carbon", aliases: ["IBM 风", "Carbon"] },
  category: "design",
  period: { start: 2014, end: null, label: "2014 年至今", precision: "year" },
  regions: ["global"],
  origin: "美国 · 阿蒙克",
  media: ["digital", "typography", "graphic"],
  themes: ["technology", "text", "abstraction"],
  summary: "以 8px 网格、IBM Plex 与克制的蓝，服务复杂企业界面的效率。",
  description: "Carbon 是 IBM 的开源设计系统，建立在 8px 网格与 2x 栅格之上，字体使用自研的 IBM Plex。它刻意压低装饰：方角、细边框、单色图标、三档数据密度（紧凑 / 标准 / 宽松），让密集的表格与表单在长时间使用中仍然清楚。它把“可预测”当作美。",
  traits: ["8px 网格与 2x 栅格", "IBM Plex 字体", "方角与细边框", "三档数据密度", "单色图标"],
  palette: ["#0f62fe", "#ffffff", "#f4f4f4", "#161616", "#525252"],
  artists: ["IBM 设计团队"],
  works: [
    { title: "Carbon Design System", year: "2014" },
    { title: "IBM Cloud 控制台", year: "2010s" },
    { title: "IBM Plex 字体", year: "2017" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "swiss-style", type: "origin" },
    { target: "international-style", type: "origin" }
  ],
  preview: { kind: "web", recipe: "carbon", seed: 2014, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#f4f4f4", surface2: "#e8e8e8", ink: "#161616", muted: "#525252",
    line: "#e0e0e0", accent: "#0f62fe", accentInk: "#ffffff", radius: "0px",
    font: "'IBM Plex Sans','Segoe UI','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "0em", shadow: "none", border: "1px solid #e0e0e0"
  },
  sources: [
    { label: "IBM · Carbon Design System", url: "https://carbondesignsystem.com/" },
    { label: "IBM Design Language", url: "https://www.ibm.com/design/language/" }
  ],
  keywords: ["carbon", "ibm", "企业级", "网格", "plex"],
  updated: "2026-11"
},
{
  id: "spectrum-design",
  name: { zh: "Spectrum 设计系统", en: "Adobe Spectrum", aliases: ["Adobe 风", "Spectrum"] },
  category: "design",
  period: { start: 2013, end: null, label: "2013 年至今", precision: "year" },
  regions: ["global"],
  origin: "美国 · 圣何塞",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "abstraction"],
  summary: "为创意工具而生的中性界面：让画布成为唯一的主角。",
  description: "Adobe Spectrum 服务 Photoshop、Illustrator 等创作工具，界面刻意压低存在感：中性灰阶、清晰的工具分组、统一的图标语法与 4px 基线网格。它支持不同密度与不同平台（桌面 / 移动 / 网页），并把键盘操作与可访问性写进规范，避免界面与作品争夺注意力。",
  traits: ["中性灰阶界面", "清晰的工具分组", "4px 基线网格", "多密度与多平台适配", "键盘操作优先"],
  palette: ["#1473e6", "#ffffff", "#f5f5f5", "#2c2c2c", "#6e6e6e"],
  artists: ["Adobe 设计团队"],
  works: [
    { title: "Spectrum 规范", year: "2013" },
    { title: "Photoshop 工具栏改版", year: "2010s" },
    { title: "Creative Cloud 界面", year: "2010s" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "swiss-style", type: "origin" }
  ],
  preview: { kind: "web", recipe: "spectrum", seed: 2013, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#f5f5f5", surface2: "#ebebeb", ink: "#2c2c2c", muted: "#6e6e6e",
    line: "#e1e1e1", accent: "#1473e6", accentInk: "#ffffff", radius: "4px",
    font: "'Adobe Clean','Segoe UI','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.005em", shadow: "0 2px 6px rgba(0,0,0,.06)", border: "1px solid #e1e1e1"
  },
  sources: [
    { label: "Adobe · Spectrum", url: "https://spectrum.adobe.com/" },
    { label: "Adobe Design", url: "https://www.adobe.com/design/" }
  ],
  keywords: ["adobe", "spectrum", "创意工具", "灰阶", "工具分组"],
  updated: "2026-11"
},
{
  id: "primer-design",
  name: { zh: "Primer 设计系统", en: "GitHub Primer", aliases: ["GitHub 风", "Primer"] },
  category: "design",
  period: { start: 2011, end: null, label: "2011 年至今", precision: "year" },
  regions: ["global"],
  origin: "美国 · 旧金山",
  media: ["digital", "typography", "graphic"],
  themes: ["technology", "text", "identity"],
  summary: "为代码协作而生的界面：高信息密度、清晰的代码与状态色。",
  description: "Primer 是 GitHub 的设计系统，围绕代码阅读与协作优化：等宽字体与语法高亮、紧凑的列表与 diff、语义化的状态色（绿 / 红 / 黄 / 紫）。它大量用边框而非阴影分隔区域，减少长时间阅读代码时的视觉噪音；深浅两套主题共用同一套语义变量。",
  traits: ["等宽代码与语法高亮", "边框分区而非阴影", "语义化状态色", "高信息密度", "深浅主题同源"],
  palette: ["#0969da", "#ffffff", "#f6f8fa", "#1f2328", "#57606a"],
  artists: ["GitHub 设计团队"],
  works: [
    { title: "Primer 设计系统", year: "2011" },
    { title: "GitHub 代码视图", year: "2010s" },
    { title: "Primer 深色主题", year: "2020" }
  ],
  relations: [
    { target: "flat-design", type: "parallel" },
    { target: "swiss-style", type: "origin" },
    { target: "web-brutalism", type: "reaction" }
  ],
  preview: { kind: "web", recipe: "primer", seed: 2011, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#f6f8fa", surface2: "#eef1f4", ink: "#1f2328", muted: "#57606a",
    line: "#d0d7de", accent: "#0969da", accentInk: "#ffffff", radius: "6px",
    font: "-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.005em", shadow: "0 1px 3px rgba(31,35,40,.08)", border: "1px solid #d0d7de"
  },
  sources: [
    { label: "GitHub · Primer", url: "https://primer.style/" },
    { label: "GitHub · Primer Primitives", url: "https://primer.style/foundations/primitives" }
  ],
  keywords: ["github", "primer", "代码", "协作", "差别"],
  updated: "2026-11"
},
{
  id: "polaris-design",
  name: { zh: "Polaris 设计系统", en: "Shopify Polaris", aliases: ["Shopify 风", "Polaris"] },
  category: "design",
  period: { start: 2013, end: null, label: "2013 年至今", precision: "year" },
  regions: ["global"],
  origin: "加拿大 · 渥太华",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "genre", "identity"],
  summary: "为商家后台设计：把复杂运营数据收成可扫描的卡片与表格。",
  description: "Polaris 服务 Shopify 的商家后台，目标是让不熟悉软件的店主也能完成复杂操作。它强调清晰页面结构（标题—操作—内容）、可预测的表单、内联帮助与空状态引导；配色克制，绿色只留给主操作与成功状态，避免商家在密集数据里找不到下一步。",
  traits: ["标题—操作—内容三段式", "可预测的表单", "内联帮助与空状态", "绿色只用于主操作", "面向非专业用户"],
  palette: ["#008060", "#ffffff", "#f6f6f7", "#202223", "#6d7175"],
  artists: ["Shopify 设计团队"],
  works: [
    { title: "Polaris 设计系统", year: "2013" },
    { title: "Shopify Admin", year: "2010s" },
    { title: "Polaris React 组件库", year: "2017" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "flat-design", type: "parallel" }
  ],
  preview: { kind: "web", recipe: "polaris", seed: 2013, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#f6f6f7", surface: "#ffffff", surface2: "#ededf0", ink: "#202223", muted: "#6d7175",
    line: "#e1e3e5", accent: "#008060", accentInk: "#ffffff", radius: "8px",
    font: "'Inter','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.005em", shadow: "0 2px 8px rgba(0,0,0,.08)", border: "1px solid #e1e3e5"
  },
  sources: [
    { label: "Shopify · Polaris", url: "https://polaris.shopify.com/" },
    { label: "Shopify · Design", url: "https://www.shopify.com/design" }
  ],
  keywords: ["shopify", "polaris", "电商", "后台", "表单"],
  updated: "2026-11"
},
{
  id: "ant-design",
  name: { zh: "Ant Design", en: "Ant Design", aliases: ["蚂蚁设计", "AntD"] },
  category: "design",
  period: { start: 2015, end: null, label: "2015 年至今", precision: "year" },
  regions: ["east-asia"],
  origin: "中国 · 杭州",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "text", "abstraction"],
  summary: "面向中后台的企业级系统：确定性、自然、意义明确的组件库。",
  description: "Ant Design 由蚂蚁集团开源，解决中后台大量表格、表单与弹层的重复劳动。它用统一的设计令牌（色彩、圆角、间距、阴影）驱动组件，强调“确定性”与“自然”：动效克制、反馈明确、信息密度可调，并配套中英文规范与多框架实现，成为国内企业级界面的事实标准之一。",
  traits: ["中后台表格与表单", "设计令牌驱动组件", "克制的动效与反馈", "可调信息密度", "中英文规范齐全"],
  palette: ["#1677ff", "#ffffff", "#fafafa", "#1f1f1f", "#8c8c8c"],
  artists: ["蚂蚁集团体验技术部"],
  works: [
    { title: "Ant Design 规范", year: "2015" },
    { title: "Ant Design Pro", year: "2017" },
    { title: "Ant Design 5.0 令牌化", year: "2022" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "flat-design", type: "origin" },
    { target: "tdesign", type: "influence" },
    { target: "arco-design", type: "parallel" },
  ],
  preview: { kind: "web", recipe: "ant", seed: 2015, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#ffffff", surface2: "#fafafa", ink: "#1f1f1f", muted: "#8c8c8c",
    line: "#f0f0f0", accent: "#1677ff", accentInk: "#ffffff", radius: "6px",
    font: "'PingFang SC','Microsoft YaHei',-apple-system,Helvetica,Arial,sans-serif",
    tracking: "0em", shadow: "0 2px 8px rgba(0,0,0,.06)", border: "1px solid #f0f0f0"
  },
  sources: [
    { label: "Ant Design", url: "https://ant.design/" },
    { label: "Ant Design · 设计原则", url: "https://ant.design/docs/spec/introduce-cn" }
  ],
  keywords: ["ant design", "蚂蚁", "中后台", "组件库", "设计令牌"],
  updated: "2026-11"
},
{
  id: "tdesign",
  name: { zh: "TDesign", en: "Tencent TDesign", aliases: ["腾讯设计", "TDesign"] },
  category: "design",
  period: { start: 2019, end: null, label: "2019 年至今", precision: "year" },
  regions: ["east-asia"],
  origin: "中国 · 深圳",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "text"],
  summary: "多端一致的企业级设计体系：一套令牌覆盖桌面、移动与小程序。",
  description: "TDesign 由腾讯开源，覆盖桌面端、移动端与小程序，强调多端一致与主题可配置。组件风格中性、圆角小、边框轻，配色以品牌蓝为主；提供设计令牌与多框架实现（React / Vue / 小程序），适合需要在不同端保持统一体验的团队。",
  traits: ["多端一致", "小圆角与轻边框", "主题可配置", "设计令牌", "多框架实现"],
  palette: ["#0052d9", "#ffffff", "#f3f3f3", "#000000", "#666666"],
  artists: ["腾讯 TDesign 团队"],
  works: [
    { title: "TDesign 组件库", year: "2019" },
    { title: "TDesign 移动端", year: "2020" },
    { title: "TDesign 小程序版", year: "2021" }
  ],
  relations: [
    { target: "ant-design", type: "parallel" },
    { target: "material-design", type: "parallel" }
  ],
  preview: { kind: "web", recipe: "tdesign", seed: 2019, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#ffffff", surface2: "#f3f3f3", ink: "#000000", muted: "#666666",
    line: "#e7e7e7", accent: "#0052d9", accentInk: "#ffffff", radius: "3px",
    font: "'PingFang SC','Microsoft YaHei',-apple-system,Helvetica,Arial,sans-serif",
    tracking: "0em", shadow: "0 1px 3px rgba(0,0,0,.06)", border: "1px solid #e7e7e7"
  },
  sources: [
    { label: "TDesign", url: "https://tdesign.tencent.com/" },
    { label: "腾讯设计 · TDesign", url: "https://tdesign.tencent.com/about" }
  ],
  keywords: ["tdesign", "腾讯", "多端", "小程序", "设计体系"],
  updated: "2026-11"
},
{
  id: "arco-design",
  name: { zh: "Arco Design", en: "Arco Design", aliases: ["字节设计", "Arco"] },
  category: "design",
  period: { start: 2020, end: null, label: "2020 年至今", precision: "year" },
  regions: ["east-asia"],
  origin: "中国 · 北京",
  media: ["digital", "graphic", "typography"],
  themes: ["technology", "text"],
  summary: "面向中后台的“开箱即用”：清晰层级与可配置的主题变量。",
  description: "Arco Design 是字节跳动的企业级设计系统，围绕中后台场景提供数十个组件。风格上强调清晰的层级、紧凑的间距与低饱和的辅助色；通过 CSS 变量支持主题定制，并提供 React / Vue 版本与图标库，适合快速搭建数据密集的管理界面。",
  traits: ["中后台组件齐全", "清晰层级", "紧凑间距", "CSS 变量主题", "低饱和辅助色"],
  palette: ["#165dff", "#ffffff", "#f7f8fa", "#1d2129", "#86909c"],
  artists: ["字节跳动 Arco 团队"],
  works: [
    { title: "Arco Design 组件库", year: "2020" },
    { title: "Arco Design Pro", year: "2021" },
    { title: "Arco 主题定制", year: "2021" }
  ],
  relations: [
    { target: "ant-design", type: "parallel" },
    { target: "material-design", type: "parallel" }
  ],
  preview: { kind: "web", recipe: "arco", seed: 2020, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#ffffff", surface: "#ffffff", surface2: "#f7f8fa", ink: "#1d2129", muted: "#86909c",
    line: "#e5e6eb", accent: "#165dff", accentInk: "#ffffff", radius: "2px",
    font: "'PingFang SC','Microsoft YaHei',-apple-system,Helvetica,Arial,sans-serif",
    tracking: "0em", shadow: "0 1px 3px rgba(0,0,0,.05)", border: "1px solid #e5e6eb"
  },
  sources: [
    { label: "Arco Design", url: "https://arco.design/" },
    { label: "Arco Design · 设计规范", url: "https://arco.design/docs/spec/introduce" }
  ],
  keywords: ["arco", "字节", "中后台", "组件", "css 变量"],
  updated: "2026-11"
},
{
  id: "one-ui",
  name: { zh: "One UI", en: "Samsung One UI", aliases: ["三星风", "One UI"] },
  category: "design",
  period: { start: 2018, end: null, label: "2018 年至今", precision: "year" },
  regions: ["east-asia"],
  origin: "韩国 · 首尔",
  media: ["digital", "typography"],
  themes: ["technology", "body", "identity"],
  summary: "为大屏单手操作重排界面：内容下沉，控件上移。",
  description: "三星 One UI 的核心是“单手可达”：把标题与内容放在屏幕上半部，把可点击的控件压到下半部；大量使用大圆角、柔和留白与低饱和配色，配合深色模式与可调节字号，降低大屏手机的操作负担。它把人体工学直接写进了版式规则。",
  traits: ["内容上移、控件下移", "大圆角与柔和留白", "低饱和配色", "深色模式优先", "字号可调"],
  palette: ["#0381fe", "#f2f2f7", "#ffffff", "#000000", "#6c6c70"],
  artists: ["三星设计团队"],
  works: [
    { title: "One UI 1.0", year: "2018" },
    { title: "One UI 深色模式", year: "2019" },
    { title: "One UI 5", year: "2022" }
  ],
  relations: [
    { target: "material-design", type: "parallel" },
    { target: "glassmorphism", type: "influence" },
    { target: "apple-hig", type: "parallel" }
  ],
  preview: { kind: "web", recipe: "oneui", seed: 2018, caption: "程序生成样张 · 按该生态的界面语言模拟" },
  ui: {
    bg: "#f2f2f7", surface: "#ffffff", surface2: "#e9e9ef", ink: "#000000", muted: "#6c6c70",
    line: "#dedee3", accent: "#0381fe", accentInk: "#ffffff", radius: "24px",
    font: "'Samsung One UI Sans','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif",
    tracking: "-0.01em", shadow: "0 8px 24px rgba(0,0,0,.10)", border: "1px solid #dedee3"
  },
  sources: [
    { label: "Samsung · One UI", url: "https://www.samsung.com/us/support/one-ui/" },
    { label: "Samsung Design", url: "https://design.samsung.com/" }
  ],
  keywords: ["三星", "one ui", "单手", "大圆角", "安卓"],
  updated: "2026-11"
}
);
