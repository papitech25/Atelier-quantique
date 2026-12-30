const root = document.documentElement;
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const menuBackdrop = document.getElementById("menuBackdrop");
const siteMenu = document.getElementById("siteMenu");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  siteMenu.setAttribute("aria-hidden", String(!open));
  if (open) menuClose.focus();
  else menuToggle.focus();
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
menuClose.addEventListener("click", () => setMenu(false));
menuBackdrop.addEventListener("click", () => setMenu(false));
document.querySelectorAll(".menu-links a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => { if (event.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("atelier-theme");
if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;
themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("atelier-theme", next);
  themeToggle.setAttribute("aria-label", next === "dark" ? "Activer le thème clair" : "Activer le thème sombre");
});

document.querySelectorAll("[data-level]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-level]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelectorAll("[data-level-card]").forEach(card => {
      card.hidden = button.dataset.level !== "tous" && card.dataset.levelCard !== button.dataset.level;
    });
  });
});

const theta = document.getElementById("theta");
function updateQubit() {
  const angle = Number(theta.value);
  const p0 = Math.round(Math.cos(angle * Math.PI / 360) ** 2 * 100);
  const p1 = 100 - p0;
  document.getElementById("angleValue").textContent = `${angle}°`;
  document.getElementById("prob0").textContent = `${p0} %`;
  document.getElementById("prob1").textContent = `${p1} %`;
  document.getElementById("bar0").style.width = `${p0}%`;
  document.getElementById("bar1").style.width = `${p1}%`;
}
theta.addEventListener("input", updateQubit);
document.getElementById("year").textContent = new Date().getFullYear();

// Navigation via ancres : le menu se ferme également après un changement de rubrique.
