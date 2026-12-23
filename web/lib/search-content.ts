import type { Locale } from "@/lib/content";

export type SearchPageContent = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  city: string;
  cityPlaceholder: string;
  minPrice: string;
  maxPrice: string;
  anyPrice: string;
  beds: string;
  baths: string;
  any: string;
  submit: string;
  submitZillow: string;
  reset: string;
  inviteLead: string;
  inviteLink: string;
  inviteTail: string;
  loading: string;
  homesOne: string;
  homesMany: string;

  sort: string;
  sortRecent: string;
  sortLow: string;
  sortHigh: string;
  maintenanceTitle: string;
  maintenanceText: string;
  retrySite: string;
  retry: string;
  staleNotice: string;
  waitingTitle: string;
  waitingNotice: string;
  checkPrices: string;
  priceError: string;
  noMatches: string;
  priceOnRequest: string;
  addressWithheld: string;
  viewDetails: string;
  prev: string;
  next: string;
  pageOf: string;
  close: string;
  loadingHome: string;
  gone: string;
  listedBy: string;
  noContact: string;
  updatedAt: string;
  demo: string;
  noscript: string;
  idxLogoAlt: string;
  idxBody: string;
  idxUpdated: string;
  unavailable: string;
  bd: string;
  ba: string;
  sqft: string;
  numberLocale: string;
};

const IDX_EN =
  "Bay East ©2027. CCAR ©2027. bridgeMLS ©2027. Information Deemed Reliable But Not Guaranteed. This information is being provided by the Bay East MLS, or CCAR MLS, or bridgeMLS. The listings presented here may or may not be listed by the Broker/Agent operating this website. This information is intended for the personal use of consumers and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing.";

