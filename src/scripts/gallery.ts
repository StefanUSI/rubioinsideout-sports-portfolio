/** Region and country filter, map highlighting and the photo viewer. */
class PhotoGallery extends HTMLElement {
  #region = "";
  #country = "";
  #index = 0;
  #all<T extends Element = HTMLElement>(selector: string) { return [...this.querySelectorAll<T>(selector)]; }

  connectedCallback() {
    const dialog = this.querySelector("dialog")!;

    this.addEventListener("click", (event) => {
      const target = event.target as Element;
      const region = target.closest<HTMLElement>("button[data-region]");
      const country = target.closest<HTMLElement | SVGElement>("[data-country]");
      const photo = target.closest<HTMLAnchorElement>("[data-photo]");
      const step = target.closest<HTMLElement>("[data-step]");
      if (region) { this.#region = region.dataset.region!; this.#country = ""; this.#filter(); }
      else if (country) {
        this.#country = country.dataset.country!;
        // A country picked on the map may lie outside the chosen region.
        if (this.#country && !this.#countryChip(this.#country)?.dataset.in?.startsWith(this.#region)) this.#region = "";
        this.#filter();
      }
      else if (photo && !(event as MouseEvent).metaKey && !(event as MouseEvent).ctrlKey) {
        event.preventDefault();
        this.#show(this.#visible().indexOf(photo));
        dialog.showModal();
      }
      else if (step) this.#show(this.#index + Number(step.dataset.step));
      else if (target.closest("[data-close]") || (dialog.open && !target.closest("dialog img, dialog p"))) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") this.#show(this.#index + 1);
      if (event.key === "ArrowLeft") this.#show(this.#index - 1);
    });
    // Return to the photo last looked at, not just to the one that was opened.
    dialog.addEventListener("close", () => this.#visible()[this.#index]?.focus());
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
    for (const path of this.#all<SVGElement>("path[data-country]")) path.toggleAttribute("data-off", !active.has(path.dataset.country));
    for (const chip of this.#all("button[data-region]")) chip.ariaPressed = String(chip.dataset.region === this.#region);
    for (const chip of this.#all("button[data-country]")) {
      chip.ariaPressed = String(chip.dataset.country === this.#country);
      chip.hidden = !!chip.dataset.in && !!this.#region && chip.dataset.in !== this.#region;
    }
  }

  #show(index: number) {
    const list = this.#visible();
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
    this.querySelector("dialog p")!.textContent = `${link.innerText.trim()} · ${this.#index + 1}/${list.length}`;
  }
}
customElements.define("photo-gallery", PhotoGallery);
