/** Replaces a clicked video link with the privacy-enhanced YouTube player. */
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-youtube]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const player = document.createElement("iframe");
  player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1`;
  player.title = link.dataset.title ?? "";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.className = "absolute inset-0 h-full w-full";
  link.replaceWith(player);
  player.focus();
});
