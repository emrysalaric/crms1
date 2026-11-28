// ===============================
// MAHARLIKA TECH - EASY CUSTOMIZATION
// ===============================
const CONFIG = {
  companyName: "MAHARLIKA TECH",
  email: "hello@example.com",
  accent: "#b9d45a"
};

// Apply the settings above.
document.title = `${CONFIG.companyName} | Engineering the Future`;
document.documentElement.style.setProperty("--accent", CONFIG.accent);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("navLinks");

menuBtn?.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Change the contact email automatically.
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.href = `mailto:${CONFIG.email}`;
});
