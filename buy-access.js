const checkoutEvents = {
  "championship-fight-night": {
    title: "Championship Fight Night",
    category: "Sports / Boxing · Pay-per-view",
    description: "Okafor vs Bello for the heavyweight title, live from the Eko Arena.",
    date: "Sat · 9:00 PM WAT",
    status: "Upcoming",
    price: 24.99,
    streamOpens: "8:30 PM WAT",
    image: "Championship Fight Night artwork.png",
    reference: "48213",
    inclusions: [
      "Live stream of the full event, HD",
      "Pre-fight commentary and post-fight press conference",
      "48-hour replay of the entire event",
      "Watch on up to 2 devices at once",
    ],
  },
  "afrobeats-live-after-dark": {
    title: "Afrobeats Live: Lagos after dark",
    category: "Concert · Pay-per-view",
    description: "Exclusive live concert stream from the Eko Convention Centre.",
    date: "Streaming now · Eko Convention Centre",
    status: "Live now",
    price: 14.99,
    streamOpens: "Now",
    image: "Afrobeats Live_ Lagos artwork.png",
    reference: "AFTERDARK",
    inclusions: [
      "Full live concert stream in HD",
      "Behind-the-scenes pre-show coverage",
      "48-hour replay of the entire event",
      "Watch on up to 2 devices at once",
    ],
  },
  "afrobeats-live-lagos": {
    title: "Afrobeats Live: Lagos",
    category: "Concert · Pay-per-view",
    description: "Live Afrobeats concert stream from Lagos.",
    date: "Streaming now",
    status: "Live now",
    price: 14.99,
    streamOpens: "Now",
    image: "Afrobeats Live_ Lagos artwork.png",
    reference: "AFROBEATS",
    inclusions: [
      "Full live concert stream in HD",
      "Behind-the-scenes pre-show coverage",
      "48-hour replay of the entire event",
      "Watch on up to 2 devices at once",
    ],
  },
  "friday-night-football": {
    title: "Friday Night Football",
    category: "Sports · Pay-per-view",
    description: "Matchday live coverage with real-time commentary.",
    date: "Matchday live",
    status: "Live now",
    price: 9.99,
    streamOpens: "Now",
    image: "Friday Night Football artwork.png",
    reference: "FRIDAYFOOTBALL",
    inclusions: [
      "Full match stream in HD",
      "Live match commentary",
      "48-hour replay of the match",
      "Watch on up to 2 devices at once",
    ],
  },
  "big-brother-naija": {
    title: "Big Brother Naija",
    category: "Reality · Pay-per-view",
    description: "Get access to the Big Brother Naija house live feed.",
    date: "24/7 live house feed",
    status: "Live now",
    price: 3.99,
    streamOpens: "Now",
    image: "Dancing with the Stars artwork.png",
    reference: "BBNAIJA",
    inclusions: [
      "24/7 live house feed",
      "Multiple camera angles",
      "Live highlights and house updates",
      "Watch on up to 2 devices at once",
    ],
  },
  "premiere-night-qa": {
    title: "Premiere night + live Q&A",
    category: "Film premiere · Pay-per-view",
    description: "Stream the red-carpet premiere with an exclusive cast and director Q&A.",
    date: "Live premiere · Date to be announced",
    status: "Upcoming",
    price: 12.99,
    streamOpens: "Before showtime",
    image: "Exclusive movie premiere artwork.png",
    reference: "PREMIEREQA",
    inclusions: [
      "Live red-carpet premiere screening",
      "Cast and director Q&A session",
      "48-hour replay of the event",
      "Watch on up to 2 devices at once",
    ],
  },
};

const checkoutEventId = new URLSearchParams(window.location.search).get("event");
const checkoutEvent = Object.hasOwn(checkoutEvents, checkoutEventId)
  ? checkoutEvents[checkoutEventId]
  : checkoutEvents["championship-fight-night"];
