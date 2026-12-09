const resetEmailStorageKey = "sinemaResetEmail";

// Runs on password-reset.html
const resetRequestForm = document.getElementById("resetRequestForm");
if (resetRequestForm) {
  resetRequestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("resetEmail").value.trim();
    sessionStorage.setItem(resetEmailStorageKey, email);
    window.location.href = "reset-confirmation.html";
  });
}

const confirmationForm = document.getElementById("confirmResetEmailForm");
if (confirmationForm) {
  const submittedEmail = sessionStorage.getItem(resetEmailStorageKey);
  const confirmationEmailInput = document.getElementById("confirmResetEmail");
  const confirmationBanner = document.getElementById("confirmationBanner");
  const confirmedEmailEl = document.getElementById("confirmedEmail");

  if (!submittedEmail) {
    window.location.replace("password-reset.html");
  } else {
    confirmationEmailInput.addEventListener("input", () => {
      confirmationEmailInput.setCustomValidity("");
    });

    confirmationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const confirmedEmail = confirmationEmailInput.value.trim();
      if (confirmedEmail.toLowerCase() !== submittedEmail.toLowerCase()) {
        confirmationEmailInput.setCustomValidity(
          "Enter the same email address you used on the previous screen."
        );
        confirmationEmailInput.reportValidity();
        return;
      }

      confirmationEmailInput.setCustomValidity("");
      confirmedEmailEl.textContent = confirmedEmail;
      confirmationBanner.hidden = false;
      window.setTimeout(() => {
        window.location.href = "new-password.html";
      }, 2000);
    });
  }
}
