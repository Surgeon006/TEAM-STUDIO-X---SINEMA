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
const loginEmail = document.getElementById("loginEmail");
const loginFeedback = document.getElementById("loginFeedback");
const loginButton = loginForm.querySelector('button[type="submit"]');

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginFeedback.hidden = true;
  loginFeedback.textContent = "";
  loginButton.disabled = true;

  try {
    const isAuthenticated = await window.SinemaAuth.verifyAccount(
      loginEmail.value,
      passwordInput.value
    );
    if (!isAuthenticated) {
      loginFeedback.textContent = "Incorrect email or password.";
      loginFeedback.hidden = false;
      return;
    }
    window.location.href = "home.html";
  } catch (error) {
    loginFeedback.textContent =
      error instanceof Error ? error.message : "Unable to verify your account. Please try again.";
    loginFeedback.hidden = false;
  } finally {
    loginButton.disabled = false;
  }
});