export type Locale = "en" | "zh" | "zh-hant";

export const LOCALES: Locale[] = ["en", "zh", "zh-hant"];

export const LOCALE_PATH: Record<Locale, string> = {
  en: "/",
  zh: "/zh",
  "zh-hant": "/zh-hant",
};

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "EN",
  zh: "简体",
  "zh-hant": "繁體",
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: "en",
  zh: "zh-Hans",
  "zh-hant": "zh-Hant",
};

export type TourItem = {
  id: string;
  community: string;
  title: string;
  desc: string;
  href: string;
};

export type Content = {
  title: string;
  description: string;
  ogLocale: string;
  brandAria: string;
  nav: {
    home: string;
    homeSearch: string;
    buyers: string;
    sellers: string;
    testimonials: string;
    videos: string;
    contact: string;
    label: string;
    open: string;
    close: string;
    cta: string;
    language: string;
  };
  search: {
    h1: string;
    ariaLabel: string;
    city: string;
    cityAria: string;
    min: string;
    minAria: string;
    max: string;
    maxAria: string;
    beds: string;
    bedsAria: string;
    baths: string;
    bathsAria: string;
    submit: string;
    submitZillow: string;
    priceError: string;
    inviteLead: string;
    inviteLink: string;
    inviteTail: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    intro: string;
    primary: string;
    secondary: string;
    notes: [string, string];
    photoAlt: string;
    caption: string;
    badge: string;
  };
  stats: { items: { value: string; label: string }[]; note: string; aria: string };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: { kicker: string; title: string; text: string; link?: string }[];
  };
  communities: {
    eyebrow: string;
    title: string;
    before: string;
    after: string;
    onZillow: string;
    cta: string;
    listAria: string;
    all: string;
  };
  tours: {
    eyebrow: string;
    title: string;
    text: string;
    channel: string;
    searchTitle: string;
    searchSub: string;
    field: string;
    allCommunities: string;
    selectAria: string;
    find: string;
    statusAll: string;
    statusSome: string;
    statusOne: string;
    statusNone: string;
    emptyTitle: string;
    emptyText: string;
    emptyCta: string;
    items: TourItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    note: string;
    link: string;
    photoAlt: string;
  };
  sales: { eyebrow: string; title: string; text: string; cta: string };
  reviews: {
    eyebrow: string;
    title: string;
    text: string;
    cards: { quote: string; label: string }[];
    link: string;
  };
  contact: { eyebrow: string; title: string; text: string; email: string };
  footer: {
    youtube: string;
    rights: string;
    dre: string;
    equalHousing: string;
    draft: string;
  };
};

const tourLinks = {
  danville: "https://youtu.be/3E7tR8pV06E?si=aVbLEh6Kwpi-rqT9",
  sanRamon: "https://youtu.be/a9QlI9W_3_o?si=w9aQ7PEoyVf7cPt4",
  dublin: "https://youtu.be/YesCA3SbKvg?si=Hm_obMv4ulB0caL2",
};

const dre =
  "TopSky Realty Bay Area, CA DRE# 02410586 · Jean Zhu, CA DRE# 01884244";

