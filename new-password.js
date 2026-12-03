// Toggle password visibility for both inputs
document.querySelectorAll(".toggle-pw").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const icon = btn.querySelector("i");
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    icon.className = isHidden ? "fa-regular fa-eye" : "fa-regular fa-eye-slash";
  });
});

// Validate passwords and toggle banners on submit
const newPasswordForm = document.getElementById("newPasswordForm");
const successBanner = document.getElementById("passwordSuccessBanner");
const errorBanner = document.getElementById("passwordErrorBanner");

newPasswordForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const pw = document.getElementById("newPassword").value;
  const confirmPw = document.getElementById("confirmNewPassword").value;

  if (pw !== confirmPw) {
    successBanner.hidden = true;
    errorBanner.hidden = false;
    return;
  }

  errorBanner.hidden = true;
  successBanner.hidden = false;
  newPasswordForm.reset();
});