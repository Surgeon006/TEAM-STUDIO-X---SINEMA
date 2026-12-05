const toggleBtn = document.getElementById("toggleLoginPassword");
const passwordInput = document.getElementById("loginPassword");
const eyeIcon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  eyeIcon.className = isHidden
    ? "fa-regular fa-eye"
    : "fa-regular fa-eye-slash";
});

const loginForm = document.querySelector(".signup-form");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "home.html";
});