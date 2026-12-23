import type { Locale } from "@/lib/content";

export type GuideContent = {
  learnMore: string;
  buyers: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    intro: string;
    contactTitle: string;
    planTitle: string;
    planBody: string;
    explore: string;
    or: string;
    contact: string;
  };
  sellers: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    portraitAlt: string;
    intro: string;
    planLead: string;
    plan: string[];
    contactTerms: string;
    stagingLead: string;
    examplesLead: string;
    examples: { label: string; href: string }[];
    prepTerms: string;
    sections: { title: string; body: string }[];
    videoCta: string;
    imageAlts: string[];
    contactCta: string;
  };
};

// English is carried over from the legacy buyers/ and why-list-with-jean/ pages.
// zh and zh-hant are self-translated drafts and need review by the owner.
export const GUIDE: Record<Locale, GuideContent> = {
  en: {
    learnMore: "Learn more",
    buyers: {
      title: "Buyers | Jean Zhu | TopSky Realty Bay Area",
      description: "Buying a home in the East Bay? Jean Zhu and her team can help you explore your options.",
      eyebrow: "Buyers",
      h1: "Looking for the Perfect Place to Call \u2018Home\u2019?",
      intro:
        "Whether you are starting your search or have questions about buying a home, Jean and her team can help you explore your options.",
      contactTitle: "Contact Jean Zhu",
      planTitle: "Planning your home search?",
      planBody: "Contact Jean to discuss your goals and questions about buying a home.",
      explore: "Explore home search",
      or: "or",
      contact: "contact Jean",
    },
    sellers: {
      title: "Why List with Jean | Jean Zhu | TopSky Realty Bay Area",
      description: "How Jean Zhu and her team prepare and market a home for sale.",
      eyebrow: "Sellers",
      h1: "Why List with Jean",
      portraitAlt: "Jean Zhu, real estate broker",
      intro:
        "Jean leads the Jean Zhu Team at TopSky Realty Bay Area, bringing a research-led, detail-focused approach to each client's goals. For sellers, the team can help coordinate preparation and marketing for the property.",
      planLead: "Depending on the property and your needs, the plan may include:",
      plan: [
        "Design guidance and staging",
        "Photography and video",
        "Market research and comparable property analysis",
        "Coordinated marketing",
      ],
      contactTerms: "Contact Jean to discuss the services and terms for your property.",
      stagingLead:
        "Thoughtful staging can help showcase a home's architectural features and help buyers see its potential.",
      examplesLead: "Here are a few examples of staged listings:",
      examples: [
        { label: "1128 Hawkshead Circle San Ramon", href: "https://www.zillow.com/homedetails/1128-Hawkshead-Cir-San-Ramon-CA-94583/95408384_zpid/" },
        { label: "6353 Byron Lane San Ramon", href: "https://www.zillow.com/homedetails/6353-Byron-Ln-San-Ramon-CA-94582/72553900_zpid/" },
        { label: "49215 Honeysuckle Ter Fremont", href: "https://www.zillow.com/homedetails/49215-Honeysuckle-Ter-Fremont-CA-94539/64966692_zpid/" },
        { label: "600 Abel St Unit 301 Milpitas", href: "https://jeanzhu.realscout.com/homesearch/listings/2061589" },
      ],
      prepTerms: "Contact Jean to discuss available home preparation options and their terms.",
      sections: [
        {
          title: "Professional Photography",
          body: "Professional photography can introduce buyers to a property's features and provide a strong first impression online. Jean's approach includes photography as part of a coordinated presentation.",
        },
        {
          title: "Professional Video",
          body: "Video can help prospective buyers understand a home's layout and see how its spaces connect. Jean's home tours on YouTube are examples of her video presentation.",
        },
        {
          title: "Print Media",
          body: "Depending on the property and marketing plan, print materials may complement the home's online presentation. Discuss available options with Jean.",
        },
        {
          title: "Internet Marketing & Social Media",
          body: "Online and social media marketing can help introduce a property to prospective buyers. Jean and her team can discuss a marketing plan suited to your home.",
        },
      ],
      videoCta: "Watch home tours on YouTube",
      imageAlts: ["Staged home example", "Printed marketing material example", "Social media marketing example"],
      contactCta: "Contact Jean",
    },
  },
  zh: {
    learnMore: "了解更多",
    buyers: {
      title: "买家 | Jean Zhu | TopSky Realty Bay Area",
      description: "想在东湾买房？Jean Zhu 和她的团队可以帮您了解各种选择。",
      eyebrow: "买家",
      h1: "寻找真正属于您的家？",
      intro: "无论您刚开始找房，还是对购房有疑问，Jean 和她的团队都可以帮助您了解各种选择。",
      contactTitle: "联系 Jean Zhu",
      planTitle: "正在规划找房？",
      planBody: "请联系 Jean，谈谈您的购房目标和问题。",
      explore: "浏览房源搜索",
      or: "或",
      contact: "联系 Jean",
    },
    sellers: {
      title: "为什么选择 Jean 卖房 | Jean Zhu | TopSky Realty Bay Area",
      description: "了解 Jean Zhu 及其团队如何为房屋出售做准备和推广。",
      eyebrow: "卖家",
      h1: "为什么选择 Jean 卖房",
      portraitAlt: "房地产经纪 Jean Zhu",
      intro:
        "Jean 在 TopSky Realty Bay Area 领导 Jean Zhu Team，以研究为先、注重细节的方式服务每位客户的目标。对卖家而言，团队可以协助统筹房屋的准备和推广工作。",
      planLead: "根据房屋情况和您的需求，方案可能包括：",
      plan: ["室内设计建议与家居布置（staging）", "摄影与视频", "市场研究与可比房源分析", "统筹推广"],
      contactTerms: "请联系 Jean，了解适用于您房屋的服务和条款。",
      stagingLead: "用心的家居布置可以突出房屋的建筑特色，帮助买家看到它的潜力。",
      examplesLead: "以下是一些已布置房源的示例：",
      examples: [
        { label: "1128 Hawkshead Circle San Ramon", href: "https://www.zillow.com/homedetails/1128-Hawkshead-Cir-San-Ramon-CA-94583/95408384_zpid/" },
        { label: "6353 Byron Lane San Ramon", href: "https://www.zillow.com/homedetails/6353-Byron-Ln-San-Ramon-CA-94582/72553900_zpid/" },
        { label: "49215 Honeysuckle Ter Fremont", href: "https://www.zillow.com/homedetails/49215-Honeysuckle-Ter-Fremont-CA-94539/64966692_zpid/" },
        { label: "600 Abel St Unit 301 Milpitas", href: "https://jeanzhu.realscout.com/homesearch/listings/2061589" },
      ],
      prepTerms: "请联系 Jean，了解可选的房屋准备方案及其条款。",
      sections: [
        {
          title: "专业摄影",
          body: "专业摄影可以向买家展示房屋特色，并在网上留下良好的第一印象。Jean 的做法是将摄影纳入统筹的整体呈现之中。",
        },
        {
          title: "专业视频",
          body: "视频可以帮助潜在买家了解房屋的格局以及各个空间如何相连。Jean 在 YouTube 上的看房视频是其视频呈现的示例。",
        },
        {
          title: "印刷资料",
          body: "视房屋和推广方案而定，印刷资料可以与线上呈现相互配合。可选方案请与 Jean 商议。",
        },
        {
          title: "网络推广与社交媒体",
          body: "网络和社交媒体推广有助于向潜在买家介绍房屋。Jean 和团队可以与您商讨适合您房屋的推广方案。",
        },
      ],
      videoCta: "在 YouTube 观看看房视频",
      imageAlts: ["家居布置示例", "印刷推广资料示例", "社交媒体推广示例"],
      contactCta: "联系 Jean",
    },
  },
  "zh-hant": {
    learnMore: "了解更多",
    buyers: {
      title: "買家 | Jean Zhu | TopSky Realty Bay Area",
      description: "想在東灣買房？Jean Zhu 和她的團隊可以幫您了解各種選擇。",
      eyebrow: "買家",
      h1: "尋找真正屬於您的家？",
      intro: "無論您剛開始找房，還是對購房有疑問，Jean 和她的團隊都可以幫助您了解各種選擇。",
      contactTitle: "聯絡 Jean Zhu",
      planTitle: "正在規劃找房？",
      planBody: "請聯絡 Jean，談談您的購房目標和問題。",
      explore: "瀏覽房源搜尋",
      or: "或",
      contact: "聯絡 Jean",
    },
    sellers: {
      title: "為什麼選擇 Jean 賣房 | Jean Zhu | TopSky Realty Bay Area",
      description: "了解 Jean Zhu 及其團隊如何為房屋出售做準備和推廣。",
      eyebrow: "賣家",
      h1: "為什麼選擇 Jean 賣房",
      portraitAlt: "房地產經紀 Jean Zhu",
      intro:
        "Jean 在 TopSky Realty Bay Area 領導 Jean Zhu Team，以研究為先、注重細節的方式服務每位客戶的目標。對賣家而言，團隊可以協助統籌房屋的準備和推廣工作。",
      planLead: "根據房屋情況和您的需求，方案可能包括：",
      plan: ["室內設計建議與家居佈置（staging）", "攝影與影片", "市場研究與可比房源分析", "統籌推廣"],
      contactTerms: "請聯絡 Jean，了解適用於您房屋的服務和條款。",
      stagingLead: "用心的家居佈置可以突顯房屋的建築特色，幫助買家看到它的潛力。",
      examplesLead: "以下是一些已佈置房源的示例：",
      examples: [
        { label: "1128 Hawkshead Circle San Ramon", href: "https://www.zillow.com/homedetails/1128-Hawkshead-Cir-San-Ramon-CA-94583/95408384_zpid/" },
        { label: "6353 Byron Lane San Ramon", href: "https://www.zillow.com/homedetails/6353-Byron-Ln-San-Ramon-CA-94582/72553900_zpid/" },
        { label: "49215 Honeysuckle Ter Fremont", href: "https://www.zillow.com/homedetails/49215-Honeysuckle-Ter-Fremont-CA-94539/64966692_zpid/" },
        { label: "600 Abel St Unit 301 Milpitas", href: "https://jeanzhu.realscout.com/homesearch/listings/2061589" },
      ],
      prepTerms: "請聯絡 Jean，了解可選的房屋準備方案及其條款。",
      sections: [
        {
          title: "專業攝影",
          body: "專業攝影可以向買家展示房屋特色，並在網路上留下良好的第一印象。Jean 的做法是將攝影納入統籌的整體呈現之中。",
        },
        {
          title: "專業影片",
          body: "影片可以幫助潛在買家了解房屋的格局以及各個空間如何相連。Jean 在 YouTube 上的看房影片是其影片呈現的示例。",
        },
        {
          title: "印刷資料",
          body: "視房屋和推廣方案而定，印刷資料可以與線上呈現相互配合。可選方案請與 Jean 商議。",
        },
        {
          title: "網路推廣與社群媒體",
          body: "網路和社群媒體推廣有助於向潛在買家介紹房屋。Jean 和團隊可以與您商討適合您房屋的推廣方案。",
        },
      ],
      videoCta: "在 YouTube 觀看看房影片",
      imageAlts: ["家居佈置示例", "印刷推廣資料示例", "社群媒體推廣示例"],
      contactCta: "聯絡 Jean",
    },
  },
};
