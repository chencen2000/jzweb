// Public configuration. Never store credentials here.
// The default API base matches the root config.js of the static site.
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:18000";

// Home Search is not ported yet; hand off to the existing static page.
export const HOME_SEARCH_URL =
  process.env.NEXT_PUBLIC_HOME_SEARCH_URL || "https://www.jeanzhu.com/home-search/";

// Legacy (Divi/static) pages that are not part of this draft yet.
export const LEGACY_BASE_URL = (
  process.env.NEXT_PUBLIC_LEGACY_BASE_URL || "https://www.jeanzhu.com"
).replace(/\/$/, "");

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.jeanzhu.com"
).replace(/\/$/, "");

export const CONTACT = {
  email: "realtorjeanzhu@gmail.com",
  phoneDisplay: "(925) 800-9999",
  phoneTel: "tel:9258009999",
  sms: "sms:+19258009999",
  youtube:
    "https://www.youtube.com/channel/UCWSY4IqJNoxXIfXlr3eiqhw?view_as=subscriber",
  zillow: "https://www.zillow.com/profile/Jean%20Zhu",
} as const;
