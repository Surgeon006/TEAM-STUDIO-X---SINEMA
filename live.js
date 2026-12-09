const searchInput = document.getElementById("contentSearch");
const searchBar = document.querySelector(".search-bar");
const searchToggle = document.getElementById("searchToggle");
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");
const categoryTabs = [...document.querySelectorAll(".ppv-tab")];
const eventCards = [...document.querySelectorAll(".event-card, .premiere-card")];
const eventSections = [...document.querySelectorAll(".ppv-section")];
const featuredEvent = document.querySelector(".ppv-hero-card");
let selectedCategory =
  categoryTabs.find((tab) => tab.classList.contains("active"))?.dataset.category ??
  "all";

function updateLiveEvents() {
  const query = searchInput.value.trim().toLowerCase();

  eventCards.forEach((card) => {
    const imageAlt = card.querySelector("img")?.alt ?? "";
    const matchesSearch = `${card.textContent} ${imageAlt}`
      .toLowerCase()
      .includes(query);
    const matchesCategory =
      selectedCategory === "all" ||
      card.dataset.eventCategory === selectedCategory;
    card.hidden = !(matchesSearch && matchesCategory);
  });

  eventSections.forEach((section) => {
    section.hidden = !section.querySelector(
      ".event-card:not([hidden]), .premiere-card:not([hidden])"
    );
  });

  if (featuredEvent) {
    const imageAlt = featuredEvent.querySelector("img")?.alt ?? "";
    const matchesSearch = `${featuredEvent.textContent} ${imageAlt}`
      .toLowerCase()
      .includes(query);
    const matchesCategory =
      selectedCategory === "all" ||
      featuredEvent.dataset.eventCategory === selectedCategory;
    featuredEvent.hidden = !(matchesSearch && matchesCategory);
  }
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedCategory = tab.dataset.category;
    categoryTabs.forEach((categoryTab) => {
      const isSelected = categoryTab === tab;
      categoryTab.classList.toggle("active", isSelected);
      categoryTab.setAttribute("aria-pressed", String(isSelected));
    });
    updateLiveEvents();
  });
});

function setSearchOpen(isOpen) {
  searchBar.classList.toggle("is-open", isOpen);
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle.setAttribute("aria-label", isOpen ? "Close search" : "Open search");
  searchInput.tabIndex = isOpen ? 0 : -1;

  if (isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    updateLiveEvents();
  }
}

searchToggle.addEventListener("click", () => {
  setSearchOpen(!searchBar.classList.contains("is-open"));
});
searchInput.addEventListener("input", updateLiveEvents);

function setNavigationOpen(isOpen) {
  primaryNavigation.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
  navToggle.querySelector("i").className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}

navToggle.addEventListener("click", () => {
  setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (navToggle.getAttribute("aria-expanded") === "true") {
    setNavigationOpen(false);
    navToggle.focus();
  }

  if (searchBar.classList.contains("is-open")) {
    setSearchOpen(false);
    searchToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    navToggle.getAttribute("aria-expanded") === "true" &&
    !primaryNavigation.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    setNavigationOpen(false);
  }

  if (searchBar.classList.contains("is-open") && !searchBar.contains(event.target)) {
    setSearchOpen(false);
  }
});

primaryNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

window.matchMedia("(max-width: 820px)").addEventListener("change", (event) => {
  if (!event.matches) setNavigationOpen(false);
});

document.querySelectorAll(".ppv-buy-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const eventId = button.dataset.eventId;
    if (!eventId) {
      console.error("Missing event id on live purchase button.", button);
      return;
    }

    const checkoutUrl = new URL("buy-access.html", window.location.href);
    checkoutUrl.searchParams.set("event", eventId);
    window.location.assign(checkoutUrl.href);
  });
});

// Footer newsletter subscription
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (newsletterForm && newsletterEmail && newsletterFeedback) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;

    localStorage.setItem("sinemaNewsletterEmail", email);
    newsletterFeedback.textContent = `Subscribed ${email} for SINEMA updates.`;
    newsletterFeedback.hidden = false;
    newsletterForm.reset();
  });
}