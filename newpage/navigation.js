"use strict";

const header = document.querySelector("[data-header]");
const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");
const openNavLabel = navToggler.getAttribute("aria-label");
const closeNavLabel = {
  "zh-Hans": "关闭导航",
  "zh-Hant": "關閉選單"
}[document.documentElement.lang] || "Close navigation";
navToggler.addEventListener("click", () => {
  const isOpen = navToggler.getAttribute("aria-expanded") === "true";
  navToggler.setAttribute("aria-expanded", String(!isOpen));
  navToggler.setAttribute("aria-label", isOpen ? openNavLabel : closeNavLabel);
  navbar.classList.toggle("is-open", !isOpen);
});

navbar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggler.setAttribute("aria-expanded", "false");
    navToggler.setAttribute("aria-label", openNavLabel);
    navbar.classList.remove("is-open");
  });
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
