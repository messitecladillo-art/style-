window.ART_ATLAS = window.ART_ATLAS || { styles: [] };
window.ART_ATLAS.styles.push(
{
  id: "net-art",
  name: { zh: "网络艺术", en: "Net Art", aliases: ["net.art", "互联网艺术"] },
  category: "digital",
  period: { start: 1994, end: 2005, label: "1990 年代—2000 年代", precision: "year" },
  regions: ["global"],
  origin: "互联网 · 欧美",
  media: ["digital", "installation", "graphic"],
  themes: ["technology", "politics", "identity", "text"],
  summary: "以浏览器、超链接与网络协议为材料，把互联网本身当作展览空间。",
  description: "网络艺术诞生于 1990 年代的个人网站与邮件列表：艺术家用 HTML、超链接、浏览器窗口、错误页面与网络协议创作，作品只能在网上存在，拒绝博物馆的物化。它短暂、易逝、依赖技术环境，因而也提出“如何保存”的问题。",
  traits: ["网页/超链接", "浏览器窗口", "网络协议/错误", "反博物馆", "短暂/易逝"],
  palette: ["#1b1b1b", "#00ff88", "#1f4f8b", "#e8ddc8", "#ff2e88"],
  artists: ["奥利亚·利亚利娜", "约迪", "拉斐尔·罗赞达尔"],
  works: [
    { title: "《My Boyfriend Came Back From the War》", year: "1996" },
    { title: "JODI.org", year: "1995–" },
    { title: "net.art 展览", year: "1996" }
  ],
  relations: [
    { target: "conceptual-art", type: "origin" },
    { target: "post-internet", type: "influence" },
    { target: "glitch-art", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "terminal", seed: 1996, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Net Art", url: "https://www.tate.org.uk/art/art-terms/n/net-art" },
    { label: "Britannica · Internet art", url: "https://www.britannica.com/art/Internet-art" }
  ],
  keywords: ["网络艺术", "net.art", "浏览器", "互联网", "1990s"],
  updated: "2026-11"
},
{
  id: "glitch-art",
  name: { zh: "故障艺术", en: "Glitch Art", aliases: ["Glitch", "数据故障美学"] },
  category: "digital",
  period: { start: 2000, end: null, label: "2000 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "互联网 · 全球",
  media: ["digital", "graphic", "film"],
  themes: ["technology", "abstraction", "dream"],
  summary: "以数据损坏、压缩错误与像素错位，把技术的失败变成美学。",
  description: "故障艺术故意制造或利用数字错误：损坏的 JPEG、错位的像素、断裂的色阶、扫描线与压缩块。它既是对“完美数字图像”的破坏，也是对技术系统脆弱性的暴露；在音乐封面、时尚与界面设计中，故障很快从错误变成可复制的风格。",
  traits: ["数据损坏/压缩错误", "像素错位", "色阶断裂", "扫描线", "故障即风格"],
  palette: ["#ff2e88", "#00e5ff", "#1b1b1b", "#e8ddc8", "#7a5cff"],
  artists: ["罗莎·门克曼", "乔恩·萨特里", "格利奇艺术家群体"],
  works: [
    { title: "glitch 图像", year: "2000s" },
    { title: "数据绘画", year: "2010s" }
  ],
  relations: [
    { target: "net-art", type: "parallel" },
    { target: "vaporwave", type: "influence" },
    { target: "cyberpunk", type: "parallel" },
    { target: "ai-art", type: "parallel" },
    { target: "pixel-art", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "terminal", seed: 2005, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Glitch", url: "https://www.tate.org.uk/art/art-terms/g/glitch" },
    { label: "Britannica · Digital art", url: "https://www.britannica.com/art/digital-art" }
  ],
  keywords: ["故障", "glitch", "数据", "错误", "数字"],
  updated: "2026-11"
},
{
  id: "generative-art",
  name: { zh: "生成艺术", en: "Generative Art", aliases: ["算法艺术"] },
  category: "digital",
  period: { start: 1960, end: null, label: "1960 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "计算机实验室 · 全球",
  media: ["digital", "print", "installation"],
  themes: ["abstraction", "technology", "nature", "text"],
  summary: "以算法、规则与随机过程生成图像，让作者让位于系统。",
  description: "生成艺术把创作交给规则：艺术家写算法、设参数、定随机种子，系统生成图像，作者选择与调整而非亲手绘制。从 1960 年代的绘图仪到今天的 NFT，生成艺术持续追问作者性、可复制性与“原作”的定义。",
  traits: ["算法/规则", "随机与种子", "参数化", "可重复/可变", "系统美学"],
  palette: ["#1b1b1b", "#00e5ff", "#ff2e88", "#e8ddc8", "#7a5cff"],
  artists: ["维拉·莫尔纳", "曼弗雷德·莫尔", "凯西·雷亚斯"],
  works: [
    { title: "早期计算机绘图", year: "1960s" },
    { title: "生成艺术系列", year: "2000s" },
    { title: "链上生成艺术", year: "2020s" }
  ],
  relations: [
    { target: "conceptual-art", type: "influence" },
    { target: "op-art", type: "parallel" },
    { target: "ai-art", type: "influence" }
  ],
  preview: { kind: "svg", recipe: "motif", seed: 1965, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · Generative Art", url: "https://www.tate.org.uk/art/art-terms/g/generative-art" },
    { label: "Britannica · Generative art", url: "https://www.britannica.com/art/generative-art" }
  ],
  keywords: ["生成艺术", "算法", "随机", "参数", "generative"],
  updated: "2026-11"
},
{
  id: "ai-art",
  name: { zh: "AI 艺术", en: "AI Art", aliases: ["人工智能艺术", "扩散模型艺术"] },
  category: "digital",
  period: { start: 2014, end: null, label: "2014 年—今", precision: "year" },
  regions: ["global"],
  origin: "机器学习实验室 · 全球",
  media: ["digital", "print", "film"],
  themes: ["technology", "dream", "identity", "politics"],
  summary: "以神经网络从海量图像中学习分布，生成、改写与混合视觉。",
  description: "AI 艺术用生成对抗网络、扩散模型等从海量图像中学习视觉分布，再根据文字提示或参考图生成新图像。它把“风格”变成可计算、可混合的参数，也引发关于训练数据、作者性、劳动与偏见的激烈争论；它既是工具，也是新的图像政治。",
  traits: ["提示词/参考图", "风格混合", "高细节/超现实", "算法偏见", "作者性争议"],
  palette: ["#7a5cff", "#ff2e88", "#00e5ff", "#e8ddc8", "#1b1b1b"],
  artists: ["雷菲克·阿纳多尔", "马里奥·克林格曼", "安娜·里德勒"],
  works: [
    { title: "《深度梦》", year: "2015" },
    { title: "《记忆宫殿》", year: "2018" },
    { title: "生成肖像", year: "2018–" }
  ],
  relations: [
    { target: "generative-art", type: "origin" },
    { target: "post-internet", type: "parallel" },
    { target: "glitch-art", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "render3d", seed: 2022, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Tate · AI Art", url: "https://www.tate.org.uk/art/art-terms/a/artificial-intelligence-art" },
    { label: "Britannica · Artificial intelligence art", url: "https://www.britannica.com/art/artificial-intelligence-art" }
  ],
  keywords: ["AI 艺术", "人工智能", "扩散模型", "提示词", "ai art"],
  updated: "2026-11"
},
{
  id: "vaporwave",
  name: { zh: "蒸汽波", en: "Vaporwave", aliases: ["蒸汽波美学", "Vapourwave"] },
  category: "digital",
  period: { start: 2010, end: null, label: "2010 年代至今", precision: "decade" },
  regions: ["global"],
  origin: "互联网 · 北美、日本",
  media: ["digital", "graphic", "installation"],
  themes: ["technology", "dream", "city"],
  summary: "把 80 年代商业图像、希腊雕像与早期电脑界面拼成怀旧的消费主义梦境。",
  description: "蒸汽波诞生于网络音乐与 Tumblr 的交叉地带，素材来自商场背景音乐、Windows 界面、广告、日文招牌与希腊罗马雕塑。它把资本主义的视觉残片减速、拉伸、加混响，既不完全是怀旧，也不完全是批判；那种“记得却从未经历”的疏离感，正是它的核心。",
  traits: ["粉、紫、青的霓虹渐变", "罗马雕像、棕榈与大理石", "Windows 95 式窗口与光标", "日文与英文错位排版", "低分辨率、扫描线与录像带噪点"],
  palette: ["#ff71ce", "#01cdfe", "#05ffa1", "#b967ff", "#1a1a2e"],
  artists: ["詹姆斯·费拉罗", "丹尼尔·洛帕廷", "麦克intosh Plus"],
  works: [
    { title: "《Far Side Virtual》", year: "2011" },
    { title: "《Floral Shoppe》", year: "2011" },
    { title: "《Eccojams Vol. 1》", year: "2010" }
  ],
  relations: [
    { target: "cyberpunk", type: "parallel" },
    { target: "post-internet", type: "parallel" },
    { target: "frutiger-aero", type: "parallel" },
    { target: "y2k", type: "origin" },
    { target: "glitch-art", type: "origin" },
    { target: "pixel-art", type: "origin" },
    { target: "retro-futurism", type: "parallel" },
  ],
  preview: { kind: "svg", recipe: "neon", seed: 2012, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Vaporwave", url: "https://www.britannica.com/art/vaporwave" },
    { label: "Wikipedia · Vaporwave", url: "https://en.wikipedia.org/wiki/Vaporwave" }
  ],
  keywords: ["蒸汽波", "vaporwave", "网络美学", "怀旧", "霓虹", "消费主义"],
  updated: "2026-11"
},
{
  id: "cyberpunk",
  name: { zh: "赛博朋克", en: "Cyberpunk", aliases: ["赛博朋克美学"] },
  category: "digital",
  period: { start: 1980, end: null, label: "1980 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "文学与电影 · 北美、日本",
  media: ["film", "digital", "graphic", "illustration"],
  themes: ["technology", "city", "politics", "body"],
  summary: "以霓虹、雨夜、义体与高密度城市，描绘高科技低生活的未来。",
  description: "赛博朋克从 1980 年代科幻文学与电影中成型：巨型企业、义体改造、虚拟现实与亚洲都市的霓虹招牌并存，技术高度发达而社会高度不平等。视觉上以雨夜、霓虹、屏幕、汉字/日文招牌与密集管线为标志，深刻影响游戏、动画与界面设计。",
  traits: ["霓虹/雨夜", "高密度城市", "义体/屏幕", "汉字/日文招牌", "高科技低生活"],
  palette: ["#ff2e88", "#00e5ff", "#7a5cff", "#0b0b1a", "#f5f2ff"],
  artists: ["威廉·吉布森", "雷德利·斯科特", "大友克洋"],
  works: [
    { title: "《银翼杀手》", year: "1982" },
    { title: "《神经漫游者》", year: "1984" },
    { title: "《阿基拉》", year: "1988" }
  ],
  relations: [
    { target: "vaporwave", type: "influence" },
    { target: "glitch-art", type: "parallel" },
    { target: "post-internet", type: "influence" },
    { target: "solarpunk", type: "influence" },
    { target: "retro-futurism", type: "origin" },
  ],
  preview: { kind: "svg", recipe: "neon", seed: 1984, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Cyberpunk", url: "https://www.britannica.com/art/cyberpunk" },
    { label: "Tate · Cyberpunk", url: "https://www.tate.org.uk/art/art-terms/c/cyberpunk" }
  ],
  keywords: ["赛博朋克", "cyberpunk", "霓虹", "义体", "未来城市"],
  updated: "2026-11"
},
{
  id: "solarpunk",
  name: { zh: "太阳朋克", en: "Solarpunk", aliases: ["太阳能朋克"] },
  category: "digital",
  period: { start: 2008, end: null, label: "2008 年—今", precision: "year" },
  regions: ["global"],
  origin: "互联网 · 全球",
  media: ["digital", "illustration", "architecture", "graphic"],
  themes: ["nature", "technology", "city", "politics"],
  summary: "以新艺术运动、绿色技术与社区自治，想象一个可持续的未来。",
  description: "太阳朋克是对赛博朋克反乌托邦的回应：未来不是雨夜与义体，而是植物覆盖的建筑、太阳能与风能、社区菜园与手工技术。视觉上吸收新艺术运动的曲线与装饰、工艺美术的手工感，以及明亮的绿、黄、蓝；它既是一种美学，也是一种政治想象。",
  traits: ["植物建筑与垂直绿化", "太阳能/风能", "新艺术曲线", "社区/手工", "明亮的绿黄蓝"],
  palette: ["#8fce6a", "#f2c14e", "#7ec8f0", "#3f6b5a", "#e8ddc8"],
  artists: ["Solarpunk 社群", "绿色城市插画师"],
  works: [
    { title: "《太阳朋克选集》", year: "2012" },
    { title: "绿色城市概念图", year: "2010s" }
  ],
  relations: [
    { target: "art-nouveau", type: "origin" },
    { target: "cyberpunk", type: "reaction" },
    { target: "frutiger-aero", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "organic", seed: 2015, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Solarpunk", url: "https://www.britannica.com/art/solarpunk" },
    { label: "Wikipedia · Solarpunk", url: "https://en.wikipedia.org/wiki/Solarpunk" }
  ],
  keywords: ["太阳朋克", "solarpunk", "绿色", "未来", "可持续"],
  updated: "2026-11"
},
{
  id: "pixel-art",
  name: { zh: "像素艺术", en: "Pixel Art", aliases: ["像素画", "8-bit 艺术"] },
  category: "digital",
  period: { start: 1980, end: null, label: "1980 年代—今", precision: "decade" },
  regions: ["global"],
  origin: "电子游戏 · 日本、欧美",
  media: ["digital", "illustration", "graphic"],
  themes: ["technology", "nature", "city", "identity"],
  summary: "以有限分辨率与调色板作画，让每个像素承担信息。",
  description: "像素艺术源自 8/16 位游戏机的硬件限制：低分辨率、有限色盘、逐像素绘制。艺术家用抖动、描边与色阶在极小画布上塑造形体，限制反而成为风格；今天它既用于独立游戏，也被时尚、界面与 NFT 重新调用。",
  traits: ["低分辨率", "有限色盘", "逐像素绘制", "抖动/描边", "8/16 位感"],
  palette: ["#1a1a2e", "#e94560", "#f2c14e", "#4f9d69", "#e8ddc8"],
  artists: ["小野浩", "早期游戏美术师"],
  works: [
    { title: "《太空侵略者》", year: "1978" },
    { title: "《超级马里奥》", year: "1985" },
    { title: "独立游戏像素画", year: "2010s" }
  ],
  relations: [
    { target: "op-art", type: "parallel" },
    { target: "vaporwave", type: "influence" },
    { target: "glitch-art", type: "parallel" }
  ],
  preview: { kind: "svg", recipe: "pixel", seed: 1985, caption: "程序生成样张 · 非历史原作" },
  sources: [
    { label: "Britannica · Pixel art", url: "https://www.britannica.com/art/pixel-art" },
    { label: "Tate · Digital art", url: "https://www.tate.org.uk/art/art-terms/d/digital-art" }
  ],
  keywords: ["像素", "pixel art", "游戏", "8-bit", "独立游戏"],
  updated: "2026-11"
},
{
  id: "retro-futurism",
  name: { zh: "复古未来主义", en: "Retro-Futurism", aliases: ["复古未来派"] },
  category: "digital",
  period: { start: 1970, end: null, label: "1970 年代至今", precision: "decade" },
  regions: ["global"],
  origin: "欧美 · 流行文化与设计",
  media: ["digital", "graphic", "film", "furniture"],
  themes: ["technology", "dream", "identity"],
  summary: "用过去的材料想象未来：铬、霓虹、流线型与原子时代的乐观。",
  description: "复古未来主义把“当时想象的未来”重新拿出来使用：1930 年代的流线型、1950 年代的原子图案与铬合金、1970 年代的太空计划配色。它在电影、游戏与界面设计中反复出现，用旧技术的美学包装新技术，既是怀旧，也是对“进步叙事”的再利用。",
  traits: ["流线型与铬合金质感", "霓虹与原子图案", "太空时代的配色", "旧技术外壳装新功能", "乐观的未来叙事"],
  palette: ["#3c5f7a", "#c8392b", "#c9a227", "#e8ddc8", "#1b1b1b"],
  artists: ["席德·米德", "理查德·泰勒", "Vintage 复兴设计师群"],
  works: [
    { title: "《银翼杀手》概念设计", year: "1982" },
    { title: "《辐射》系列视觉", year: "1997–" },
    { title: "《明日世界》插画", year: "1950s–60s" }
  ],
  relations: [
    { target: "futurism", type: "origin" },
    { target: "cyberpunk", type: "influence" },
    { target: "vaporwave", type: "parallel" },
    { target: "art-deco", type: "origin" }
  ],
  preview: { kind: "svg", recipe: "render3d", seed: 1970, caption: "程序生成样张 · 示意铬面与霓虹的复古未来质感" },
  sources: [
    { label: "Tate · Retro-futurism", url: "https://www.tate.org.uk/art/art-terms/r/retro-futurism" },
    { label: "Britannica · Science fiction film", url: "https://www.britannica.com/art/science-fiction-film" }
  ],
  keywords: ["复古未来", "铬", "霓虹", "太空时代", "retro-futurism"],
  updated: "2026-11"
}
);
