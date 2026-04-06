function showMessage(text, type) {
  const messageEl = document.getElementById("message");
  const overlay = document.getElementById("messageOverlay");
  if (!messageEl || !overlay) return;

  messageEl.textContent = text;
  messageEl.className = "message " + (type || "info");
  overlay.classList.remove("hidden");
  messageEl.classList.remove("hidden");

  // Auto-hide after 3 seconds
  setTimeout(() => {
    overlay.classList.add("hidden");
    messageEl.classList.add("hidden");
  }, 3000);
}

function login() {
  const emailInput = document.getElementById("emailInput");
  const passwordInput = document.getElementById("passwordInput");
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!password) {
    showMessage("Please enter your password.", "error");
    return;
  }

  if (loginLocal(email, password)) {
    window.location.href = "index.html";
  } else {
    showMessage("Login failed. Please check your credentials.", "error");
  }
}

document.getElementById("emailInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    login();
  }
});

document.getElementById("passwordInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    login();
  }
});

if (isLoggedIn()) {
  window.location.href = "index.html";
}