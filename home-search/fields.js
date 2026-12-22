"use strict";

// Use the same price validation and city formatting on both search forms.
const propertyForm = document.querySelector("[data-property-search]");
const { minPrice, maxPrice } = propertyForm.elements;

function checkPrices() {
  const reversed = minPrice.valueAsNumber > maxPrice.valueAsNumber;
  const message = {
    "zh-Hans": "最高价不能低于最低价。",
    "zh-Hant": "最高價不能低於最低價。"
  }[document.documentElement.lang] || "Maximum price must be at least the minimum price.";
  maxPrice.setCustomValidity(reversed ? message : "");
}

propertyForm.addEventListener("input", checkPrices);
propertyForm.addEventListener("reset", () => maxPrice.setCustomValidity(""));
propertyForm.addEventListener("formdata", event => {
  for (const [name, value] of [...event.formData]) {
    const text = value.trim();
    if (text) event.formData.set(name, text);
    else event.formData.delete(name);
  }
});

async function readAPI(path, signal, timeout = 10000) {
  const base = new URL(window.APP_CONFIG.API_BASE_URL || location.origin);
  const loopback = host => ["localhost", "127.0.0.1", "[::1]"].includes(host);
  // The local preview proxies the SSH tunnel so the browser never needs CORS there.
  if (loopback(base.hostname)) {
    if (!loopback(location.hostname)) throw new Error("Local API disabled on public sites");
    base.host = location.host;
    base.protocol = location.protocol;
  }
  const controller = new AbortController();
  const cancel = () => controller.abort();
  const timer = setTimeout(cancel, timeout);
  signal.addEventListener("abort", cancel, { once: true });
  try {
    const response = await fetch(new URL("/api/listings" + path, base), {
      signal: controller.signal, cache: "no-store", headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(String(response.status));
    return await response.json();
  } catch (error) {
    if (controller.signal.aborted && !signal.aborted) throw new Error("Request timed out");
    throw error;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", cancel);
  }
}

// Only forward public search fields. Keep navigation on the fixed Zillow origin.
function zillowURL(params) {
  const city = (params.get("city") || "").trim().replace(/(?:,\s*|\s+)CA$/i, "").trim();
  const slug = city.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const area = /^\d{5}$/.test(city) ? city : slug ? slug + "-ca" : "ca";
  const filterState = {};
  for (const [field, key, bound] of [
    ["minPrice", "price", "min"], ["maxPrice", "price", "max"],
    ["beds", "beds", "min"], ["baths", "baths", "min"]
  ]) {
    const value = params.get(field);
    if (value && Number.isSafeInteger(+value) && +value >= 0) {
      filterState[key] ??= {};
      filterState[key][bound] = +value;
    }
  }
  const url = "https://www.zillow.com/" + area + "/";
  if (!Object.keys(filterState).length) return url;
  const usersSearchTerm = area === "ca" ? "California" : area === city ? city : city + ", CA";
  return url + "?searchQueryState=" + encodeURIComponent(JSON.stringify({ usersSearchTerm, filterState }));
}

function openZillow(params) {
  window.open(zillowURL(params), "_blank", "noopener,noreferrer");
}
