document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorMessage = document.getElementById("error-message");
  const logoutButton = document.getElementById("logout");

  if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const response = await fetch("https://cartas-app.onrender.com/sigin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem("token", data.token);
          window.location.href = "dashboard.html";
        } else {
          errorMessage.textContent = "Usuário ou senha incorretos";
        }
      } catch (error) {
        errorMessage.textContent = "Erro ao tentar fazer login";
      }
    });
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", function (event) {
      event.preventDefault();
      localStorage.removeItem("token");
      window.location.href = "login.html";
    });
  }

  if (window.location.pathname.includes("ashboard.html")) {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "login.html";
    }
  }
});