const en: Content = {
  title: "Jean Zhu | TopSky Realty Bay Area | Pleasanton, CA",
  description:
    "Meet Jean Zhu, team lead at TopSky Realty Bay Area in Pleasanton. Explore her team's recent sales, client reviews, and East Bay service areas.",
  ogLocale: "en_US",
  brandAria: "Jean Zhu, home",
  nav: {
    home: "Home",
    homeSearch: "Home Search",
    buyers: "Buyers",
    sellers: "Sellers",
    testimonials: "Testimonials",
    videos: "Videos",
    contact: "Contact",
    label: "Main navigation",
    open: "Open navigation",
    close: "Close navigation",
    cta: "Let's talk",
    language: "Language",
  },
  search: {
    h1: "Find Your Dream Home",
    ariaLabel: "Home Search",
    city: "Enter a city, e.g. San Ramon",
    cityAria: "City",
    min: "Min Price",
    minAria: "Minimum price in dollars",
    max: "Max Price",
    maxAria: "Maximum price in dollars",
    beds: "Beds",
    bedsAria: "Minimum bedrooms",
    baths: "Baths",
    bathsAria: "Minimum bathrooms",
    submit: "Search",
    submitZillow: "Search Zillow ↗",
    priceError: "Maximum price must be at least the minimum price.",
    inviteLead: "See a home you like? ",
    inviteLink: "Text Jean at (925) 800-9999",
    inviteTail: " for a private tour.",
  },
  hero: {
    eyebrow: "REALTOR® · Pleasanton, CA",
    role: "Tri-Valley Real Estate Broker & Listing Specialist",
    intro:
      "I help homeowners sell in San Ramon, Dublin, Pleasanton, Danville, and Livermore. From deciding what to update before listing to pricing, marketing, and negotiating offers, I’ll help you build a plan around your home, your budget, and your timeline. I work with clients in English and Mandarin Chinese.",
    primary: "Schedule a Seller Consultation",
    secondary: "Meet Jean",
    notes: ["16 years of experience", "English & Mandarin"],
    photoAlt: "Jean Zhu, Pleasanton real estate agent",
    caption: "Team lead · TopSky Realty Bay Area",
    badge: "Research. Care. Clear guidance.",
  },
  stats: {
    aria: "Jean Zhu Team Zillow profile highlights",
    items: [
      { value: "5.0 ★", label: "138 team reviews" },
      { value: "30", label: "team sales in the last 12 months" },
      { value: "213", label: "total team sales" },
      { value: "$1.5M", label: "average sale price · range $250K–$3M" },
    ],
    note: "Zillow profile figures checked December 2026. Sales and review counts represent the full Jean Zhu Team.",
  },
  services: {
    eyebrow: "BUYERS · SELLERS · INVESTORS",
    title: "Experienced guidance at every stage.",
    intro:
      "Jean's Zillow profile highlights buyer and listing representation, first-time homebuyers, investment properties, and rentals.",
    cards: [
      {
        kicker: "01 / BUYERS",
        title: "Buy with a clear plan",
        text: "Market research and attentive guidance for first-time and experienced homebuyers.",
      },
      {
        kicker: "02 / SELLERS",
        title: "Prepare for a successful sale",
        text: "Interior design advice, staging, photography, video, and coordinated marketing.",
      },
      {
        kicker: "03 / INVEST",
        title: "Explore investment properties",
        text: "Jean's listed specialties include investment properties and rental homes.",
        link: "Ask Jean a question",
      },
      {
        kicker: "04 / PREPARE",
        title: "Make your listing stand out",
        text: "Thoughtful staging and presentation help buyers see a property's potential.",
      },
    ],
  },
  communities: {
    eyebrow: "ROOTED IN THE EAST BAY",
    title: "Rooted in the East Bay.",
    before: "Choose a city to search homes",
    after: " with your price, bedroom and bathroom filters.",
    onZillow: " on Zillow",
    cta: "Explore home tours",
    listAria: "Search homes by city",
    all: "View all home tours",
  },
  tours: {
    eyebrow: "STEP INSIDE",
    title: "Home tours with Jean.",
    text: "Take a closer look at homes and neighborhoods around the East Bay.",
    channel: "Visit Jean's channel",
    searchTitle: "Explore home tours",
    searchSub: "Choose a featured community",
    field: "COMMUNITY",
    allCommunities: "All East Bay communities",
    selectAria: "Choose a community",
    find: "Find home tours",
    statusAll: "Showing all {n} home tours.",
    statusSome: "Showing {n} home tours in {c}.",
    statusOne: "Showing 1 home tour in {c}.",
    statusNone: "No home tours are currently featured for {c}.",
    emptyTitle: "More local tours are on the way.",
    emptyText: "Ask Jean about homes and neighborhoods in this community.",
    emptyCta: "Get in touch",
    items: [
      {
        id: "3E7tR8pV06E",
        community: "Danville",
        title: "103 Margone Ct, Danville",
        desc: "Single-story home in Hidden Valley",
        href: tourLinks.danville,
      },
      {
        id: "a9QlI9W_3_o",
        community: "San Ramon",
        title: "3582 Cinnamon Ridge Rd, San Ramon",
        desc: "Updated Toll Brothers home with 4 bedrooms and 4 bathrooms",
        href: tourLinks.sanRamon,
      },
      {
        id: "YesCA3SbKvg",
        community: "Dublin",
        title: "A home in Dublin Ranch",
        desc: "Updated 4-bedroom corner-lot home near schools",
        href: tourLinks.dublin,
      },
    ],
  },
  about: {
    eyebrow: "MEET THE TEAM LEAD",
    title: "Research-led. Detail-focused. Client-first.",
    paragraphs: [
      "I’m Jean Zhu, a California real estate broker and the Managing Broker and Team Leader at TopSky Realty Bay Area Inc., based in Pleasanton. I’ve worked full-time in real estate since 2014, with a focus on representing home sellers across the Tri-Valley, including San Ramon, Dublin, Pleasanton, Danville, and Livermore.",
      "The first question I help sellers answer is what’s worth doing before they list, and what they can skip. I look at recent sales and competing listings, recommend updates that make sense for the home and budget, and coordinate staging, professional photography, and video marketing. Once offers come in, I help sellers compare the full terms, not just the price, so they can choose the offer that fits their priorities.",
      "I also represent buyers and investors in the East Bay. Before real estate, I worked in product management at a Fortune 500 technology company in Silicon Valley. That experience, along with my MBA, still shapes how I work: research the details, explain the tradeoffs clearly, and negotiate with my client’s goals in mind. I’m fluent in English and Mandarin Chinese, and my clients can work with me in either language throughout the transaction.",
      "I’m a recipient of the Bay East Association of REALTORS® Pinnacle Award. The Jean Zhu Team has a 5.0-star rating on Zillow, based on 138 team reviews as of December 2026. Through TopSky’s multistate network, I can also connect clients with local real estate professionals outside the Bay Area.",
    ],
    note: "TEAM LEAD · TOPSKY REALTY BAY AREA",
    link: "Jean's Zillow profile",
    photoAlt: "Jean Zhu, team lead at TopSky Realty Bay Area",
  },
  sales: {
    eyebrow: "RECENT TEAM TRANSACTIONS",
    title: "Recent sales with the Jean Zhu Team.",
    text: "View the team's transaction history on Zillow.",
    cta: "View Zillow profile",
  },
  reviews: {
    eyebrow: "138 TEAM REVIEWS · 5.0 STARS ON ZILLOW",
    title: "What clients value.",
    text: "Zillow review themes emphasize expertise, care, and dependable communication throughout a move.",
    cards: [
      {
        quote:
          "Clients frequently highlight Jean's market knowledge, thorough preparation, and attention to detail.",
        label: "Market expertise",
      },
      {
        quote:
          "Buyers and sellers value responsive, attentive support and clear communication from start to finish.",
        label: "Client care",
      },
      {
        quote:
          "Reviews recognize thoughtful negotiation and steady coordination through complex transactions.",
        label: "Negotiation & follow-through",
      },
    ],
    link: "Read all 138 team reviews on Zillow",
  },
  contact: {
    eyebrow: "CONTACT JEAN ZHU TEAM",
    title: "Let's plan your next move.",
    text: "Talk with Jean and her team about buying, selling, investing, or renting in the East Bay.",
    email: "Email Jean",
  },
  footer: {
    youtube: "YouTube",
    rights: "© Jean Zhu. All rights reserved.",
    dre,
    equalHousing: "Equal Housing Opportunity.",
    draft: "Design draft — not the live site.",
  },
};

