const menuButton = document.querySelector(".site-nav-toggle");
const siteNav = document.getElementById("site-nav");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

menuButton.closest("header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

siteNav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || menuButton.getAttribute("aria-expanded") !== "true") return;

  setMenuOpen(false);
  if (link.pathname === location.pathname && link.hash) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  }
});
