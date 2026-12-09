const downloadQualityStorageKey = "sinemaDownloadQuality";
const wifiOnlyStorageKey = "sinemaWifiOnly";
const smartDownloadsStorageKey = "sinemaSmartDownloads";
const downloadQualityLabels = {
  Standard: "Standard • Save storage",
  HD: "HD • Best quality",
  "Full HD": "Full HD • Higher detail",
  "4K HDR": "4K HDR • Highest detail",
};

const preferencesBox = document.querySelector(".dl-prefs-box");
const managePrefsBtn = document.getElementById("managePrefsBtn");
const prefsActions = document.getElementById("prefsActions");
const prefsFeedback = document.getElementById("prefsFeedback");
const downloadQualitySelect = document.getElementById("downloadQualitySelect");
const wifiOnlyToggle = document.getElementById("wifiOnlyToggle");
const smartDownloadsToggle = document.getElementById("smartDownloadsToggle");
const downloadQualitySummary = document.getElementById("downloadQualitySummary");
const wifiOnlySummary = document.getElementById("wifiOnlySummary");
const smartDownloadsSummary = document.getElementById("smartDownloadsSummary");
const savePrefsBtn = document.getElementById("savePrefsBtn");
const cancelPrefsBtn = document.getElementById("cancelPrefsBtn");

let savedPreferences = {
  quality: "HD",
  wifiOnly: true,
  smartDownloads: false,
};

function showPreferencesFeedback(message, isError = false) {
  prefsFeedback.textContent = message;
  prefsFeedback.classList.toggle("is-error", isError);
  prefsFeedback.hidden = false;
}

function setPreferenceControls(preferences) {
  downloadQualitySelect.value = preferences.quality;
  wifiOnlyToggle.checked = preferences.wifiOnly;
  smartDownloadsToggle.checked = preferences.smartDownloads;
}

function updatePreferenceSummaries(preferences) {
  downloadQualitySummary.textContent = downloadQualityLabels[preferences.quality];
  wifiOnlySummary.textContent = preferences.wifiOnly
    ? "On • Save mobile data"
    : "Off • Use mobile data";
  smartDownloadsSummary.textContent = preferences.smartDownloads
    ? "On • Auto-delete watched"
    : "Off • Auto-delete watched";
}

function setPreferencesEditing(isEditing) {
  preferencesBox.classList.toggle("is-editing", isEditing);
  prefsActions.hidden = !isEditing;
  managePrefsBtn.textContent = isEditing ? "Close" : "Manage";
  managePrefsBtn.setAttribute("aria-expanded", String(isEditing));
  prefsFeedback.hidden = true;

  if (isEditing) {
    setPreferenceControls(savedPreferences);
    downloadQualitySelect.focus();
  }
}

try {
  const storedQuality = localStorage.getItem(downloadQualityStorageKey);
  const storedWifiOnly = localStorage.getItem(wifiOnlyStorageKey);
  const storedSmartDownloads = localStorage.getItem(smartDownloadsStorageKey);

  if (Object.hasOwn(downloadQualityLabels, storedQuality)) {
    savedPreferences.quality = storedQuality;
  }
  if (storedWifiOnly === "true" || storedWifiOnly === "false") {
    savedPreferences.wifiOnly = storedWifiOnly === "true";
  }
  if (storedSmartDownloads === "true" || storedSmartDownloads === "false") {
    savedPreferences.smartDownloads = storedSmartDownloads === "true";
  }
} catch (error) {
  showPreferencesFeedback(
    error instanceof Error ? `Unable to load saved preferences: ${error.message}` : "Unable to load saved preferences.",
    true
  );
}

setPreferenceControls(savedPreferences);
updatePreferenceSummaries(savedPreferences);

managePrefsBtn.addEventListener("click", () => {
  const isEditing = preferencesBox.classList.contains("is-editing");
  setPreferencesEditing(!isEditing);
});

