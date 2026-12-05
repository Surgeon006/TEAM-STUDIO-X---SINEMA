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

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "login.html";
});