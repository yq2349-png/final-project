// DOM queries (>=2) ✅
const yearSpan = document.getElementById("year");
const themeBtn = document.getElementById("themeBtn");
const tagline = document.getElementById("tagline");
const taglineBtn = document.getElementById("taglineBtn");
const filterSelect = document.getElementById("filterSelect");
const projectCards = document.querySelectorAll("[data-tag]");

// Update content ✅
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Event function + CSS change ✅
function toggleTheme() {
  document.body.classList.toggle("dark");
}
if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

// Event function + content update ✅
function rotateTagline() {
  if (!tagline) return;
  const options = [
    "I build data-driven projects and clean, accessible websites.",
    "Responsive layout first: mobile to desktop.",
    "Projects should show outcomes, not just tools."
  ];
  tagline.textContent = options[Math.floor(Math.random() * options.length)];
}
if (taglineBtn) taglineBtn.addEventListener("click", rotateTagline);

// Projects filter (extra DOM + interaction)
function applyFilter() {
  if (!filterSelect) return;
  const value = filterSelect.value;
  projectCards.forEach((card) => {
    const tag = card.getAttribute("data-tag");
    card.style.display = (value === "all" || value === tag) ? "block" : "none";
  });
}
if (filterSelect) filterSelect.addEventListener("change", applyFilter);
