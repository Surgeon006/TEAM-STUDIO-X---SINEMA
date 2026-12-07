const toggleBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const eyeIcon = toggleBtn.querySelector("i");
const passwordChecks = {
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9\s]/,
};
const passwordCriteria = document.querySelectorAll("[data-password-criterion]");

function updatePasswordCriteria() {
  passwordCriteria.forEach((criterion) => {
    const check = passwordChecks[criterion.dataset.passwordCriterion];
    criterion.classList.toggle("is-valid", check.test(passwordInput.value));
  });
}

toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.setAttribute("aria-pressed", String(isHidden));
  eyeIcon.className = isHidden
    ? "fa-regular fa-eye"
    : "fa-regular fa-eye-slash";
});

passwordInput.addEventListener("input", updatePasswordCriteria);
updatePasswordCriteria();

const signupForm = document.querySelector(".signup-form");
const signupEmail = document.getElementById("signupEmail");
const signupFeedback = document.getElementById("signupFeedback");
const signupButton = signupForm.querySelector('button[type="submit"]');

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  signupFeedback.hidden = true;
  signupFeedback.textContent = "";
  signupButton.disabled = true;

  try {
    await window.SinemaAuth.registerAccount(signupEmail.value, passwordInput.value);
    window.location.href = "login.html";
  } catch (error) {
    signupFeedback.textContent =
      error instanceof Error ? error.message : "Unable to create your account. Please try again.";
    signupFeedback.hidden = false;
  } finally {
    signupButton.disabled = false;
  }
});