const checkoutProcessingFee = 0.75;
const checkoutVat = Math.round(checkoutEvent.price * 0.075 * 100) / 100;
const checkoutTotal = Math.round((checkoutEvent.price + checkoutProcessingFee + checkoutVat) * 100) / 100;
const checkoutReference = `DEMO-CIN-${checkoutEvent.reference}`;

function formatCheckoutAmount(amount) {
  return `$${amount.toFixed(2)}`;
}

function setCheckoutText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function setCheckoutImage(id, image, alt) {
  const element = document.getElementById(id);
  if (!element) return;
  element.src = image;
  element.alt = alt;
}

function updateCheckoutDetails() {
  setCheckoutText("selectedEventStatus", checkoutEvent.status);
  setCheckoutText("selectedEventTitle", checkoutEvent.title);
  setCheckoutText("selectedEventCategory", checkoutEvent.category);
  setCheckoutText("selectedEventDescription", checkoutEvent.description);
  setCheckoutText("selectedEventDate", checkoutEvent.date);
  setCheckoutText("orderEventTitle", checkoutEvent.title);
  setCheckoutText("orderEventDate", checkoutEvent.date);
  setCheckoutText("orderEventPrice", formatCheckoutAmount(checkoutEvent.price));
  setCheckoutText("orderProcessingFee", formatCheckoutAmount(checkoutProcessingFee));
  setCheckoutText("orderVat", formatCheckoutAmount(checkoutVat));
  setCheckoutText("orderTotal", formatCheckoutAmount(checkoutTotal));
  setCheckoutText("successEventTitle", checkoutEvent.title);
  setCheckoutText("successEventDate", checkoutEvent.date);
  setCheckoutText("successStreamOpens", checkoutEvent.streamOpens);
  setCheckoutText("successOrderReference", checkoutReference);
  setCheckoutText("bankTransferAmount", formatCheckoutAmount(checkoutTotal));
  setCheckoutText("bankTransferReference", checkoutReference);

  setCheckoutImage("selectedEventImage", checkoutEvent.image, checkoutEvent.title);
  setCheckoutImage("orderEventImage", checkoutEvent.image, "");
  setCheckoutImage("successEventImage", checkoutEvent.image, `${checkoutEvent.title} pass`);

  const inclusionList = document.getElementById("eventInclusions");
  if (inclusionList) {
    inclusionList.replaceChildren(...checkoutEvent.inclusions.map((inclusion) => {
      const item = document.createElement("li");
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-check";
      icon.setAttribute("aria-hidden", "true");
      item.append(icon, document.createTextNode(` ${inclusion}`));
      return item;
    }));
  }
}

updateCheckoutDetails();

const paymentRadios = [...document.querySelectorAll('input[name="payMethod"]')];
const cardPaymentForm = document.getElementById("cardPaymentForm");
const payNowBtn = document.getElementById("payNowBtn");
const bankDetailsDialog = document.getElementById("bankDetailsDialog");
const walletDialog = document.getElementById("walletDialog");
const walletRedirectStatus = document.getElementById("walletRedirectStatus");
let selectedPaymentMethod = null;

function setPaymentMethod(selectedRadio) {
  document.querySelectorAll(".method-box").forEach((box) => {
    const radio = box.querySelector('input[name="payMethod"]');
    box.classList.toggle("active", radio === selectedRadio);
  });

  const isCardSelected = selectedRadio.value === "card";
  selectedPaymentMethod = selectedRadio.value;
  if (payNowBtn) payNowBtn.disabled = !selectedPaymentMethod;

  if (cardPaymentForm) {
    cardPaymentForm.hidden = !isCardSelected;
    cardPaymentForm.setAttribute("aria-hidden", String(!isCardSelected));
    cardPaymentForm.querySelectorAll("input").forEach((input) => {
      input.required = isCardSelected;
    });
  }

  const cardRadio = paymentRadios.find((radio) => radio.value === "card");
  cardRadio?.setAttribute("aria-expanded", String(isCardSelected));

  if (selectedRadio.value === "bank" && bankDetailsDialog && !bankDetailsDialog.open) {
    walletDialog?.close();
    bankDetailsDialog.showModal();
  } else if (selectedRadio.value === "wallet" && walletDialog && !walletDialog.open) {
    bankDetailsDialog?.close();
    if (walletRedirectStatus) {
      walletRedirectStatus.textContent = "Wallet checkout requires a configured merchant payment endpoint.";
    }
    walletDialog.showModal();
  } else if (isCardSelected) {
    bankDetailsDialog?.close();
    walletDialog?.close();
  }
}

