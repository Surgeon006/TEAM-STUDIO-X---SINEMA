// Save email from hero CTA and proceed to Sign Up
const landingEmailForm = document.getElementById("landingEmailForm");
if (landingEmailForm) {
  landingEmailForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("landingEmail").value.trim();
    if (!email) return;

    localStorage.setItem("sinemaSignupEmail", email);
    window.location.href = "signup.html";
  });
}

// Left-to-right scrolling for Trending Now shelf
document.querySelectorAll("[data-shelf]").forEach((shelf) => {
  const track = shelf.querySelector(".trending-track");

  if (!track) return;

  track.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    },
    { passive: false }
  );
});

// Newsletter subscription in footer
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