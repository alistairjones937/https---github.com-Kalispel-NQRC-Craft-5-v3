const toggleBtn = document.querySelector(".nav-toggle");
const sideNav = document.getElementById("side-nav");
const backdrop = document.querySelector(".nav-backdrop");
const icon = toggleBtn?.querySelector("i");

function setOpen(isOpen) {
  document.body.classList.toggle("nav-open", isOpen);
  toggleBtn?.setAttribute("aria-expanded", String(isOpen));
  if (backdrop) backdrop.hidden = !isOpen;

  if (icon) {
    icon.classList.toggle("fa-bars", !isOpen);
    icon.classList.toggle("fa-xmark", isOpen);
  }
}

toggleBtn?.addEventListener("click", () => {
  const isOpen = document.body.classList.contains("nav-open");
  setOpen(!isOpen);
});

backdrop?.addEventListener("click", () => setOpen(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setOpen(false);
});

sideNav?.addEventListener("click", (e) => {
  if (e.target.closest("a")) setOpen(false);
});