/** Pins the floating header and turns it solid once the visitor scrolls. */
const header = document.querySelector<HTMLElement>("[data-site-header][data-overlay]");
if (header) {
  const update = () => { header.dataset.pinned = scrollY > 20 ? "solid" : "clear"; };
  addEventListener("scroll", update, { passive: true });
  update();
}

/** Links to a section of the current page do not reload it, so close the menu by hand. */
const menu = document.getElementById("site-menu");
menu?.addEventListener("click", (event) => {
  if ((event.target as Element).closest("a")) menu.hidePopover();
});
