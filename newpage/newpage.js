"use strict";

const header = document.querySelector("[data-header]");
const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");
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

document.querySelectorAll("[data-community-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    communitySelect.value = button.dataset.communityFilter;
    filterTours(communitySelect.value);
    toursSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

navToggler.addEventListener("click", () => {
  const isOpen = navToggler.getAttribute("aria-expanded") === "true";
  navToggler.setAttribute("aria-expanded", String(!isOpen));
  navToggler.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navbar.classList.toggle("is-open", !isOpen);
});

navbar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggler.setAttribute("aria-expanded", "false");
    navToggler.setAttribute("aria-label", "Open navigation");
    navbar.classList.remove("is-open");
  });
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
