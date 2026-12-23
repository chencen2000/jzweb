import type { Locale } from "@/lib/content";

export type PageSlug = "" | "home-search" | "your-home-value" | "property-alert" | "contact" | "buyers" | "sellers";

export type InfoContent = {
  footerLinks: { homeSearch: string; homeValue: string; alerts: string; contact: string };
  homeValue: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    intro: string;
    frameTitle: string;
    note: string;
    cta: string;
  };
  alerts: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    body: string;
    email: string;
    callLead: string;
    search: string;
  };
  contact: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lead: string;
    infoTitle: string;
    address: string;
    mobile: string;
    emailLabel: string;
    map: string;
    wechatTitle: string;
    wechatAlt: string;
    social: string;
  };
};

export const ADDRESS_LINES = ["101 Sycamore Valley Rd West", "Danville, CA 94526"];
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=101%20Sycamore%20Valley%20Rd%20West%2C%20Danville%2C%20CA%2094526";
export const SOCIAL = {
  facebook: "https://www.facebook.com/Jean-Zhu-Your-local-realtor-in-San-Ramon-1708315762740773/",
  linkedin: "https://www.linkedin.com/in/jeanzhu10/",
};
export const HOME_VALUE_WIDGET =
  "https://cloudcma.com/api_widget/a8fc9bf643121987be0530d4b98e1cb2/show?post_url=cloudcma.com&source_url=ua";

export const INFO: Record<Locale, InfoContent> = {
  en: {
    footerLinks: {
      homeSearch: "Home Search",
      homeValue: "Your Home Value",
      alerts: "Property Alerts",
      contact: "Contact",
    },
    homeValue: {
      title: "Your Home Value | Jean Zhu | TopSky Realty Bay Area",
      description: "Get an estimate of your home's value, then talk with Jean Zhu.",
      eyebrow: "Sellers",
      h1: "Your Home Value",
      intro:
        "Use the tool below for a starting estimate of what your home may be worth. For a valuation based on your home's condition and today's market, talk with Jean.",
      frameTitle: "Home value estimate tool",
      note: "Estimates are automated and for general information only; they are not an appraisal.",
      cta: "Talk with Jean",
    },
    alerts: {
      title: "Property Alerts | Jean Zhu | TopSky Realty Bay Area",
      description: "Contact Jean Zhu about property alerts.",
      eyebrow: "Buyers",
      h1: "Property Alerts",
      body: "Online property alert signup is currently unavailable. Please contact Jean to discuss your home search and alert options.",
      email: "Email Jean",
      callLead: "or call ",
      search: "Search homes",
    },
    contact: {
      title: "Contact | Jean Zhu | TopSky Realty Bay Area",
      description: "Contact Jean Zhu, TopSky Realty Bay Area, by email, phone or WeChat.",
      eyebrow: "Contact",
      h1: "Get in Contact",
      lead: "Please contact Jean by email or phone:",
      infoTitle: "Contact Info",
      address: "Address",
      mobile: "Mobile",
      emailLabel: "Email",
      map: "View the office address on Google Maps",
      wechatTitle: "Add me on WeChat",
      wechatAlt: "Jean Zhu WeChat QR code",
      social: "Follow Jean",
    },
  },
  zh: {
    footerLinks: {
      homeSearch: "房源搜索",
      homeValue: "您的房屋价值",
      alerts: "房源提醒",
      contact: "联系我",
    },
    homeValue: {
      title: "您的房屋价值 | Jean Zhu | TopSky Realty Bay Area",
      description: "估算您的房屋价值，再与 Jean Zhu 详谈。",
      eyebrow: "卖家",
      h1: "您的房屋价值",
      intro:
        "使用下方工具，先获得房屋价值的初步估算。若想根据房屋状况和当前市场获得更准确的评估，请联系 Jean。",
      frameTitle: "房屋价值估算工具",
      note: "估算结果由系统自动生成，仅供一般参考，不构成评估报告。",
      cta: "联系 Jean",
    },
    alerts: {
      title: "房源提醒 | Jean Zhu | TopSky Realty Bay Area",
      description: "就房源提醒联系 Jean Zhu。",
      eyebrow: "买家",
      h1: "房源提醒",
      body: "在线房源提醒订阅目前暂不可用。请联系 Jean，了解您的找房需求和提醒方式。",
      email: "给 Jean 发邮件",
      callLead: "或致电 ",
      search: "搜索房源",
    },
    contact: {
      title: "联系我 | Jean Zhu | TopSky Realty Bay Area",
      description: "通过邮件、电话或微信联系 TopSky Realty Bay Area 的 Jean Zhu。",
      eyebrow: "联系",
      h1: "与 Jean 联系",
      lead: "请通过电子邮件或电话联系 Jean：",
      infoTitle: "联系信息",
      address: "地址",
      mobile: "手机",
      emailLabel: "电子邮件",
      map: "在 Google 地图查看办公室地址",
      wechatTitle: "添加我的微信",
      wechatAlt: "Jean Zhu 微信二维码",
      social: "关注 Jean",
    },
  },
  "zh-hant": {
    footerLinks: {
      homeSearch: "房源搜尋",
      homeValue: "您的房屋價值",
      alerts: "房源提醒",
      contact: "聯絡我",
    },
    homeValue: {
      title: "您的房屋價值 | Jean Zhu | TopSky Realty Bay Area",
      description: "估算您的房屋價值，再與 Jean Zhu 詳談。",
      eyebrow: "賣家",
      h1: "您的房屋價值",
      intro:
        "使用下方工具，先取得房屋價值的初步估算。若想根據房屋狀況和當前市場取得更準確的評估，請聯絡 Jean。",
      frameTitle: "房屋價值估算工具",
      note: "估算結果由系統自動產生，僅供一般參考，不構成評估報告。",
      cta: "聯絡 Jean",
    },
    alerts: {
      title: "房源提醒 | Jean Zhu | TopSky Realty Bay Area",
      description: "就房源提醒聯絡 Jean Zhu。",
      eyebrow: "買家",
      h1: "房源提醒",
      body: "線上房源提醒訂閱目前暫不可用。請聯絡 Jean，了解您的找房需求和提醒方式。",
      email: "寄信給 Jean",
      callLead: "或致電 ",
      search: "搜尋房源",
    },
    contact: {
      title: "聯絡我 | Jean Zhu | TopSky Realty Bay Area",
      description: "透過郵件、電話或微信聯絡 TopSky Realty Bay Area 的 Jean Zhu。",
      eyebrow: "聯絡",
      h1: "與 Jean 聯絡",
      lead: "請透過電子郵件或電話聯絡 Jean：",
      infoTitle: "聯絡資訊",
      address: "地址",
      mobile: "手機",
      emailLabel: "電子郵件",
      map: "在 Google 地圖查看辦公室地址",
      wechatTitle: "加我的微信",
      wechatAlt: "Jean Zhu 微信 QR 碼",
      social: "關注 Jean",
    },
  },
};
