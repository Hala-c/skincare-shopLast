// js/main.js — GLOW UP Homepage (API version)
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("featuredProducts");
  if (!container) return;

  container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted)">Loading... ✨</div>`;

  const products = await loadFeaturedProducts();
  container.innerHTML = products.length
    ? products.map(buildProductCard).join("")
    : `<p style="grid-column:1/-1;text-align:center">No featured products found.</p>`;
});


  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const dashboardBtn = document.getElementById("dashboardBtn");

  if (token && role === "admin") {
    dashboardBtn.style.display = "inline-block";
  }

  document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");

  const el = document.getElementById("userGreeting");

  if (username && el) {
    el.textContent = `Hello, ${username} 👋`;
  }
});
  function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  window.location.href = "/login.html";
}

function shopNow() {
  const token = localStorage.getItem("token");

  if (token) {
    
    window.location.href = "products.html";
  } else {
   
    window.location.href = "register.html";
  }
}