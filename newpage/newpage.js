"use strict";

const traditionalHome = document.documentElement.lang === "zh-Hant";
const chineseHome = traditionalHome || document.documentElement.lang === "zh-Hans";
const searchForm = document.querySelector("[data-tour-search]");
const communitySelect = searchForm.querySelector('select[name="community"]');
const tourCards = Array.from(document.querySelectorAll("[data-tour-card]"));
const tourGrid = document.querySelector("[data-tour-grid]");
const tourStatus = document.querySelector("[data-tour-status]");
const tourEmpty = document.querySelector("[data-tour-empty]");
const toursSection = document.querySelector("#home-tours");

function filterTours(community) {
  const showAll = community === "all";
  let visibleCount = 0;

  tourCards.forEach((card) => {
    const matches = showAll || card.dataset.community === community;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  tourGrid.hidden = visibleCount === 0;
  tourEmpty.hidden = visibleCount !== 0;
  tourStatus.hidden = false;
  if (chineseHome) {
    const tours = visibleCount + (traditionalHome ? " 部看屋影片。" : " 个看房视频。");
    const empty = traditionalHome ? " 暫無看屋影片。" : " 暂无看房视频。";
    tourStatus.textContent = showAll ? "共 " + tours : community + (visibleCount ? " 有 " + tours : empty);
    return;
  }
  tourStatus.textContent = showAll
    ? `Showing all ${visibleCount} home tours.`
    : visibleCount
      ? `Showing ${visibleCount} home ${visibleCount === 1 ? "tour" : "tours"} in ${community}.`
      : `No home tours are currently featured for ${community}.`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterTours(communitySelect.value);
  toursSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Check once per visit so an external search can open directly from the click.
let available;
const availability = readAPI("?limit=1", new AbortController().signal, 3500)
  .then(data => Array.isArray(data.items) && Number.isInteger(data.total))
  .catch(() => false)
  .then(ok => {
    available = ok;
    if (!ok) {
      propertyForm.querySelector("button").textContent = traditionalHome ? "在 Zillow 搜尋 ↗"
        : chineseHome ? "在 Zillow 搜索 ↗" : "Search Zillow ↗";
      document.querySelector("[data-destination]").textContent = chineseHome ? "在 Zillow 上" : " on Zillow";
    }
    return ok;
  });

async function searchHomes(city) {
  if (!propertyForm.reportValidity()) return;
  const params = new URLSearchParams(new FormData(propertyForm));
  if (city) params.set("city", city);
  if (available === false) {
    openZillow(params);
    return;
  }
  // A click during the probe may lose popup permission while waiting.
  if (!await availability) {
    location.assign(zillowURL(params));
    return;
  }
  const destination = new URL(propertyForm.action);
  destination.search = params;
  // Mark a user submission in case the API fails between pages.
  destination.hash = "search";
  location.assign(destination);
}

propertyForm.addEventListener("submit", event => {
  event.preventDefault();
  searchHomes();
});

document.querySelectorAll("[data-community-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const city = button.dataset.communityFilter;
    if (city !== "all") return searchHomes(city);
    communitySelect.value = "all";
    filterTours("all");
    toursSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