export const SEARCH_CONTENT: Record<Locale, SearchPageContent> = {
  en: {
    title: "Home Search | Jean Zhu | TopSky Realty Bay Area",
    description: "Search East Bay homes by city, price and bedrooms with Jean Zhu.",
    eyebrow: "East Bay · California",
    h1: "Home Search",
    city: "City",
    cityPlaceholder: "All cities",
    minPrice: "Minimum price ($)",
    maxPrice: "Maximum price ($)",
    anyPrice: "Any price",
    beds: "Bedrooms",
    baths: "Bathrooms",
    any: "Any number",
    submit: "Search homes",
    submitZillow: "Search Zillow",
    reset: "Reset",
    inviteLead: "See a home you like? ",
    inviteLink: "Text Jean at (925) 800-9999",
    inviteTail: " for a private tour.",
    loading: "Loading homes…",
    homesOne: "1 home",
    homesMany: "{n} homes",
    sort: "Sort homes",
    sortRecent: "Recently updated",
    sortLow: "Price: low to high",
    sortHigh: "Price: high to low",
    maintenanceTitle: "Continue your search on Zillow",
    maintenanceText:
      "Our listings are temporarily unavailable. Adjust your filters below and search Zillow in a new tab.",
    retrySite: "Retry site search",
    retry: "Try again",
    staleNotice: "Showing the last saved listings. A fresh update is pending.",
    waitingTitle: "Listings unavailable",
    waitingNotice: "Waiting for the first listing update. Please try again shortly.",
    checkPrices: "Check your price range",
    priceError: "Maximum price must be at least the minimum price.",
    noMatches: "No matches. Try a different city or reset the filters.",
    priceOnRequest: "Price on request",
    addressWithheld: "Address withheld",
    viewDetails: "View details",
    prev: "Previous",
    next: "Next",
    pageOf: "{page} of {pages}",
    close: "Close details",
    loadingHome: "Loading home…",
    gone: "This home is no longer available.",
    listedBy: "Listed by ",
    noContact: "Listing contact unavailable.",
    updatedAt: "Listing updated ",
    demo: "Demo listings · Not for sale",
    noscript: "Please enable JavaScript to search homes.",
    idxLogoAlt: "Bay East IDX logo",
    idxBody: IDX_EN,
    idxUpdated: "Data last updated at",
    unavailable: "unavailable",
    bd: "bd",
    ba: "ba",
    sqft: "sq ft",
    numberLocale: "en-US",
  },
  zh: {
    title: "房源搜索 | Jean Zhu | TopSky Realty Bay Area",
    description: "与 Jean Zhu 一起，按城市、价格和卧室数搜索东湾房源。",
    eyebrow: "东湾 · 加州",
    h1: "房源搜索",
    city: "城市",
    cityPlaceholder: "所有城市",
    minPrice: "最低价（美元）",
    maxPrice: "最高价（美元）",
    anyPrice: "不限价格",
    beds: "卧室",
    baths: "卫浴",
    any: "不限",
    submit: "搜索房源",
    submitZillow: "在 Zillow 搜索",
    reset: "重置",
    inviteLead: "看中房子了？预约单独看房，",
    inviteLink: "请发短信给 Jean (925) 800-9999",
    inviteTail: "。",
    loading: "正在加载房源…",
    homesOne: "1 套房源",
    homesMany: "{n} 套房源",
    sort: "房源排序",
    sortRecent: "最近更新",
    sortLow: "价格：从低到高",
    sortHigh: "价格：从高到低",
    maintenanceTitle: "请在 Zillow 继续搜索",
    maintenanceText: "房源列表暂时无法使用。请调整下方筛选条件，并在新标签页中搜索 Zillow。",
    retrySite: "重试站内搜索",
    retry: "重试",
    staleNotice: "当前显示的是最近保存的房源，新的更新正在等待中。",
    waitingTitle: "房源暂不可用",
    waitingNotice: "正在等待首次房源更新，请稍后再试。",
    checkPrices: "请检查价格范围",
    priceError: "最高价不能低于最低价。",
    noMatches: "没有符合条件的房源。请换一个城市或重置筛选条件。",
    priceOnRequest: "价格面议",
    addressWithheld: "地址未公开",
    viewDetails: "查看详情",
    prev: "上一页",
    next: "下一页",
    pageOf: "第 {page} 页 / 共 {pages} 页",
    close: "关闭详情",
    loadingHome: "正在加载房源…",
    gone: "该房源已不可用。",
    listedBy: "挂牌方：",
    noContact: "暂无挂牌联系方式。",
    updatedAt: "房源更新于 ",
    demo: "演示房源 · 非在售",
    noscript: "请启用 JavaScript 以搜索房源。",
    idxLogoAlt: "Bay East IDX 标志",
    idxBody: IDX_EN,
    idxUpdated: "数据更新时间：",
    unavailable: "暂无",
    bd: "卧",
    ba: "卫",
    sqft: "平方英尺",
    numberLocale: "en-US",
  },
  "zh-hant": {
    title: "房源搜尋 | Jean Zhu | TopSky Realty Bay Area",
    description: "與 Jean Zhu 一起，依城市、價格和臥室數搜尋東灣房源。",
    eyebrow: "東灣 · 加州",
    h1: "房源搜尋",
    city: "城市",
    cityPlaceholder: "所有城市",
    minPrice: "最低價（美元）",
    maxPrice: "最高價（美元）",
    anyPrice: "不限價格",
    beds: "臥室",
    baths: "衛浴",
    any: "不限",
    submit: "搜尋房源",
    submitZillow: "在 Zillow 搜尋",
    reset: "重設",
    inviteLead: "看中房子了？預約單獨看房，",
    inviteLink: "請發簡訊給 Jean (925) 800-9999",
    inviteTail: "。",
    loading: "正在載入房源…",
    homesOne: "1 套房源",
    homesMany: "{n} 套房源",
    sort: "房源排序",
    sortRecent: "最近更新",
    sortLow: "價格：由低到高",
    sortHigh: "價格：由高到低",
    maintenanceTitle: "請在 Zillow 繼續搜尋",
    maintenanceText: "房源列表暫時無法使用。請調整下方篩選條件，並在新分頁中搜尋 Zillow。",
    retrySite: "重試站內搜尋",
    retry: "重試",
    staleNotice: "目前顯示的是最近儲存的房源，新的更新正在等待中。",
    waitingTitle: "房源暫不可用",
    waitingNotice: "正在等待首次房源更新，請稍後再試。",
    checkPrices: "請檢查價格範圍",
    priceError: "最高價不能低於最低價。",
    noMatches: "沒有符合條件的房源。請換一個城市或重設篩選條件。",
    priceOnRequest: "價格面議",
    addressWithheld: "地址未公開",
    viewDetails: "查看詳情",
    prev: "上一頁",
    next: "下一頁",
    pageOf: "第 {page} 頁 / 共 {pages} 頁",
    close: "關閉詳情",
    loadingHome: "正在載入房源…",
    gone: "該房源已不可用。",
    listedBy: "掛牌方：",
    noContact: "暫無掛牌聯絡方式。",
    updatedAt: "房源更新於 ",
    demo: "示範房源 · 非在售",
    noscript: "請啟用 JavaScript 以搜尋房源。",
    idxLogoAlt: "Bay East IDX 標誌",
    idxBody: IDX_EN,
    idxUpdated: "資料更新時間：",
    unavailable: "暫無",
    bd: "臥",
    ba: "衛",
    sqft: "平方英尺",
    numberLocale: "en-US",
  },
};