const zh: Content = {
  title: "Jean Zhu | 东湾三谷房产买卖 | TopSky Realty Bay Area",
  description:
    "认识 TopSky Realty Bay Area 团队负责人 Jean Zhu，了解东湾三谷地区的房源、近期成交和客户评价，预约中英文看房或售房咨询。",
  ogLocale: "zh_CN",
  brandAria: "Jean Zhu，返回首页",
  nav: {
    home: "首页",
    homeSearch: "房源搜索",
    buyers: "买家",
    sellers: "卖家",
    testimonials: "客户评价",
    videos: "视频看房",
    contact: "联系我",
    label: "主导航",
    open: "打开导航",
    close: "关闭导航",
    cta: "联系我",
    language: "语言",
  },
  search: {
    h1: "此心安处是吾家",
    ariaLabel: "房源搜索",
    city: "输入英文城市名，如 San Ramon",
    cityAria: "城市",
    min: "最低价（美元）",
    minAria: "最低价格（美元）",
    max: "最高价（美元）",
    maxAria: "最高价格（美元）",
    beds: "卧室",
    bedsAria: "最少卧室数",
    baths: "卫浴",
    bathsAria: "最少卫浴数",
    submit: "搜索房源",
    submitZillow: "在 Zillow 搜索 ↗",
    priceError: "最高价不能低于最低价。",
    inviteLead: "看中房子了？预约单独看房，请",
    inviteLink: "发短信给 Jean (925) 800-9999",
    inviteTail: "",
  },
  hero: {
    eyebrow: "REALTOR® · 加州 Pleasanton",
    role: "东湾三谷房产经纪，专注售房代理",
    intro:
      "我帮助 San Ramon、Dublin、Pleasanton、Danville 和 Livermore 的屋主出售房产。从上市前的翻新取舍，到定价、推广和谈判，我会根据您的房屋情况、预算和时间安排，和您一起制定售房计划。您可以全程用普通话或英语与我沟通。",
    primary: "预约售房咨询",
    secondary: "认识 Jean",
    notes: ["16 年从业经验", "英语及普通话服务"],
    photoAlt: "Pleasanton 房产经纪 Jean Zhu",
    caption: "团队负责人 · TopSky Realty Bay Area",
    badge: "细致调研，悉心指导",
  },
  stats: {
    aria: "Jean Zhu 团队的 Zillow 数据",
    items: [
      { value: "5.0 ★", label: "团队收到 138 条评价" },
      { value: "30", label: "团队过去 12 个月成交套数" },
      { value: "213", label: "团队累计成交套数" },
      { value: "150 万美元", label: "平均成交价 · 成交区间为 25 万至 300 万美元" },
    ],
    note: "数据来自 2026 年 12 月核对的 Zillow 主页。成交量和评价数均为 Jean Zhu 团队的合计数据。",
  },
  services: {
    eyebrow: "买房 · 卖房 · 投资",
    title: "房产交易的每一步，都有人帮您把关",
    intro: "Jean 的服务涵盖买卖双方代理、首次购房指导、房产投资及租赁。",
    cards: [
      {
        kicker: "01 / 买房",
        title: "制定购房计划",
        text: "无论是第一次买房还是换房，我都会结合市场行情，陪您筛选合适的房源。",
      },
      {
        kicker: "02 / 卖房",
        title: "为顺利出售做好准备",
        text: "从室内设计建议、布置样板间到专业摄影、视频拍摄和推广，我会全程协调。",
      },
      {
        kicker: "03 / 投资",
        title: "寻找投资房",
        text: "Jean 也为有意购买投资房或出租房的客户提供服务。",
        link: "向 Jean 咨询",
      },
      {
        kicker: "04 / 上市准备",
        title: "让房子的亮点一目了然",
        text: "精心布置房间，帮助买家想象入住后的生活。",
      },
    ],
  },
  communities: {
    eyebrow: "东湾社区",
    title: "想在哪座城市安家？",
    before: "选择城市后，即可",
    after: "按上方设定的预算、卧室和卫浴数量搜索房源。",
    onZillow: "在 Zillow 上",
    cta: "观看看房视频",
    listAria: "按城市搜索房源",
    all: "查看全部看房视频",
  },
  tours: {
    eyebrow: "实地探访",
    title: "跟 Jean 一起看房",
    text: "走进东湾各地的住宅，了解周边社区。",
    channel: "前往 Jean 的 YouTube 频道",
    searchTitle: "观看看房视频",
    searchSub: "选择感兴趣的社区",
    field: "社区",
    allCommunities: "东湾全部社区",
    selectAria: "选择社区",
    find: "查找看房视频",
    statusAll: "共 {n} 个看房视频。",
    statusSome: "{c} 有 {n} 个看房视频。",
    statusOne: "{c} 有 1 个看房视频。",
    statusNone: "{c} 暂无看房视频。",
    emptyTitle: "更多社区看房视频正在筹备中",
    emptyText: "欢迎向 Jean 咨询这里的房源和周边环境。",
    emptyCta: "联系 Jean",
    items: [
      {
        id: "3E7tR8pV06E",
        community: "Danville",
        title: "103 Margone Ct, Danville",
        desc: "Hidden Valley 单层住宅",
        href: tourLinks.danville,
      },
      {
        id: "a9QlI9W_3_o",
        community: "San Ramon",
        title: "3582 Cinnamon Ridge Rd, San Ramon",
        desc: "Toll Brothers 四房四卫住宅，已翻新",
        href: tourLinks.sanRamon,
      },
      {
        id: "YesCA3SbKvg",
        community: "Dublin",
        title: "Dublin Ranch 住宅",
        desc: "邻近学校的四房住宅，位于街角，已翻新",
        href: tourLinks.dublin,
      },
    ],
  },
  about: {
    eyebrow: "认识团队负责人",
    title: "做足功课，关注细节，把您的需求放在首位",
    paragraphs: [
      "我是 Jean Zhu，加州持牌房地产经纪人，在 Pleasanton 的 TopSky Realty Bay Area Inc. 担任经纪业务主管及团队负责人。自 2014 年起，我全职从事房地产工作，主要代理东湾三谷地区的屋主卖房，服务范围包括 San Ramon、Dublin、Pleasanton、Danville 和 Livermore。",
      "卖房前，哪些地方值得花钱改善，哪些可以省下来？这是我首先帮屋主理清的问题。我会参考近期成交记录和市场上类似的在售房源，结合房屋状况和预算提出建议，再协调房屋布置、专业摄影及视频推广。收到报价后，我会陪您逐项比较价格和其他交易条款，选出最符合您需求的方案。",
      "我也为东湾的买家和投资者提供代理服务。进入房地产行业前，我曾在硅谷一家《财富》美国 500 强科技公司从事产品管理工作。这段经验和攻读 MBA 的经历，养成了我深入调研、讲清利弊、围绕客户目标谈判的习惯。交易全程，您都可以选择用英语或普通话和我沟通。",
      "我曾获东湾房地产经纪人协会（Bay East Association of REALTORS®）颁发的 Pinnacle Award。截至 2026 年 12 月，Jean Zhu 团队在 Zillow 上共收到 138 条评价，评分为 5.0 星。如果您在湾区以外有房产需求，我也可以通过 TopSky 跨州服务网络，为您介绍当地的房产专业人士。",
    ],
    note: "团队负责人 · TOPSKY REALTY BAY AREA",
    link: "查看 Jean 的 Zillow 主页",
    photoAlt: "TopSky Realty Bay Area 团队负责人 Jean Zhu",
  },
  sales: {
    eyebrow: "团队成交记录",
    title: "Jean Zhu 团队近期成交",
    text: "在 Zillow 查看团队过往的房产交易记录。",
    cta: "查看 Zillow 主页",
  },
  reviews: {
    eyebrow: "Zillow 团队评分 5.0 星 · 138 条评价",
    title: "客户最看重什么？",
    text: "在 Zillow 的评价中，客户常常提到我们的专业经验、细心服务和及时沟通。",
    cards: [
      { quote: "客户常提到 Jean 熟悉市场，准备充分，也很注重细节。", label: "熟悉市场" },
      {
        quote: "买家和卖家都很看重 Jean 的及时回应，以及从头到尾清晰、耐心的沟通。",
        label: "用心服务",
      },
      {
        quote: "遇到复杂交易时，Jean 在谈判中考虑周全，也能协调各方推进交易。",
        label: "谈判与跟进",
      },
    ],
    link: "在 Zillow 阅读全部 138 条团队评价",
  },
  contact: {
    eyebrow: "联系 Jean Zhu 团队",
    title: "聊聊您的下一步计划",
    text: "无论您想在东湾买房、卖房、投资还是租房，都欢迎联系 Jean 和她的团队。",
    email: "给 Jean 发邮件",
  },
  footer: {
    youtube: "YouTube",
    rights: "© Jean Zhu. 版权所有。",
    dre,
    equalHousing: "平等住房机会（Equal Housing Opportunity）。",
    draft: "设计草稿，并非正式网站。",
  },
};

