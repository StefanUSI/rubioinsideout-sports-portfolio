/** The photo map (see PhotoMap.astro): groups places by the room they have on screen and flies between views. */
import type { Region } from "../data/places";

export interface MapPlace { x: number; y: number; code: string; region: Region; country: string; name: string; thumb: string; photos: number[] }
interface View { x: number; y: number; w: number; h: number }
interface Cluster { x: number; y: number; places: MapPlace[] }

/** How close the map goes, in its own units: about eleven degrees across, and with some surroundings for a chosen country. */
const CLOSEST = 30;
const COUNTRY = 75;
const WORLD = { x: -2.4, y: 236.6, w: 964.8, h: 502.8 };
/** Computers report reduced motion because somebody chose it, phones often merely to save battery. */
const jumps = matchMedia("(prefers-reduced-motion: reduce) and (hover: hover)");

export class PhotoMap extends HTMLElement {
  #places: MapPlace[] = JSON.parse(this.dataset.places ?? "[]");
  #shown = this.#places;
  /** What the view was fitted to, to do so again when the size changes. */
  #target = this.#places;
  #least = CLOSEST;
  #view: View = WORLD;
  #flight = 0;
  #svg = this.querySelector("svg")!;
  #markers = this.querySelector<HTMLElement>("[data-markers]")!;
  #whole = this.querySelector<HTMLElement>("[data-whole]")!;
  #hint = this.querySelector<HTMLElement>("[data-hint]")!;
  #stage = this.querySelector<HTMLElement>(".stage")!;
  #size = 44;

  connectedCallback() {
    new ResizeObserver(() => {
      this.#size = parseFloat(getComputedStyle(this).getPropertyValue("--size")) * parseFloat(getComputedStyle(document.documentElement).fontSize);
      cancelAnimationFrame(this.#flight);
      this.#set(this.#fit(this.#target, this.#least));
      this.#draw();
    }).observe(this.#stage);
  }

  /** Shows only these countries and flies to them; without any argument, everything. */
  focusOn(codes?: Set<string>) {
    this.#shown = codes ? this.#places.filter((p) => codes.has(p.code)) : this.#places;
    this.#fly(this.#shown, COUNTRY);
  }

  #fit(places: MapPlace[], least: number): View {
    const [width, height] = [this.#stage.clientWidth, this.#stage.clientHeight];
    const [xs, ys] = [places.map((p) => p.x), places.map((p) => p.y)];
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const room = this.#size * 1.8;
    const w = Math.min(WORLD.w, Math.max(least, ((right - left) * width) / (width - room), ((bottom - top) * width) / (height - room)));
    const h = (w * height) / width;
    const within = (value: number, from: number, to: number) => (to < from ? (from + to) / 2 : Math.min(to, Math.max(from, value)));
    return { x: within((left + right - w) / 2, WORLD.x, WORLD.x + WORLD.w - w), y: within((top + bottom - h) / 2, WORLD.y, WORLD.y + WORLD.h - h), w, h };
  }

  /** Merges the closest pair until all have enough room for their picture. */
  #cluster(places: MapPlace[], view: View): Cluster[] {
    const reach = ((this.#size + 4) * view.w) / this.#stage.clientWidth;
    const clusters: Cluster[] = places.map((p) => ({ x: p.x, y: p.y, places: [p] }));
    for (;;) {
      let best: [distance: number, a: number, b: number] = [reach, -1, -1];
      for (let a = 0; a < clusters.length; a++) for (let b = a + 1; b < clusters.length; b++) {
        const distance = Math.hypot(clusters[a]!.x - clusters[b]!.x, clusters[a]!.y - clusters[b]!.y);
        if (distance < best[0]) best = [distance, a, b];
      }
      if (best[1] < 0) return clusters;
      const [one, two] = [clusters[best[1]]!, clusters.splice(best[2], 1)[0]!];
      const [n, m] = [one.places.length, two.places.length];
      one.x = (one.x * n + two.x * m) / (n + m);
      one.y = (one.y * n + two.y * m) / (n + m);
      one.places.push(...two.places);
    }
  }

  #set(view: View) {
    this.#view = view;
    this.#svg.style.setProperty("--line", String(view.w / this.#stage.clientWidth)); // borders stay one pixel wide
    this.#svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
  }

  #fly(target: MapPlace[], least: number, then?: () => void) {
    this.#target = target;
    this.#least = least;
    cancelAnimationFrame(this.#flight);
    const [from, to] = [this.#view, this.#fit(target, least)];
    const arrive = () => { this.#set(to); this.#draw(); delete this.dataset.flying; then?.(); };
    if (jumps.matches) return arrive();
    this.dataset.flying = "";
    const start = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 700));
      if (t === 1) return arrive();
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      // The width changes by a constant factor, which looks like an even flight; the place on screen follows it.
      const w = from.w * (to.w / from.w) ** eased;
      const k = Math.abs(to.w - from.w) < 0.01 ? eased : (w - from.w) / (to.w - from.w);
      this.#set({ w, h: (w * to.h) / to.w, x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k });
      this.#flight = requestAnimationFrame(frame);
    };
    this.#flight = requestAnimationFrame(frame);
  }

  #draw() {
    const view = this.#view;
    this.#whole.hidden = this.#target === this.#places;
    this.#hint.hidden = !this.#whole.hidden;
    // Pictures that would be cut off at the edge are left out.
    const edge = (this.#size * 0.5 * view.w) / this.#stage.clientWidth;
    const clusters = this.#cluster(this.#shown, view).filter((c) => c.x > view.x + edge && c.x < view.x + view.w - edge && c.y > view.y + edge && c.y < view.y + view.h - edge);
    this.#markers.replaceChildren(...clusters.map((cluster, i) => {
      const places = cluster.places.sort((a, b) => a.photos[0]! - b.photos[0]!);
      const photos = places.flatMap((p) => p.photos);
      const names = new Set(places.map((p) => (places.length > 1 ? p.country : p.name)));
      const marker = Object.assign(document.createElement("button"), { type: "button", className: "marker", ariaLabel: `${[...names].join(", ")}: ${photos.length} ${photos.length > 1 ? this.dataset.many : this.dataset.one}` });
      marker.style.cssText = `left:${((cluster.x - view.x) / view.w) * 100}%;top:${((cluster.y - view.y) / view.h) * 100}%;--i:${i}`;
      marker.append(Object.assign(new Image(), { src: places[0]!.thumb, alt: "", decoding: "async", draggable: false }));
      if (photos.length > 1) marker.append(Object.assign(document.createElement("span"), { textContent: photos.length, ariaHidden: "true" }));
      marker.addEventListener("click", (event) => this.#choose(places, photos, marker, !event.detail));
      return marker;
    }));
  }

  /** Flies closer as long as that sets places apart; otherwise opens their photos. */
  #choose(places: MapPlace[], photos: number[], marker: HTMLElement, byKeyboard: boolean) {
    const closer = this.#fit(places, CLOSEST);
    if (places.length > 1 && closer.w < this.#view.w * 0.95 && this.#cluster(places, closer).length > 1) {
      this.#fly(places, CLOSEST, () => { if (byKeyboard) this.#markers.querySelector("button")?.focus(); });
    } else {
      this.dispatchEvent(new CustomEvent("photos", { bubbles: true, detail: { photos, marker } }));
    }
  }
}
customElements.define("photo-map", PhotoMap);
