"use strict";

const find = selector => document.querySelector(selector);
const filters = find("#filters");
const results = find("#results");
const dialog = find("dialog");
const pageSize = 6;
const currency = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium", timeStyle: "long", timeZone: "America/Los_Angeles"
});
let activeQuery = new URLSearchParams();
let offset = 0;
let request;
let detailRequest;

function append(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function property(parent, item, detail) {
  const image = append(parent, "div", "", "photo");
  if (item.photo) {
    const url = /^\/art\/[012]\.svg$/.test(item.photo) ? "." + item.photo : item.photo;
    if (url.startsWith("./art/") || url.startsWith("https://")) {
      const img = append(image, "img", "");
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => img.remove();
      img.src = url;
    }
  }
  const body = append(parent, "div", "", "info");
  const price = item.ListPrice == null ? "Price on request" : currency.format(item.ListPrice);
  const title = append(body, detail ? "h2" : "strong", price, "price");
  if (detail) title.id = "detail-title";
  const address = [item.UnparsedAddress, item.City, item.StateOrProvince].filter(Boolean).join(", ");
  append(body, "p", address || "Address withheld", "address");
  const facts = [];
  if (item.BedroomsTotal != null) facts.push(item.BedroomsTotal + " bd");
  if (item.BathroomsTotalInteger != null) facts.push(item.BathroomsTotalInteger + " ba");
  if (item.LivingArea != null) {
    const units = item.LivingAreaUnits === "Square Feet" ? "sq ft" : item.LivingAreaUnits || "";
    facts.push(Number(item.LivingArea).toLocaleString("en-US") + " " + units);
  }
  append(body, "p", facts.join("  ·  "), "facts");
  if (detail) {
    if (!find(".demo").hidden) append(body, "span", find(".demo").textContent, "demo");
    append(body, "p", [item.PropertyType, item.ListingKey].filter(Boolean).join(" · "));
    const credit = [item.ListAgentFullName, item.ListOfficeName, item.ListAgentEmail].filter(Boolean);
    append(body, "p", credit.length ? "Listed by " + credit.join(" · ") : "Listing contact unavailable.");
    append(body, "small", "Listing updated " + dateFormat.format(new Date(item.ModificationTimestamp)));
  } else {
    append(body, "span", "View details →", "details-link");
  }
}

async function showDetails(key) {
  const article = dialog.querySelector("article");
  article.replaceChildren();
  append(article, "h2", "Loading home…", "message").id = "detail-title";
  dialog.showModal();
  detailRequest = new AbortController();
  try {
    const item = await readAPI("/" + encodeURIComponent(key), detailRequest.signal);
    article.replaceChildren();
    property(article, item, true);
  } catch (error) {
    if (error.name === "AbortError") return;
    article.replaceChildren();
    if (error.message === "404") {
      append(article, "h2", "This home is no longer available.", "message").id = "detail-title";
    } else {
      dialog.close();
      setMaintenance(true);
    }
  }
}

dialog.addEventListener("close", () => detailRequest?.abort());

// The current API filters by city, maximum price and bedrooms. Apply the
// other two constraints before slicing the matching results into UI pages.
async function matchingHomes(params, signal) {
  if (!params.has("minPrice") && !params.has("baths")) {
    return readAPI("?" + params, signal);
  }
  const minPrice = Number(params.get("minPrice"));
  const baths = Number(params.get("baths"));
  const start = Number(params.get("offset"));
  params.delete("minPrice");
  params.delete("baths");
  params.set("limit", "100");
  const matches = [];
  let data;
  let received = 0;
  do {
    params.set("offset", received);
    data = await readAPI("?" + params, signal);
    if (!data.items.length && received < data.total) throw new Error("Incomplete listings");
    received += data.items.length;
    for (const item of data.items) {
      if (minPrice && !(item.ListPrice >= minPrice)) continue;
      if (baths && !(item.BathroomsTotalInteger >= baths)) continue;
      matches.push(item);
    }
  } while (received < data.total);
  return { ...data, total: matches.length, items: matches.slice(start, start + pageSize) };
}

const searchButton = filters.querySelector('button[type="submit"]');
const siteLabel = searchButton.textContent;

function setMaintenance(unavailable) {
  searchButton.textContent = unavailable ? "Search Zillow ↗" : siteLabel;
  find("#maintenance").hidden = !unavailable;
  find(".summary").hidden = results.hidden = unavailable;
  find("[data-listing-updated-at]").parentElement.hidden = unavailable;
  if (unavailable) {
    find("#pager").hidden = find("#retry").hidden = find("#notice").hidden = true;
    find(".demo").hidden = true;
    find("#maintenance").scrollIntoView({ block: "nearest" });
    searchButton.focus({ preventScroll: true });
  }
}

async function load(scroll = false, submitted = false) {
  setMaintenance(false);
  request?.abort();
  request = new AbortController();
  const params = new URLSearchParams(activeQuery);
  params.set("sort", find("#sort").value);
  params.set("limit", pageSize);
  params.set("offset", offset);
  const count = find("#count");
  const notice = find("#notice");
  const updated = find("[data-listing-updated-at]");
  count.textContent = "Loading homes…";
  results.replaceChildren();
  find("#pager").hidden = find("#retry").hidden = notice.hidden = true;
  updated.removeAttribute("datetime");
  updated.textContent = "unavailable";
  try {
    const data = await matchingHomes(params, request.signal);
    if (!Array.isArray(data.items) || !Number.isInteger(data.total)) throw new Error("Invalid response");
    find(".demo").hidden = !data.local;
    if (!data.updated) throw new Error("Waiting for sync");
    if (offset && offset >= data.total) {
      offset = 0;
      return load(scroll, submitted);
    }
    updated.dateTime = data.updated;
    updated.textContent = dateFormat.format(new Date(data.updated));
    count.textContent = data.total === 1 ? "1 home" : data.total + " homes";
    if (!data.total) {
      append(results, "p", "No matches. Try a different city or reset the filters.", "message");
    }
    if (data.status !== "ok") {
      notice.hidden = find("#retry").hidden = false;
      notice.textContent = "Showing the last saved listings. A fresh update is pending.";
    }
    for (const item of data.items) {
      const card = append(results, "button", "", "home-card");
      card.type = "button";
      property(card, item, false);
      card.addEventListener("click", () => showDetails(item.ListingKey));
    }
    find("#prev").disabled = offset === 0;
    find("#next").disabled = offset + pageSize >= data.total;
    find("#page").textContent = (offset / pageSize + 1) + " of " + Math.ceil(data.total / pageSize);
    find("#pager").hidden = data.total <= pageSize;
    if (scroll) find(".summary").scrollIntoView({block: "start"});
  } catch (error) {
    if (error.name === "AbortError") return;
    results.replaceChildren();
    if (error.message !== "Waiting for sync") {
      setMaintenance(true);
      if (submitted) location.assign(zillowURL(activeQuery));
      return;
    }
    count.textContent = "Listings unavailable";
    notice.textContent = "Waiting for the first listing update. Please try again shortly.";
    notice.hidden = find("#retry").hidden = false;
  }
}

function applyFilters(queryFields = new FormData(filters), submitted = false) {
  activeQuery = new URLSearchParams(queryFields);
  const query = activeQuery.toString();
  history.replaceState(null, "", location.pathname + (query ? "?" + query : ""));
  offset = 0;
  load(false, submitted);
}

filters.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(filters);
  if (!find("#maintenance").hidden) {
    openZillow(fields);
    return;
  }
  applyFilters(fields, true);
});
filters.addEventListener("reset", () => {
  find("#sort").value = "recent";
  applyFilters([]);
});
find("#sort").onchange = () => { offset = 0; load(); };
find("#maintenance button").onclick = () => {
  if (filters.reportValidity()) applyFilters();
};
find("#retry").onclick = () => load();
find("#prev").onclick = () => { offset -= pageSize; load(true); };
find("#next").onclick = () => { offset += pageSize; load(true); };

const initial = new URLSearchParams(location.search);
for (const field of filters.querySelectorAll("input, select")) {
  field.value = (initial.get(field.name) || "").trim().slice(0, 80);
  if (!field.value || !field.validity.valid) field.value = "";
}
checkPrices();
// applyFilters removes the one-time marker so reloads never auto-redirect.
if (filters.reportValidity()) applyFilters(new FormData(filters), location.hash === "#search");
else find("#count").textContent = "Check your price range";
