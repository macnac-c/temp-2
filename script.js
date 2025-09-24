document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
      errorMsg.innerText = "⚠️ Please enter both username and password!";
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include" // include cookies for Flask session
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        // ✅ Save username in localStorage
        localStorage.setItem("username", username);

        alert("✅ Login successful! Redirecting...");
        window.location.href = "home.html"; // redirect to homepage
      } else {
        errorMsg.innerText = data.message || "❌ Invalid username or password!";
      }
    } catch (error) {
      errorMsg.innerText = "⚠️ Server error: " + error.message;
      console.error("Login error:", error);
    }
  });
});