cancelPrefsBtn.addEventListener("click", () => {
  setPreferencesEditing(false);
});

savePrefsBtn.addEventListener("click", () => {
  const nextPreferences = {
    quality: downloadQualitySelect.value,
    wifiOnly: wifiOnlyToggle.checked,
    smartDownloads: smartDownloadsToggle.checked,
  };

  try {
    localStorage.setItem(downloadQualityStorageKey, nextPreferences.quality);
    localStorage.setItem(wifiOnlyStorageKey, String(nextPreferences.wifiOnly));
    localStorage.setItem(smartDownloadsStorageKey, String(nextPreferences.smartDownloads));
    savedPreferences = nextPreferences;
    updatePreferenceSummaries(savedPreferences);
    setPreferencesEditing(false);
    showPreferencesFeedback("Download preferences saved in this browser.");
  } catch (error) {
    showPreferencesFeedback(
      error instanceof Error ? `Unable to save preferences: ${error.message}` : "Unable to save preferences.",
      true
    );
  }
});

// Pause/resume active download item
const toggleDownloadBtn = document.getElementById("toggleDownloadBtn");
const duneStatusText = document.getElementById("duneStatusText");
let isPaused = false;

if (toggleDownloadBtn && duneStatusText) {
  toggleDownloadBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    const icon = toggleDownloadBtn.querySelector("i");
    if (isPaused) {
      icon.className = "fa-solid fa-play";
      duneStatusText.textContent = "Paused • 58%";
    } else {
      icon.className = "fa-solid fa-pause";
      duneStatusText.textContent = "Downloading... 58%";
    }
  });
}

const downloadedMovies = document.getElementById("downloadedMovies");
const downloadStorageCapacityGb = 10;

function updateDownloadStorage() {
  downloadedMovies.querySelectorAll(".downloaded-movie").forEach((movie) => {
    const usedGb = Number(movie.dataset.storageGb);
    const percentage = Math.min((usedGb / downloadStorageCapacityGb) * 100, 100);
    const usedLabel = `${movie.dataset.storageLabel} used`;
    const storageBar = movie.querySelector(".download-storage-bar");

    storageBar.setAttribute("aria-valuenow", percentage.toFixed(1));
    storageBar.setAttribute(
      "aria-valuetext",
      `${usedLabel} of ${downloadStorageCapacityGb} GB`
    );
    storageBar.querySelector("span").style.width = `${percentage}%`;
    movie.querySelector(".download-storage-used").textContent = usedLabel;
  });
}

updateDownloadStorage();

// Remove download cards on delete/cancel click
document.querySelectorAll(".remove-dl-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const download = btn.closest(".downloaded-movie") ?? btn.closest(".dl-item-card");
    if (download) {
      download.remove();
      updateDownloadStorage();
      updateDownloadSearch();
    }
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

const searchInput = document.getElementById("contentSearch");
const searchBar = document.querySelector(".search-bar");
const searchToggle = document.getElementById("searchToggle");
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");
const downloadCards = [...document.querySelectorAll(".dl-item-card")];
const searchEmptyState = document.getElementById("searchEmptyState");

function updateDownloadSearch() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  downloadCards.forEach((card) => {
    if (!card.isConnected) return;
    const matches = card.textContent.toLowerCase().includes(query);
    card.hidden = Boolean(query) && !matches;
    const download = card.closest(".downloaded-movie");
    if (download) download.hidden = Boolean(query) && !matches;
    if (!card.hidden) visibleCards += 1;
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
    updateDownloadSearch();
  }
}

searchToggle.addEventListener("click", () => {
  setSearchOpen(!searchBar.classList.contains("is-open"));
});
searchInput.addEventListener("input", updateDownloadSearch);

function setNavigationOpen(isOpen) {
  primaryNavigation.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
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

window.matchMedia("(max-width: 820px)").addEventListener("change", (event) => {
  if (!event.matches) setNavigationOpen(false);
});