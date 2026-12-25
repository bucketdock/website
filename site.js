document.getElementById("y").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".nav-menu-btn");
const header = document.querySelector(".nav");
header.classList.add("has-menu");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("focusin", (event) => {
  if (!header.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
