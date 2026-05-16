// ── Mobile menu ──────────────────────────────
const burger = document.getElementById("burgerBtn");
const menu = document.getElementById("mobileMenu");
const close = document.getElementById("closeMenu");

burger.addEventListener("click", () => {
  menu.classList.add("is-open");
  burger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
});

function closeMenu() {
  menu.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

close.addEventListener("click", closeMenu);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