paymentRadios.forEach((radio) => {
  radio.addEventListener("change", () => setPaymentMethod(radio));
});

const initialPaymentMethod = paymentRadios.find((radio) => radio.checked);
if (initialPaymentMethod) setPaymentMethod(initialPaymentMethod);

const cardNumberInput = document.getElementById("cardNumber");
const cardExpiryInput = document.getElementById("cardExpiry");
const cardCvvInput = document.getElementById("cardCvv");

cardNumberInput?.addEventListener("input", () => {
  const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
  cardNumberInput.value = digits.match(/.{1,4}/g)?.join(" ") ?? "";
});

cardExpiryInput?.addEventListener("input", () => {
  const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
  cardExpiryInput.value = digits.length > 2
    ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
    : digits;
});

cardCvvInput?.addEventListener("input", () => {
  cardCvvInput.value = cardCvvInput.value.replace(/\D/g, "").slice(0, 4);
});

function closePaymentDialogFrom(button) {
  button.closest("dialog")?.close();
}

document.querySelectorAll(".payment-dialog-close, .payment-dialog-done").forEach((button) => {
  button.addEventListener("click", () => closePaymentDialogFrom(button));
});

[bankDetailsDialog, walletDialog].forEach((dialog) => {
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// Wallet checkouts must be created by a server-side endpoint; never place merchant tokens in this static page.
document.querySelectorAll(".wallet-provider").forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.walletProvider;
    const endpoint = window.SINEMA_PAYMENT_CHECKOUT_ENDPOINT;

    if (typeof endpoint !== "string" || !endpoint.trim()) {
      walletRedirectStatus.textContent =
        "Secure wallet checkout is not configured. Connect a server-side payment endpoint to continue.";
      return;
    }

    let checkoutUrl;
    try {
      checkoutUrl = new URL(endpoint, window.location.href);
    } catch (error) {
      walletRedirectStatus.textContent = "The secure wallet checkout endpoint is invalid.";
      return;
    }

    const isLocalDevelopment =
      checkoutUrl.protocol === "http:" &&
      checkoutUrl.origin === window.location.origin &&
      ["localhost", "127.0.0.1"].includes(window.location.hostname);
    if (checkoutUrl.protocol !== "https:" && !isLocalDevelopment) {
      walletRedirectStatus.textContent = "Wallet checkout must use a secure HTTPS endpoint.";
      return;
    }

    checkoutUrl.searchParams.set("provider", provider);
    window.location.assign(checkoutUrl.href);
  });
});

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

// Simulate a completed payment and show the confirmation as a modal card.
const paymentSuccessDialog = document.getElementById("paymentSuccessDialog");
const closeSuccessDialog = paymentSuccessDialog?.querySelector(".success-dialog-close");

closeSuccessDialog?.addEventListener("click", () => paymentSuccessDialog.close());
paymentSuccessDialog?.addEventListener("click", (event) => {
  if (event.target === paymentSuccessDialog) paymentSuccessDialog.close();
});

if (payNowBtn && paymentSuccessDialog) {
  payNowBtn.addEventListener("click", () => {
    if (payNowBtn.disabled || paymentSuccessDialog.open) return;

    const originalLabel = payNowBtn.textContent;
    payNowBtn.disabled = true;
    payNowBtn.setAttribute("aria-busy", "true");
    payNowBtn.textContent = "Processing...";

    window.setTimeout(() => {
      paymentSuccessDialog.showModal();
      payNowBtn.disabled = false;
      payNowBtn.removeAttribute("aria-busy");
      payNowBtn.textContent = originalLabel;
    }, 600);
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