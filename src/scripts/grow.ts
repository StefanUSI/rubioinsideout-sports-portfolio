/** Names the picture of the chosen card, so that the browser lets it grow into the hero of the next page. */
import { prefetch } from "astro:prefetch";

const root = document.documentElement;
const name = (picture: HTMLElement | null | undefined) => {
  for (const named of document.querySelectorAll<HTMLElement>("[data-grow]")) named.style.viewTransitionName = "";
  root.classList.toggle("leaving", !!picture);
  if (picture) picture.style.viewTransitionName = "hero";
};
const pictureIn = (link: Element | null | undefined) => link?.querySelector<HTMLElement>("[data-grow]");

document.addEventListener("pointerdown", (event) => {
  const link = (event.target as Element).closest("a");
  if (link && pictureIn(link)) prefetch(link.href, { ignoreSlowConnection: true });
});
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
  name(pictureIn(link));
});

/** Coming back: the hero shrinks into the card of the sport that was left, if that is in sight. */
addEventListener("pagereveal", (event) => {
  name(undefined);
  const { viewTransition } = event as Event & { viewTransition?: { finished: Promise<void> } };
  const from = (window as { navigation?: { activation?: { from?: { url?: string } } } }).navigation?.activation?.from?.url;
  if (!viewTransition || !from || document.querySelector(".hero-fade")) return;
  const card = [...document.querySelectorAll<HTMLElement>("#sports [data-grow]")].find((picture) => picture.closest("a")!.href === from);
  const box = card?.getBoundingClientRect();
  if (!card || !box || box.bottom < 0 || box.top > innerHeight) return;
  card.style.viewTransitionName = "hero";
  void viewTransition.finished.finally(() => name(undefined));
});
