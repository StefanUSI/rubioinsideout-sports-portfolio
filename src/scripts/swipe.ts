/** Swiping between sports: to the left for the next one, to the right for the one before (see SwipeSports.astro). */
import { prefetch } from "astro:prefetch";

const root = document.querySelector<HTMLElement>("[data-swipe-sports]");

/** Swipes from the very edge belong to the phone, which goes back or forward in its history. */
const EDGE = 24;
/** Until the finger has moved this far, it might as well be a tap or a scroll. */
const SLOP = 12;

/** Rows such as the videos keep their own sideways scrolling. */
function scrollsSideways(element: Element | null): boolean {
  for (let el = element; el && el !== document.body; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
  }
  return false;
}

function enable(root: HTMLElement) {
  const pages = { prev: root.querySelector<HTMLAnchorElement>('[data-side="prev"]')!, next: root.querySelector<HTMLAnchorElement>('[data-side="next"]')! };
  let start: { x: number; y: number; time: number } | undefined;
  let page: HTMLAnchorElement | undefined;
  let moved = 0;
  let leaving = false;

  const loadPicture = ({ firstElementChild }: HTMLAnchorElement) => {
    const image = firstElementChild!.querySelector("img")!;
    if (image.dataset.srcset) image.srcset = image.dataset.srcset;
    delete image.dataset.srcset;
  };
  // The pictures of both neighbours are fetched once this page has nothing better to do.
  const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection?.saveData && !/2g|3g/.test(connection?.effectiveType ?? "")) {
    const later = () => setTimeout(() => Object.values(pages).forEach(loadPicture), 2500);
    if (document.readyState === "complete") later();
    else addEventListener("load", later);
  }

  const offset = () => (page === pages.next ? innerWidth + Math.min(0, moved) : -innerWidth + Math.max(0, moved));
  const reset = () => {
    for (const p of Object.values(pages)) { p.classList.remove("moving"); p.style.translate = ""; for (const a of p.getAnimations()) a.cancel(); }
    root.hidden = true;
    document.documentElement.classList.remove("leaving");
    page = start = undefined;
    moved = 0;
    leaving = false;
  };
  /** Lets go of the page: it either fills the screen or slides back out. */
  const settle = async (go: boolean) => {
    const target = page!;
    const from = offset();
    const to = go ? 0 : Math.sign(from) * innerWidth;
    leaving = true;
    start = undefined;
    // Not a CSS transition: this follows the finger, so it also runs for visitors who prefer less motion.
    await target.animate({ translate: [`${from}px`, `${to}px`] }, { duration: 120 + 130 * (Math.abs(to - from) / innerWidth), easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    if (!go) return reset();
    document.documentElement.classList.add("leaving");
    location.assign(target.href);
  };

  document.addEventListener("touchstart", (event) => {
    if (leaving) return;
    if (page) return void settle(false); // a second finger: rather a pinch
    const touch = event.touches[0]!;
    const target = event.target as Element;
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
    const allowed = event.touches.length === 1 && !zoomed && touch.clientX > EDGE && touch.clientX < innerWidth - EDGE && !target.closest("header, dialog, input, textarea, select") && !scrollsSideways(target);
    start = allowed ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp } : undefined;
  }, { passive: true });

  document.addEventListener("touchmove", (event) => {
    if (!start || leaving) return;
    const touch = event.touches[0]!;
    const [x, y] = [touch.clientX - start.x, touch.clientY - start.y];
    if (!page) {
      if (Math.max(Math.abs(x), Math.abs(y)) < SLOP) return;
      if (Math.abs(x) < 1.5 * Math.abs(y)) return void (start = undefined); // scrolling
      page = x < 0 ? pages.next : pages.prev;
      loadPicture(page);
      prefetch(page.href, { ignoreSlowConnection: true });
      root.hidden = false;
      page.classList.add("moving");
    }
    moved = x;
    page.style.translate = `${offset()}px`;
  }, { passive: true });

  document.addEventListener("touchend", (event) => {
    if (!page || !start || leaving) return void (start = undefined);
    const forward = page === pages.next ? -moved : moved;
    const speed = forward / Math.max(1, event.timeStamp - start.time);
    void settle(forward > innerWidth * 0.3 || (forward > 40 && speed > 0.35));
  });
  document.addEventListener("touchcancel", () => { if (page && !leaving) void settle(false); start = undefined; });

  // Coming back, browsers may show this page exactly as it was left: with the next one on top.
  addEventListener("pageshow", (event) => { if (event.persisted) reset(); });
}

if (root && matchMedia("(hover: none)").matches) enable(root);