const zhHant: Content = {
  title: "Jean Zhu | 東灣三谷房產買賣 | TopSky Realty Bay Area",
  description:
    "認識 TopSky Realty Bay Area 團隊負責人 Jean Zhu，瞭解東灣三谷地區的房源、近期成交和客戶評價，預約中英文看屋或售屋諮詢。",
  ogLocale: "zh_TW",
  brandAria: "Jean Zhu，返回首頁",
  nav: {
    home: "首頁",
    homeSearch: "房源搜尋",
    buyers: "買家",
    sellers: "賣家",
    testimonials: "客戶評價",
    videos: "影音看屋",
    contact: "聯絡我",
    label: "主選單",
    open: "開啟選單",
    close: "關閉選單",
    cta: "聯絡我",
    language: "語言",
  },
  search: {
    h1: "此心安處是吾家",
    ariaLabel: "房源搜尋",
    city: "輸入英文城市名，如 San Ramon",
    cityAria: "城市",
    min: "最低價（美元）",
    minAria: "最低價格（美元）",
    max: "最高價（美元）",
    maxAria: "最高價格（美元）",
    beds: "臥室",
    bedsAria: "最少臥室數",
    baths: "衛浴",
    bathsAria: "最少衛浴數",
    submit: "搜尋房源",
    submitZillow: "在 Zillow 搜尋 ↗",
    priceError: "最高價不能低於最低價。",
    inviteLead: "喜歡這間房子？預約專人帶看，請",
    inviteLink: "傳簡訊給 Jean (925) 800-9999",
    inviteTail: "",
  },
  hero: {
    eyebrow: "REALTOR® · 加州 Pleasanton",
    role: "東灣三谷房產經紀，專精房屋銷售",
    intro:
      "我幫助 San Ramon、Dublin、Pleasanton、Danville 和 Livermore 的屋主出賣房產。從上市前的翻新取捨，到定價、推廣和談判，我會根據您的房屋狀況、預算和時間安排，和您一起擬定售屋計畫。您可以全程用國語或英語與我溝通。",
    primary: "預約售屋諮詢",
    secondary: "認識 Jean",
    notes: ["16 年從業經驗", "英語及國語服務"],
    photoAlt: "Pleasanton 房產經紀 Jean Zhu",
    caption: "團隊負責人 · TopSky Realty Bay Area",
    badge: "細緻調研，悉心指導",
  },
  stats: {
    aria: "Jean Zhu 團隊的 Zillow 資料",
    items: [
      { value: "5.0 ★", label: "團隊收到 138 則評價" },
      { value: "30", label: "團隊過去 12 個月成交件數" },
      { value: "213", label: "團隊累計成交件數" },
      { value: "150 萬美元", label: "平均成交價 · 成交區間為 25 萬至 300 萬美元" },
    ],
    note: "資料來自 2026 年 12 月核對的 Zillow 個人頁面。成交量和評價數均為 Jean Zhu 團隊的合計資料。",
  },
  services: {
    eyebrow: "買房 · 賣房 · 投資",
    title: "房產交易的每一步，都有人幫您把關",
    intro: "Jean 的服務涵蓋買方與賣方代理、首次購屋指導、房產投資及租賃。",
    cards: [
      {
        kicker: "01 / 買房",
        title: "擬定購屋計畫",
        text: "無論是第一次買房還是換房，我都會結合市場行情，陪您篩選合適的房源。",
      },
      {
        kicker: "02 / 賣房",
        title: "為順利出售做好準備",
        text: "從室內設計建議、居家佈置到專業攝影、影片拍攝和推廣，我會全程協調。",
      },
      {
        kicker: "03 / 投資",
        title: "尋找投資房",
        text: "Jean 也為有意購買投資房或出租房的客戶提供服務。",
        link: "向 Jean 諮詢",
      },
      {
        kicker: "04 / 上市準備",
        title: "讓房子的亮點一目了然",
        text: "精心佈置房間，幫助買家想像入住後的生活。",
      },
    ],
  },
  communities: {
    eyebrow: "東灣社區",
    title: "想在哪座城市安家？",
    before: "選擇城市後，即可",
    after: "按上方設定的預算、臥室和衛浴數量搜尋房源。",
    onZillow: "在 Zillow 上",
    cta: "看屋影片",
    listAria: "按城市搜尋房源",
    all: "查看全部看屋影片",
  },
  tours: {
    eyebrow: "實地探訪",
    title: "跟 Jean 一起看屋",
    text: "走進東灣各地的住宅，瞭解周邊社區。",
    channel: "前往 Jean 的 YouTube 頻道",
    searchTitle: "看屋影片",
    searchSub: "選擇感興趣的社區",
    field: "社區",
    allCommunities: "東灣全部社區",
    selectAria: "選擇社區",
    find: "尋找看屋影片",
    statusAll: "共 {n} 部看屋影片。",
    statusSome: "{c} 有 {n} 部看屋影片。",
    statusOne: "{c} 有 1 部看屋影片。",
    statusNone: "{c} 暫無看屋影片。",
    emptyTitle: "更多社區看屋影片正在籌備中",
    emptyText: "歡迎向 Jean 諮詢這裡的房源和周邊環境。",
    emptyCta: "聯絡 Jean",
    items: [
      {
        id: "3E7tR8pV06E",
        community: "Danville",
        title: "103 Margone Ct, Danville",
        desc: "Hidden Valley 單層住宅",
        href: tourLinks.danville,
      },
      {
        id: "a9QlI9W_3_o",
        community: "San Ramon",
        title: "3582 Cinnamon Ridge Rd, San Ramon",
        desc: "Toll Brothers 四房四衛住宅，已翻新",
        href: tourLinks.sanRamon,
      },
      {
        id: "YesCA3SbKvg",
        community: "Dublin",
        title: "Dublin Ranch 住宅",
        desc: "鄰近學校的四房住宅，位於街角，已翻新",
        href: tourLinks.dublin,
      },
    ],
  },
  about: {
    eyebrow: "認識團隊負責人",
    title: "做足功課，關注細節，把您的需求放在首位",
    paragraphs: [
      "我是 Jean Zhu，加州持牌房地產經紀人，在 Pleasanton 的 TopSky Realty Bay Area Inc. 擔任經紀業務主管及團隊負責人。自 2014 年起，我全職從事房地產工作，主要代理東灣三谷地區的屋主賣房，服務範圍包括 San Ramon、Dublin、Pleasanton、Danville 和 Livermore。",
      "賣房前，哪些地方值得花錢改善，哪些可以省下來？這是我首先幫屋主理清的問題。我會參考近期成交紀錄和市場上同類型的待售房屋，結合房屋狀況和預算提出建議，再協調房屋佈置、專業攝影及影片推廣。收到報價後，我會陪您逐項比較價格和其他交易條款，選出最符合您需求的方案。",
      "我也為東灣的買家和投資者提供代理服務。進入房地產行業前，我曾在矽谷一家《財富》美國 500 強科技公司從事產品管理工作。這段經驗和攻讀 MBA 的經歷，養成了我深入研究、講清利弊、圍繞客戶目標談判的習慣。交易全程，您都可以選擇用英語或國語和我溝通。",
      "我曾獲東灣房地產經紀人協會（Bay East Association of REALTORS®）頒發的 Pinnacle Award。截至 2026 年 12 月，Jean Zhu 團隊在 Zillow 上共收到 138 則評價，評分為 5.0 星。如果您在灣區以外有房產需求，我也可以透過 TopSky 跨州服務網路，為您介紹當地的房產專業人士。",
    ],
    note: "團隊負責人 · TOPSKY REALTY BAY AREA",
    link: "查看 Jean 的 Zillow 個人頁面",
    photoAlt: "TopSky Realty Bay Area 團隊負責人 Jean Zhu",
  },
  sales: {
    eyebrow: "團隊成交紀錄",
    title: "Jean Zhu 團隊近期成交",
    text: "在 Zillow 查看團隊過往的房產交易紀錄。",
    cta: "查看 Zillow 個人頁面",
  },
  reviews: {
    eyebrow: "Zillow 團隊評分 5.0 星 · 138 則評價",
    title: "客戶最看重什麼？",
    text: "在 Zillow 的評價中，客戶常常提到我們的專業經驗、細心服務和及時溝通。",
    cards: [
      { quote: "客戶常提到 Jean 熟悉市場，準備充分，也很注重細節。", label: "熟悉市場" },
      {
        quote: "買家和賣家都很看重 Jean 的及時回應，以及從頭到尾清晰、耐心的溝通。",
        label: "用心服務",
      },
      {
        quote: "遇到複雜交易時，Jean 在談判中考慮周全，也能協調各方推進交易。",
        label: "談判與跟進",
      },
    ],
    link: "在 Zillow 閱讀全部 138 則團隊評價",
  },
  contact: {
    eyebrow: "聯絡 Jean Zhu 團隊",
    title: "聊聊您的下一步計畫",
    text: "無論您想在東灣買房、賣房、投資還是租房，都歡迎聯絡 Jean 和她的團隊。",
    email: "寄電子郵件給 Jean",
  },
  footer: {
    youtube: "YouTube",
    rights: "© Jean Zhu. 版權所有。",
    dre,
    equalHousing: "平等住房機會（Equal Housing Opportunity）。",
    draft: "設計草稿，並非正式網站。",
  },
};

export const CONTENT: Record<Locale, Content> = { en, zh, "zh-hant": zhHant };
