/** Region and country filter, the map that follows it, and the photo viewer. */
import type { PhotoMap } from "./photo-map";

class PhotoGallery extends HTMLElement {
  #region = "";
  #country = "";
  #index = 0;
  /** What the viewer leafs through: the filtered photos, or those of a place on the map. */
  #list: HTMLAnchorElement[] = [];
  #marker: HTMLElement | undefined;
  #all<T extends Element = HTMLElement>(selector: string) { return [...this.querySelectorAll<T>(selector)]; }

  connectedCallback() {
    const dialog = this.querySelector("dialog")!;

    this.addEventListener("click", (event) => {
      const target = event.target as Element;
      const region = target.closest<HTMLElement>("button[data-region]");
      const country = target.closest<HTMLElement | SVGElement>("[data-country]");
      const photo = target.closest<HTMLAnchorElement>("[data-photo]");
      const step = target.closest<HTMLElement>("[data-step]");
      if (target.closest("[data-whole]")) { this.#region = this.#country = ""; this.#filter(); }
      else if (region) { this.#region = region.dataset.region!; this.#country = ""; this.#filter(); }
      else if (country) {
        this.#country = country.dataset.country!;
        // A country picked on the map may lie outside the chosen region.
        if (this.#country && !this.#countryChip(this.#country)?.dataset.in?.startsWith(this.#region)) this.#region = "";
        this.#filter();
      }
      else if (photo && !(event as MouseEvent).metaKey && !(event as MouseEvent).ctrlKey) {
        event.preventDefault();
        this.#list = this.#visible();
        this.#marker = undefined;
        this.#show(this.#list.indexOf(photo));
        dialog.showModal();
      }
      else if (step) this.#show(this.#index + Number(step.dataset.step));
      else if (target.closest("dialog") && !target.closest("dialog img, dialog p")) dialog.close(); // the button, or beside the photo
    });
    this.addEventListener("photos", (event) => {
      const { photos, marker } = (event as CustomEvent<{ photos: number[]; marker: HTMLElement }>).detail;
      const all = this.#all<HTMLAnchorElement>("[data-photo]");
      this.#list = photos.map((index) => all[index]!);
      this.#marker = marker;
      this.#show(0);
      dialog.showModal();
    });
    let touch: Touch | undefined;
    dialog.addEventListener("touchstart", (event) => { touch = event.touches.length === 1 ? event.touches[0] : undefined; }, { passive: true });
    dialog.addEventListener("touchend", (event) => {
      const end = event.changedTouches[0]!;
      const x = touch ? end.clientX - touch.clientX : 0;
      if (touch && Math.abs(x) > 50 && Math.abs(x) > 1.5 * Math.abs(end.clientY - touch.clientY)) this.#show(this.#index - Math.sign(x));
      touch = undefined;
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") this.#show(this.#index + 1);
      if (event.key === "ArrowLeft") this.#show(this.#index - 1);
    });
    // Return to the photo last looked at, not just to the one that was opened.
    dialog.addEventListener("close", () => (this.#marker ?? this.#list[this.#index])?.focus());
  }

  #countryChip(code: string) { return this.#all("button[data-country]").find((b) => b.dataset.country === code); }
  #visible() { return this.#all<HTMLAnchorElement>("li:not([hidden]) > [data-photo]"); }

  #filter() {
    let count = 0;
    for (const li of this.#all("li[data-code]")) {
      li.hidden = (!!this.#country && li.dataset.code !== this.#country) || (!!this.#region && li.dataset.in !== this.#region);
      if (!li.hidden) count++;
    }
    this.querySelector("[data-count]")!.textContent = String(count);
    const active = new Set(this.#visible().map((a) => a.parentElement!.dataset.code));
    this.querySelector<PhotoMap>("photo-map")!.focusOn(this.#country || this.#region ? active as Set<string> : undefined);
    for (const path of this.#all<SVGElement>("path[data-country]")) path.toggleAttribute("data-off", !active.has(path.dataset.country));
    for (const chip of this.#all("button[data-region]")) chip.ariaPressed = String(chip.dataset.region === this.#region);
    for (const chip of this.#all("button[data-country]")) {
      chip.ariaPressed = String(chip.dataset.country === this.#country);
      chip.hidden = !!chip.dataset.in && !!this.#region && chip.dataset.in !== this.#region;
    }
  }

  #show(index: number) {
    const list = this.#list;
    this.#index = (index + list.length) % list.length;
    const link = list[this.#index]!;
    const alt = link.querySelector("img")!.alt;
    const image = this.querySelector<HTMLImageElement>("dialog img")!;
    // Show the thumbnail at once and swap in the large file when it has arrived.
    image.src = link.querySelector("img")!.currentSrc || link.href;
    image.alt = alt;
    const large = new Image();
    large.onload = () => { if (list[this.#index] === link) image.src = link.href; };
    large.src = link.href;
    for (const arrow of this.#all("dialog [data-step]")) arrow.hidden = list.length < 2;
    this.querySelector("dialog p")!.textContent = `${link.textContent!.trim()} · ${this.#index + 1}/${list.length}`;
  }
}
customElements.define("photo-gallery", PhotoGallery);
