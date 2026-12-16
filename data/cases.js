/* 网站前端设计案例：国内外真实产品的界面设计分析
   每条：定位、代表色板、五个维度的设计拆解、可借鉴要点、关联的风格条目 id。

   诚实说明：
   - 色板是编辑对公开页面取样，非官方规范；网站会改版，观察会过时
   - 分析是编辑视角，不是公司官方设计说明
   - styleRefs 指向 data/styles 里真实存在的条目 id，用于把案例接回图谱 */

window.ART_ATLAS_CASES = [
  /* ==================== 国外 ==================== */
  {
    id: "stripe",
    name: "Stripe",
    company: "Stripe",
    region: "global",
    regionLabel: "国外",
    category: "developer",
    categoryLabel: "开发者工具",
    url: "stripe.com",
    tagline: "把支付这件枯燥的事，做成了开发者愿意截图收藏的官网。",
    palette: ["#635bff", "#0a2540", "#f6f9fc", "#ffffff", "#425466"],
    styleRefs: ["swiss-style", "minimalism"],
    design: {
      color: "强调紫 #635BFF 只交给交互点（按钮、链接、代码高亮），大面积留给白与浅蓝灰 #F6F9FC；深蓝 #0A2540 的暗色区块负责章节分隔，比任何边框都干净。",
      type: "现代无衬线，正文偏大、行高宽松；标签用小号大写配宽字距；数字与代码用等宽，先立住「工程可信度」。",
      layout: "12 栏宽栅格；文档区是左导航 + 主文 + 右侧示例三栏；章节之间用背景色块硬切，而不是留白过渡。",
      motion: "hero 渐变光晕缓慢流动、代码块逐行打出、悬停微光。动效几乎只出现在「解释产品能力」的位置，没有纯装饰动画。",
      signature: "流动的渐变网格 hero：用生成式光晕表达「基础设施」的抽象感，而不是放一张产品截图。"
    },
    lessons: [
      "把演示做成可玩的交互（实时代码、API 演示），比静态截图有说服力",
      "用深色区块做章节分隔，层次立现且不增加视觉噪音",
      "动效只在解释产品时出现，注意力才不会被消耗"
    ],
    note: "持续迭代的官网，近年多次改版；以上为截至 2024 年的公开版本观察。"
  },
  {
    id: "linear",
    name: "Linear",
    company: "Linear",
    region: "global",
    regionLabel: "国外",
    category: "productivity",
    categoryLabel: "效率工具",
    url: "linear.app",
    tagline: "产品即官网：把真实界面和快捷键摆出来，让人一眼知道它快。",
    palette: ["#5e6ad2", "#0f1011", "#1c1d20", "#f7f8f8", "#8a8f98"],
    styleRefs: ["glassmorphism", "minimalism"],
    design: {
      color: "近黑背景 + 唯一强调紫蓝 #5E6AD2；层级靠多个灰阶而不是多种颜色，深色里依然保证文字对比度。",
      type: "负字距的现代无衬线，字号偏小但对比度足；代码与快捷键用等宽，强化工具的精确感。",
      layout: "官网与产品界面几乎同构：侧栏、列表、属性面板，减少从营销页到产品的认知跳跃。",
      motion: "大量 200ms 级的微交互：卡片悬停、⌘K 命令面板展开、拖拽惯性；同一套缓动曲线贯穿全站。",
      signature: "「真实产品截图 + 快捷键标注」的组合，把性能感直接当成卖点展示。"
    },
    lessons: [
      "深色界面可以低对比，但文字必须过 AA —— 层级交给灰阶",
      "动效的一致（时长的缓动统一）比数量更重要",
      "敢展示真实界面，用户会自己得出「好用」的结论"
    ],
    note: "暗色产品美学代表；官方持续打磨动效细节。"
  },
  {
    id: "vercel",
    name: "Vercel",
    company: "Vercel",
    region: "global",
    regionLabel: "国外",
    category: "developer",
    categoryLabel: "开发者工具",
    url: "vercel.com",
    tagline: "黑与白，加上光和几何，就够高级了。",
    palette: ["#000000", "#ffffff", "#8c8c8c", "#fafafa", "#333333"],
    styleRefs: ["swiss-style", "web-brutalism"],
    design: {
      color: "几乎只用黑白灰，强调靠对比度而非色相；偶发的彩色基本来自用户部署的页面本身。",
      type: "自研 Geist 字族（一种系统感的现代无衬线）做标题与正文，等宽做代码；标题极粗，正文克制。",
      layout: "居中单栏为主，全幅渐变横幅与几何网格做背景；内容区块之间大量留白。",
      motion: "极简：主要是背景光线与渐变的缓慢变化，几乎没有装饰性动画。",
      signature: "三角 logo 延伸出的点线几何网格，把品牌图形变成可复用的背景系统。"
    },
    lessons: [
      "黑底上的「光」比堆颜色更显质感",
      "把品牌几何做成背景系统，比放 logo 更持久",
      "自研字体是长期品牌资产（但也意味着维护成本）"
    ],
    note: "Geist 字族与黑白配色是近年标志。"
  },
  {
    id: "apple",
    name: "Apple",
    company: "Apple",
    region: "global",
    regionLabel: "国外",
    category: "consumer",
    categoryLabel: "消费科技",
    url: "apple.com",
    tagline: "一个章节只讲一件事，剩下的交给大图与留白。",
    palette: ["#0071e3", "#1d1d1f", "#f5f5f7", "#ffffff", "#6e6e73"],
    styleRefs: ["apple-hig", "minimalism"],
    design: {
      color: "白底 / 浅灰 #F5F5F7 / 黑底三档；蓝色 #0071E3 只用于操作。页面主色其实来自产品本身。",
      type: "SF Pro 系统字族；标题极大且字距收紧，正文克制小；中英文都用系统字体保证渲染一致。",
      layout: "全幅滚动叙事：每个章节一个卖点，标题 + 一句话 + 一张图，绝不贪心。",
      motion: "滚动驱动的渐入、展开、视差；动效精准但不炫技，产品图从各个角度展开是固定套路。",
      signature: "产品的「舞台式」呈现：极致摄影 + 精确光影，界面退到几乎不存在。"
    },
    lessons: [
      "一个章节只讲一个卖点，用户才记得住",
      "大图、大留白、少文字，是最稳的高级感公式",
      "滚动叙事让用户「看到」而不是「读到」"
    ],
    note: "苹果官网随产品发布持续改版；滚动叙事与克制动效是其长期手法。"
  },
  {
    id: "airbnb",
    name: "Airbnb",
    company: "Airbnb",
    region: "global",
    regionLabel: "国外",
    category: "commerce",
    categoryLabel: "电商与交易",
    url: "airbnb.com",
    tagline: "界面退成白描边，让用户的照片和信任感当主角。",
    palette: ["#ff385c", "#222222", "#717171", "#ffffff", "#f7f7f7"],
    styleRefs: ["flat-design", "mid-century-modern"],
    design: {
      color: "白底 + 珊瑚红 #FF385C 只做主要操作与品牌记号；页面的主色其实是房源照片。",
      type: "圆润无衬线，字重克制；价格与评分用更粗的字重强调。",
      layout: "多列卡片网格，图片 4:3 或 16:9 带圆角；筛选条件与日期用胶囊按钮收在顶部。",
      motion: "柔和的悬停缩放与卡片微抬，不做夸张转场；动效服务于「想点」。",
      signature: "信任元素系统：评分星标、超赞房东徽章、真实照片 —— 设计直接服务于「让人敢下单」。"
    },
    lessons: [
      "让用户内容（照片）成为主色，界面只做白描边",
      "圆角 + 柔和阴影 = 亲和力，适合交易类产品",
      "信任信号要显著，但不能盖过商品本身"
    ],
    note: "房源详情与首页多次改版，白底 + 珊瑚红 + 大图网格是长期特征。"
  },
  {
    id: "figma",
    name: "Figma",
    company: "Figma",
    region: "global",
    regionLabel: "国外",
    category: "design",
    categoryLabel: "设计工具",
    url: "figma.com",
    tagline: "把「多人同时在线」做成看得见的动画。",
    palette: ["#f24e1e", "#a259ff", "#1abcfe", "#0acf83", "#ff7262"],
    styleRefs: ["bauhaus", "memphis"],
    design: {
      color: "品牌五色只出现在图标与插画里；工作界面本身是中性的深灰，让画布上的内容成为色彩来源。",
      type: "干净的无衬线，界面信息密度高；画布内用户内容与 UI 文本明确分层。",
      layout: "画布式布局，工具栏悬浮；官网大量使用真实 UI 截图与可交互演示。",
      motion: "协作者的光标移动、选区高亮、评论气泡 —— 动效本身就是产品演示的一部分。",
      signature: "多光标协作动画：几个彩色光标同时在画布上操作，一眼看懂「协作」是什么。"
    },
    lessons: [
      "动效可以是产品说明本身，而不只是装饰",
      "工具界面保持中性，用户的创作才该是主角",
      "实时协作要用视觉让「在场」可见"
    ],
    note: "官网与产品界面持续演进；协作光标是其标志性视觉。"
  },
  {
    id: "notion",
    name: "Notion",
    company: "Notion",
    region: "global",
    regionLabel: "国外",
    category: "productivity",
    categoryLabel: "效率工具",
    url: "notion.com",
    tagline: "界面隐形，让文字自己说服你。",
    palette: ["#000000", "#37352f", "#ffffff", "#f7f6f3", "#9b9a97"],
    styleRefs: ["swiss-style", "minimalism"],
    design: {
      color: "纸张白 / 米色 + 黑白灰；彩色只来自 emoji 与封面图。",
      type: "衬线正文（Lyon 等）+ 无衬线 UI 的经典搭配；代码用等宽。",
      layout: "文档流式布局，块（block）模型：每个段落都是可拖拽、可转换的积木。",
      motion: "极简，只有拖拽、hover 与菜单展开的必要反馈。",
      signature: "把「文档」做成可搭建的积木 —— 界面上几乎看不到 chrome，内容永远在前。"
    },
    lessons: [
      "内容型产品，界面越隐形越好",
      "衬线正文配无衬线 UI，是长文阅读的稳妥组合",
      "用排版服务写作，而不是用装饰"
    ],
    note: "近年加入了 AI 等新入口，但纸张感与块模型未变。"
  },
  {
    id: "github",
    name: "GitHub",
    company: "GitHub",
    region: "global",
    regionLabel: "国外",
    category: "developer",
    categoryLabel: "开发者工具",
    url: "github.com",
    tagline: "工具型产品的美感，来自信息清晰度。",
    palette: ["#0969da", "#24292f", "#ffffff", "#f6f8fa", "#57606a"],
    styleRefs: ["primer-design", "minimalism"],
    design: {
      color: "灰阶为主，蓝色 #0969DA 做链接与强调；深色模式是一等公民，从 2020 年起全站统一。",
      type: "系统字体 + 等宽代码字体；代码即内容，字距和行高都为浏览 diff 优化。",
      layout: "高密度信息：仓库页是多栏的仪表盘，表格与代码块是核心组件；信息层级清晰。",
      motion: "极少，只有必要的状态反馈与省力的过渡。",
      signature: "Primer 设计系统：把「代码审阅的清晰度」做成可复用的设计语言。"
    },
    lessons: [
      "深色模式要从一开始就设计，而不是事后补丁",
      "工具型产品靠信息层级取胜，不靠装饰",
      "代码字体与等宽排版是开发者产品的一部分"
    ],
    note: "Primer 是 GitHub 的官方设计系统，公开文档可查。"
  },

  /* ==================== 国内 ==================== */
  {
    id: "wechat",
    name: "微信",
    company: "腾讯",
    region: "cn",
    regionLabel: "国内",
    category: "consumer",
    categoryLabel: "消费产品",
    url: "weixin.qq.com",
    tagline: "用「不做」换来清晰：每加一个元素都要问为什么。",
    palette: ["#07c160", "#191919", "#f5f5f5", "#ffffff", "#888888"],
    styleRefs: ["flat-design", "minimalism"],
    design: {
      color: "品牌绿 #07C160 只用于操作反馈与选中态；大量灰白层级，颜色几乎不承担装饰职责。",
      type: "系统字体，字号偏大、行距舒适；中英文混排不追求花哨，但读起来稳。",
      layout: "列表式信息架构，一屏通常只做一件事；信息层级不超过两层，列表 + 详情。",
      motion: "克制，只有必要的转场与激活动效，几乎没有装饰性动画。",
      signature: "「不加外链、不加运营位」的克制：没有 banner，没有弹窗，没有花哨动效，把全部注意力留给内容与对话。"
    },
    lessons: [
      "克制是更高级的设计：每加一个元素都要有理由",
      "系统字体 + 合适字号，就能换来阅读舒适度",
      "信息层级越少，用户越不容易迷路"
    ],
    note: "桌面端与移动端持续迭代；克制的视觉语言是长期特征。"
  },
  {
    id: "alipay",
    name: "支付宝",
    company: "蚂蚁集团",
    region: "cn",
    regionLabel: "国内",
    category: "fintech",
    categoryLabel: "金融与支付",
    url: "alipay.com",
    tagline: "核心付款一步可达，其他功能围绕它排列。",
    palette: ["#1677ff", "#ffffff", "#f5f5f5", "#333333", "#999999"],
    styleRefs: ["flat-design", "ant-design"],
    design: {
      color: "支付宝蓝 #1677FF 作为品牌色与交互主色；白底 + 浅灰分区，金融场景里的稳定感。",
      type: "系统字体，数字使用等宽风格的清晰排版（金额、账单一眼可读）。",
      layout: "高密度卡片网格 + 金刚区（宫格入口）；核心付款路径放在最顶层，其它功能分层收纳。",
      motion: "适度，重点在支付成功等关键节点的反馈动效。",
      signature: "把「扫 / 付 / 收 / 卡包」做成四宫格核心区 —— 让最重要的动作永远在第一屏。"
    },
    lessons: [
      "核心任务必须一步可达，其余功能才能被原谅",
      "功能密度高时，用卡片分区代替分割线",
      "信任感来自稳定与一致，而不是装饰"
    ],
    note: "近年多次改版，颜色与宫格结构有调整；四宫格是长期特征。"
  },
  {
    id: "feishu",
    name: "飞书",
    company: "字节跳动",
    region: "cn",
    regionLabel: "国内",
    category: "productivity",
    categoryLabel: "办公协作",
    url: "feishu.cn",
    tagline: "把「他人在场」做成看得见的细节。",
    palette: ["#3370ff", "#1456f0", "#ffffff", "#f5f6f7", "#1f2329"],
    styleRefs: ["swiss-style", "fluent-design"],
    design: {
      color: "蓝 #3370FF 作为主色与交互色；中性灰做背景与分割，企业场景下的克制感。",
      type: "现代无衬线，中英文混排的字重与间距有明显打磨；文档正文阅读舒适。",
      layout: "文档 + 侧栏 + 协作者：没有厚重导航，内容与工具在同一层；聊天气泡与文档卡片统一圆角。",
      motion: "页面切换与评论气泡的过场流畅；协作光标与 @ 提示有细腻的反馈动效。",
      signature: "把协作状态可视化的细节：在线头像、光标位置、评论气泡、任务勾选，全都在同一套视觉语言里。"
    },
    lessons: [
      "协作产品要让「他人在场」可见",
      "中英文混排的字重、行高要单独对齐",
      "工具栏噪音越少，内容越突出"
    ],
    note: "飞书文档与 IM 界面持续迭代；蓝 + 中性灰是长期主色。"
  },
  {
    id: "bilibili",
    name: "哔哩哔哩",
    company: "哔哩哔哩",
    region: "cn",
    regionLabel: "国内",
    category: "content",
    categoryLabel: "内容社区",
    url: "bilibili.com",
    tagline: "把观众变成参与者：弹幕是一种交互设计。",
    palette: ["#fb7299", "#00aeec", "#ffffff", "#f1f2f3", "#18191c"],
    styleRefs: ["flat-design", "superflat"],
    design: {
      color: "粉 #FB7299 与蓝 #00AEEC 双色系统，高饱和但只做点缀；页面底色浅灰让视频封面跳出来。",
      type: "圆润友好的无衬线，标题活泼；数字与标签的信息层级清晰。",
      layout: "视频卡片网格，封面是第一视觉；双列瀑布流在首页与分区页之间衔接。",
      motion: "弹幕滚动、卡片悬停、点赞的三连动效 —— 动效用来制造社区气氛，但播放器内保持可控。",
      signature: "弹幕系统：弹幕字体的描边、速度与屏蔽设置，都是「可调节的参与感」。"
    },
    lessons: [
      "社区感来自「可见的他人」，不只是评论数量",
      "双色系统要分工明确：主色做品牌，辅助色做状态",
      "动效可以营造情绪，但必须给用户控制权"
    ],
    note: "首页与播放器多次改版；粉蓝双色与弹幕是长期识别。"
  },
  {
    id: "xiaohongshu",
    name: "小红书",
    company: "小红书",
    region: "cn",
    regionLabel: "国内",
    category: "content",
    categoryLabel: "内容社区",
    url: "xiaohongshu.com",
    tagline: "把「逛」做成核心体验：封面决定一切。",
    palette: ["#ff2442", "#ffffff", "#f5f5f5", "#333333", "#999999"],
    styleRefs: ["flat-design", "minimalism"],
    design: {
      color: "红 #FF2442 作为唯一强调色；白底与浅灰，视觉重心几乎全部让给封面图。",
      type: "简洁无衬线，标题醒目；正文克制成小字，让图片说话。",
      layout: "双列瀑布流，卡片高度随内容变化；封面比例丰富，形成错落的浏览节奏。",
      motion: "轻，重点是滑动的流畅度与点赞的即时反馈。",
      signature: "瀑布流 + 封面卡片：首页几乎看不到界面，只有一张接一张的笔记封面。"
    },
    lessons: [
      "瀑布流适合内容消费，但不适合任务操作",
      "封面的质量决定内容平台体验的上限",
      "点赞、收藏的反馈要即时且不打断浏览"
    ],
    note: "桌面端网页版近年上线，移动端是核心体验。"
  },
  {
    id: "netease-music",
    name: "网易云音乐",
    company: "网易",
    region: "cn",
    regionLabel: "国内",
    category: "content",
    categoryLabel: "音乐与内容",
    url: "music.163.com",
    tagline: "用黑胶和歌词把情绪做进界面。",
    palette: ["#c20c0c", "#1a1a1a", "#ffffff", "#333333", "#f5f5f5"],
    styleRefs: ["flat-design", "minimalism"],
    design: {
      color: "红 #C20C0C + 黑 / 深灰，暗色氛围；红只在播放控制与品牌位置出现。",
      type: "无衬线 UI + 歌词大字；播放页的歌词排版像字幕，行高宽松。",
      layout: "播放器为核心：黑胶唱片 / 专辑封面居中，歌词与评论区环绕；桌面向「沉浸播放页」倾斜。",
      motion: "黑胶唱片旋转、歌词逐行滚动、播放页的模糊背景流动 —— 情绪化的动效。",
      signature: "黑胶唱片式的播放视觉 + 评论区社区：把「听歌」变成「一起听」的仪式。"
    },
    lessons: [
      "暗色界面天然适合氛围型产品",
      "情绪价值可以成为产品的护城河",
      "歌词是内容，也该按内容来排版"
    ],
    note: "播放页与桌面客户端持续改版；红黑配色与黑胶视觉是长期特征。"
  },
  {
    id: "ant-design",
    name: "Ant Design",
    company: "蚂蚁集团",
    region: "cn",
    regionLabel: "国内",
    category: "system",
    categoryLabel: "设计系统",
    url: "ant.design",
    tagline: "设计系统最重要的不是好看，是确定。",
    palette: ["#1677ff", "#f5f5f5", "#ffffff", "#1f1f1f", "#8c8c8c"],
    styleRefs: ["ant-design", "swiss-style"],
    design: {
      color: "主色蓝 #1677FF，语义色（成功 / 警告 / 错误）成体系；中性灰阶承担绝大部分界面。",
      type: "中文优先的排版：14px 正文、12px 辅助的字号阶梯，行高为中文阅读优化。",
      layout: "栅格系统 + 组件规范；表单、表格、反馈三大类组件定义中后台界面的标准动作。",
      motion: "克制，只做状态反馈（加载、展开、提示）；动效参数写进规范。",
      signature: "「确定性」：组件在什么状态下长什么样、怎么交互，都有明确文档 —— 可预期本身就是体验。"
    },
    lessons: [
      "设计系统的核心是「可预期」，一致性优先于个性",
      "中文排版需要单独的字号与行高阶梯",
      "规范要能直接跑（组件与文档一体）"
    ],
    note: "ant.design 公开发布的设计系统；版本持续迭代（v4 → v5 视觉有变化）。"
  },
  {
    id: "tdesign",
    name: "TDesign",
    company: "腾讯",
    region: "cn",
    regionLabel: "国内",
    category: "system",
    categoryLabel: "设计系统",
    url: "tdesign.tencent.com",
    tagline: "一套规范同时照顾桌面、移动与小程序的跨端一致性。",
    palette: ["#0052d9", "#f5f5f5", "#ffffff", "#1d1d1d", "#8c8c8c"],
    styleRefs: ["tdesign", "swiss-style"],
    design: {
      color: "主色蓝 #0052D9，中性灰阶；深浅两套主题从同一套变量派生。",
      type: "中性现代的无衬线，中英文混排；字号与圆角都留出可配置的空间。",
      layout: "覆盖桌面 / 移动 / 小程序的多端组件；官网用真实组件演示而不是效果图。",
      motion: "克制，以状态反馈为主；动效参数随主题配置。",
      signature: "多端一致性：同一套设计语言在 PC、移动端与小程序里保持可识别的同一张脸。"
    },
    lessons: [
      "跨端一致性是设计系统的硬任务",
      "中性风格让业务可以长出个性",
      "规范要配工具（Figma 组件库 + 代码）才落地"
    ],
    note: "腾讯开源的跨端设计系统；官网持续更新。"
  }
];
