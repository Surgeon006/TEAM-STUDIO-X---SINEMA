const profileStorageKey = "sinemaProfile";
const downloadQualityStorageKey = "sinemaDownloadQuality";
const defaultProfile = { name: "Favour", email: "", phone: "" };

function showFeedback(element, message, isError = false) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("is-error", isError);
  element.hidden = false;
}

function updateGreeting(name) {
  const greeting = `Hi, ${name}`;
  const headerGreeting = document.getElementById("userGreeting");
  const sidebarGreeting = document.getElementById("sidebarGreeting");
  if (headerGreeting) headerGreeting.textContent = greeting;
  if (sidebarGreeting) sidebarGreeting.textContent = greeting;
}

const accountForm = document.getElementById("accountForm");
const accountFeedback = document.getElementById("accountFeedback");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");

try {
  const savedProfile = localStorage.getItem(profileStorageKey);
  if (savedProfile) {
    const profile = JSON.parse(savedProfile);
    if (
      !profile ||
      typeof profile.name !== "string" ||
      typeof profile.email !== "string" ||
      typeof profile.phone !== "string"
    ) {
      throw new Error("Saved profile details are invalid. Update and save your profile to replace them.");
    }

    profileName.value = profile.name;
    profileEmail.value = profile.email;
    profilePhone.value = profile.phone;
    updateGreeting(profile.name || defaultProfile.name);
  } else {
    profileName.value = defaultProfile.name;
  }
} catch (error) {
  document.getElementById("accountSettings").open = true;
  showFeedback(
    accountFeedback,
    error instanceof Error ? error.message : "Unable to load saved profile details.",
    true
  );
  profileName.value = defaultProfile.name;
}

accountForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = {
    name: profileName.value.trim(),
    email: profileEmail.value.trim(),
    phone: profilePhone.value.trim(),
  };

  if (!profile.name) {
    profileName.focus();
    profileName.reportValidity();
    return;
  }

  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    updateGreeting(profile.name);
    showFeedback(
      accountFeedback,
      "Profile details saved in this browser. Sign-in credentials are unchanged."
    );
  } catch (error) {
    showFeedback(
      accountFeedback,
      error instanceof Error ? `Unable to save profile details: ${error.message}` : "Unable to save profile details.",
      true
    );
  }
});

document.getElementById("editProfileBtn")?.addEventListener("click", () => {
  const accountSettings = document.getElementById("accountSettings");
  accountSettings.open = true;
  accountSettings.scrollIntoView({ behavior: "smooth", block: "center" });
  profileName.focus({ preventScroll: true });
});

const preferencesFeedback = document.getElementById("preferencesFeedback");
const downloadQualitySelect = document.getElementById("downloadQualitySelect");
const downloadQualityLabel = document.getElementById("downloadQualityLabel");
const allowedDownloadQualities = [...downloadQualitySelect.options].map((option) => option.value);

try {
  const savedDownloadQuality = localStorage.getItem(downloadQualityStorageKey);
  if (allowedDownloadQualities.includes(savedDownloadQuality)) {
    downloadQualitySelect.value = savedDownloadQuality;
    downloadQualityLabel.textContent = savedDownloadQuality;
  }
} catch (error) {
  showFeedback(
    preferencesFeedback,
    error instanceof Error ? `Unable to load saved preferences: ${error.message}` : "Unable to load saved preferences.",
    true
  );
}

downloadQualitySelect.addEventListener("change", () => {
  try {
    localStorage.setItem(downloadQualityStorageKey, downloadQualitySelect.value);
    downloadQualityLabel.textContent = downloadQualitySelect.value;
    showFeedback(
      preferencesFeedback,
      `${downloadQualitySelect.value} download quality preference saved in this browser.`
    );
  } catch (error) {
    showFeedback(
      preferencesFeedback,
      error instanceof Error ? `Unable to save download quality: ${error.message}` : "Unable to save download quality.",
      true
    );
  }
});

const searchInput = document.getElementById("contentSearch");
const searchBar = document.querySelector(".search-bar");
const searchToggle = document.getElementById("searchToggle");
const searchEmptyState = document.getElementById("searchEmptyState");
const profileTitleCards = [...document.querySelectorAll(".profile-title-card")];
const titleSections = [...document.querySelectorAll("[data-title-section]")];
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");
const accountSidebar = document.querySelector(".account-sidebar");
const accountMenuToggle = document.getElementById("accountMenuToggle");

function updateSearchResults() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  profileTitleCards.forEach((card) => {
    const imageAlt = card.querySelector("img")?.alt ?? "";
    const matches = `${card.textContent} ${imageAlt}`.toLowerCase().includes(query);
    card.hidden = Boolean(query) && !matches;
    if (!card.hidden) visibleCards += 1;
  });

  titleSections.forEach((section) => {
    section.hidden = Boolean(query) && !section.querySelector(".profile-title-card:not([hidden])");
  });
  searchEmptyState.hidden = !query || visibleCards > 0;
}

function setSearchOpen(isOpen) {
  searchBar.classList.toggle("is-open", isOpen);
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle.setAttribute("aria-label", isOpen ? "Close search" : "Open search");
  searchInput.tabIndex = isOpen ? 0 : -1;

  if (isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    updateSearchResults();
  }
}

searchToggle.addEventListener("click", () => {
  setSearchOpen(!searchBar.classList.contains("is-open"));
});
searchInput.addEventListener("input", updateSearchResults);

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

function setAccountMenuOpen(isOpen) {
  accountSidebar.classList.toggle("is-open", isOpen);
  accountMenuToggle.setAttribute("aria-expanded", String(isOpen));
  accountMenuToggle.querySelector("i").className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}

accountMenuToggle.addEventListener("click", () => {
  setAccountMenuOpen(accountMenuToggle.getAttribute("aria-expanded") !== "true");
});

// The subscription has its own page, so route there instead of leaving the profile overview selected.
const subscriptionLink = accountSidebar.querySelector('.sidebar-link[href="#subscription"]');
if (subscriptionLink) subscriptionLink.href = "subscription.html";

accountSidebar.querySelectorAll(".sidebar-link, .sidebar-logout").forEach((link) => {
  link.addEventListener("click", () => setAccountMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (accountMenuToggle.getAttribute("aria-expanded") === "true") {
    setAccountMenuOpen(false);
    accountMenuToggle.focus();
  }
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

  if (
    accountSidebar.classList.contains("is-open") &&
    !accountSidebar.contains(event.target)
  ) {
    setAccountMenuOpen(false);
  }

  if (searchBar.classList.contains("is-open") && !searchBar.contains(event.target)) {
    setSearchOpen(false);
  }
});

window.matchMedia("(max-width: 820px)").addEventListener("change", (event) => {
  if (!event.matches) {
    setNavigationOpen(false);
    setAccountMenuOpen(false);
  }
});

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (newsletterForm && newsletterEmail && newsletterFeedback) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;

    localStorage.setItem("sinemaNewsletterEmail", email);
    newsletterFeedback.textContent = `Subscribed ${email} for SINEMA updates.`;
    newsletterFeedback.hidden = false;
    newsletterForm.reset();
  });
}
