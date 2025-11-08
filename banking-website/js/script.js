window.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("register-popup");
  const blur = document.getElementById("blur-overlay");

  const savedUser = localStorage.getItem("bank_user");
  const loggedUser = localStorage.getItem("logged_in_user");

  // If already logged in, go straight to dashboard

  if (loggedUser) {
    window.location.href = "dashboard.html";
    return;
  }

  // If no registered user, show registration popup
  if (!savedUser) {
    popup.style.display = "flex";
    blur.style.display = "block";
  }

  // Handle registration

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPass").value.trim();

    const newUser = {
      name,
      email,
      password: password,
      balance: 5000,
      transactions: [],
    };

    localStorage.setItem("bank_user", JSON.stringify(newUser));
    popup.style.display = "none";
    blur.style.display = "none";
    alert(`Welcome, ${name} ! Registration successful. You can now login.`);
  });

  // Handle Login

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value.trim();
    const user = JSON.parse(localStorage.getItem("bank_user") || "{}");

    if (user.email === email && user.password === pass) {
      localStorage.setItem("logged_in_user", email);
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password");
    }
  });
});
