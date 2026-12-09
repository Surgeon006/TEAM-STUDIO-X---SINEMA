const subFeedback = document.getElementById("subFeedback");
const managePaymentBtn = document.getElementById("managePaymentBtn");
const viewInvoicesBtn = document.getElementById("viewInvoicesBtn");
const cancelPlanBtn = document.getElementById("cancelPlanBtn");
const planStatusBadge = document.getElementById("planStatusBadge");
const cancelNote = document.getElementById("cancelNote");

function showSubMessage(text) {
  if (!subFeedback) return;
  subFeedback.textContent = text;
  subFeedback.hidden = false;
}

if (managePaymentBtn) {
  managePaymentBtn.addEventListener("click", () => {
    showSubMessage("Payment method manager opened for your active card on file.");
  });
}

if (viewInvoicesBtn) {
  viewInvoicesBtn.addEventListener("click", () => {
    showSubMessage("Showing monthly invoices for Sinema Premium.");
  });
}

if (cancelPlanBtn && planStatusBadge && cancelNote) {
  cancelPlanBtn.addEventListener("click", () => {
    const isCancelled = planStatusBadge.textContent === "CANCELLED";
    if (!isCancelled) {
      planStatusBadge.textContent = "CANCELLED";
      planStatusBadge.classList.add("cancelled");
      cancelPlanBtn.textContent = "Resume plan";
      cancelNote.textContent = "Your subscription will end after 12 January 2027.";
      showSubMessage("Sinema Premium cancellation scheduled.");
    } else {
      planStatusBadge.textContent = "ACTIVE";
      planStatusBadge.classList.remove("cancelled");
      cancelPlanBtn.textContent = "Cancel plan";
      cancelNote.textContent = "You can cancel your subscription at any time";
      showSubMessage("Sinema Premium is active again.");
    }
  });
}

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

function setSearchOpen(isOpen) {
  searchBar.classList.toggle("is-open", isOpen);
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  searchToggle.setAttribute("aria-label", isOpen ? "Close search" : "Open search");
  searchInput.tabIndex = isOpen ? 0 : -1;

  if (isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = "";
  }
}

function setNavigationOpen(isOpen) {
  primaryNavigation.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navToggle.querySelector("i").className = isOpen
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}

searchToggle.addEventListener("click", () => {
  setSearchOpen(!searchBar.classList.contains("is-open"));
});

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