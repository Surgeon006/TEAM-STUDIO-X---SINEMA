const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!newsletterEmail?.checkValidity()) {
    newsletterEmail?.reportValidity();
    return;
  }

  if (newsletterFeedback) {
    newsletterFeedback.hidden = false;
    newsletterFeedback.textContent = "Thanks! You are on the Sinema updates list.";
  }

  newsletterForm.reset();
});

const searchInput = document.getElementById("contentSearch");
const searchEmptyState = document.getElementById("searchEmptyState");
const searchBar = document.querySelector(".search-bar");
const searchToggle = document.getElementById("searchToggle");
const shelves = document.querySelectorAll("[data-shelf]");
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");

if (searchInput && searchEmptyState) {
  document.querySelectorAll(".media-card img").forEach((image) => {
    image.alt = "Artwork placeholder";
  });

  function updateSearchResults() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCards = 0;

    shelves.forEach((shelf) => {
      const cards = shelf.querySelectorAll(".media-card, .community-card");
      let visibleShelfCards = 0;

      cards.forEach((card) => {
        const matches = card.textContent.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) visibleShelfCards += 1;
      });

      shelf.hidden = visibleShelfCards === 0;
      visibleCards += visibleShelfCards;
    });

    searchEmptyState.hidden = !query || visibleCards > 0;
  }

  searchInput.addEventListener("input", updateSearchResults);

  function setSearchOpen(isOpen) {
    searchBar?.classList.toggle("is-open", isOpen);
    searchToggle?.setAttribute("aria-expanded", String(isOpen));
    searchToggle?.setAttribute("aria-label", isOpen ? "Close search" : "Open search");
    searchInput.tabIndex = isOpen ? 0 : -1;

    if (isOpen) {
      searchInput.focus();
    } else {
      searchInput.value = "";
      updateSearchResults();
    }
  }

  searchToggle?.addEventListener("click", () => {
    setSearchOpen(!searchBar?.classList.contains("is-open"));
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setSearchOpen(false);
      searchToggle?.focus();
    }
  });
}

if (navToggle && primaryNavigation) {
  function setNavigationOpen(isOpen) {
    primaryNavigation.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    const icon = navToggle.querySelector("i");
    if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }

  navToggle.addEventListener("click", () => {
    setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      navToggle.focus();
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
  });

  window.matchMedia("(max-width: 820px)").addEventListener("change", (event) => {
    if (!event.matches) setNavigationOpen(false);
  });
}
