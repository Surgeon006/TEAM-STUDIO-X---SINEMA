const searchInput = document.getElementById("contentSearch");
const searchBar = document.querySelector(".search-bar");
const searchToggle = document.getElementById("searchToggle");
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");
const movieCards = [...document.querySelectorAll(".media-card")];
const shelves = [...document.querySelectorAll(".shelf-section")];
const genrePills = [...document.querySelectorAll(".genre-pill")];
let selectedGenre =
  genrePills.find((genrePill) => genrePill.classList.contains("active"))?.dataset.genre ??
  "all";

shelves.forEach((shelf) => {
  const track = shelf.querySelector(".horizontal-track");
  const prevBtn = shelf.querySelector(".prev-btn");
  const nextBtn = shelf.querySelector(".next-btn");

  if (!track) return;

  const getStep = () => Math.max(track.clientWidth * 0.75, 220);

  prevBtn?.addEventListener("click", () => {
    track.scrollBy({ left: -getStep(), behavior: "smooth" });
  });

  nextBtn?.addEventListener("click", () => {
    track.scrollBy({ left: getStep(), behavior: "smooth" });
  });

  track.addEventListener(
    "wheel",
    (event) => {
      if (
        event.shiftKey &&
        track.scrollWidth > track.clientWidth &&
        Math.abs(event.deltaY) > Math.abs(event.deltaX)
      ) {
        event.preventDefault();
        track.scrollLeft += event.deltaY;
      }
    },
    { passive: false }
  );
});

function selectGenre(selectedGenrePill) {
  selectedGenre = selectedGenrePill.dataset.genre;
  genrePills.forEach((genrePill) => {
    const isSelected = genrePill === selectedGenrePill;
    genrePill.classList.toggle("active", isSelected);
    genrePill.setAttribute("aria-pressed", String(isSelected));
  });
  updateSearchResults();
}

genrePills.forEach((genrePill) => {
  genrePill.addEventListener("click", () => selectGenre(genrePill));
});

const bannerTrack = document.getElementById("movieBannerTrack");
const bannerSlides = [...document.querySelectorAll("[data-banner-slide]")];
const bannerDots = [...document.querySelectorAll(".banner-dot")];

if (bannerTrack && bannerSlides.length > 1) {
  let currentBannerIndex = 0;
  let autoplayTimer;
  let scrollTimer;

  function setCurrentBanner(index) {
    currentBannerIndex = index;
    bannerDots.forEach((dot, dotIndex) => {
      const isCurrent = dotIndex === index;
      dot.classList.toggle("active", isCurrent);
      dot.setAttribute("aria-current", String(isCurrent));
    });
  }

  function goToBanner(index) {
    const nextIndex = index % bannerSlides.length;
    setCurrentBanner(nextIndex);
    bannerTrack.scrollTo({
      left: bannerSlides[nextIndex].offsetLeft,
      behavior: "smooth",
    });
  }

  function startBannerAutoplay() {
    window.clearInterval(autoplayTimer);
    if (document.hidden) return;

    autoplayTimer = window.setInterval(() => {
      goToBanner(currentBannerIndex + 1);
    }, 5000);
  }

  function syncBannerAfterScroll() {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      const nearestIndex = bannerSlides.reduce((closestIndex, slide, index) => {
        const distance = Math.abs(slide.offsetLeft - bannerTrack.scrollLeft);
        const closestDistance = Math.abs(
          bannerSlides[closestIndex].offsetLeft - bannerTrack.scrollLeft
        );
        return distance < closestDistance ? index : closestIndex;
      }, 0);

      setCurrentBanner(nearestIndex);
      startBannerAutoplay();
    }, 120);
  }

  bannerDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToBanner(index);
      startBannerAutoplay();
    });
  });

  bannerTrack.addEventListener("scroll", syncBannerAfterScroll, { passive: true });
  bannerTrack.addEventListener("pointerdown", () => {
    window.clearInterval(autoplayTimer);
  });
  document.addEventListener("visibilitychange", startBannerAutoplay);
  startBannerAutoplay();
}

function updateSearchResults() {
  const query = searchInput.value.trim().toLowerCase();

  movieCards.forEach((card) => {
    const imageAlt = card.querySelector("img")?.alt.toLowerCase() ?? "";
    const matchesSearch = `${card.textContent} ${imageAlt}`
      .toLowerCase()
      .includes(query);
    const cardGenres = card.dataset.genres?.split(/\s+/) ?? [];
    const matchesGenre =
      selectedGenre === "all" || cardGenres.includes(selectedGenre);
    card.hidden = !(matchesSearch && matchesGenre);
  });

  shelves.forEach((shelf) => {
    shelf.hidden = !shelf.querySelector(".media-card:not([hidden])");
  });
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
