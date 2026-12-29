interface MapNode { el: HTMLElement; id: string; phase: number }

class SynergyMap extends HTMLElement {
  #nodes: MapNode[] = [];
  #lines: SVGLineElement[] = [];
  #selected: string | undefined;
  #group = "all";
  #frame = 0;

  connectedCallback() {
    this.#nodes = [...this.querySelectorAll<HTMLElement>(".node")].map((el, i) => ({ el, id: el.dataset.sport!, phase: i * 1.7 }));
    this.#lines = [...this.querySelectorAll<SVGLineElement>("line")];

    this.addEventListener("click", (event) => {
      const target = (event.target as Element).closest<HTMLElement>("[data-sport], [data-group]");
      if (!target) return;
      if (target.dataset.group) { this.#group = target.dataset.group; this.#selected = undefined; }
      else this.#selected = this.#selected === target.dataset.sport ? undefined : target.dataset.sport;
      this.#render();
    });

    const phone = matchMedia("(max-width: 767px)");
    phone.addEventListener("change", () => this.#place(0));
    this.#place(0);

    // Float gently, but only while the map is on screen and motion is wanted.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = (time: number) => {
      if (document.documentElement.dataset.motion !== "paused") this.#place(time / 1000);
      this.#frame = requestAnimationFrame(tick);
    };
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(this.#frame);
      if (entry!.isIntersecting) this.#frame = requestAnimationFrame(tick);
    }).observe(this);
  }

  /** Moves nodes and their lines. Offsets are zero at `seconds = 0`. */
  #place(seconds: number) {
    const key = matchMedia("(max-width: 767px)").matches ? "phone" : "at";
    const at = new Map(this.#nodes.map(({ el, id, phase }) => {
      const [x, y] = el.dataset[key]!.split(",").map(Number) as [number, number];
      const point = seconds ? [x + Math.sin(seconds * 0.35 + phase) * 1.2, y + Math.cos(seconds * 0.3 + phase) * 1.6] as const : [x, y] as const;
      el.style.left = `${point[0]}%`;
      el.style.top = `${point[1]}%`;
      return [id, point];
    }));
    for (const line of this.#lines) {
      const [x1, y1] = at.get(line.dataset.a!)!;
      const [x2, y2] = at.get(line.dataset.b!)!;
      for (const [name, value] of Object.entries({ x1, y1, x2, y2 })) line.setAttribute(name, value.toFixed(2));
    }
  }

  #render() {
    const linked = new Map<string, string>();
    for (const line of this.#lines) {
      const { a, b } = line.dataset as { a: string; b: string };
      const touches = this.#selected === a || this.#selected === b;
      if (touches) linked.set(a === this.#selected ? b : a, line.classList.contains("direct") ? "direct" : "universal");
      line.toggleAttribute("data-on", touches);
      line.toggleAttribute("data-dim", this.#selected ? !touches : this.#group !== "all" && !this.#inGroup(a) && !this.#inGroup(b));
    }
    for (const { el, id } of this.#nodes) {
      el.ariaPressed = String(id === this.#selected);
      el.toggleAttribute("data-dim", this.#selected ? id !== this.#selected && !linked.has(id) : !this.#inGroup(id));
    }
    for (const chip of this.querySelectorAll<HTMLElement>("[data-group]")) chip.ariaPressed = String(!this.#selected && chip.dataset.group === this.#group);
    this.#describe(linked);
  }

  #inGroup(id: string) {
    return this.#group === "all" || this.#nodes.find((n) => n.id === id)?.el.dataset.in === this.#group;
  }

  /** Names the connections of the selected sport and links to them. */
  #describe(linked: Map<string, string>) {
    const result = this.querySelector("[data-result]")!;
    this.#hint ??= result.innerHTML;
    if (!this.#selected) { result.innerHTML = this.#hint; return; }

    const content = this.querySelector("template")!.content.cloneNode(true) as DocumentFragment;
    const link = (id: string) => {
      const { el } = this.#nodes.find((n) => n.id === id)!;
      return Object.assign(document.createElement("a"), { href: el.dataset.url!, textContent: el.querySelector(".name")!.textContent, className: "underline underline-offset-4" });
    };
    content.querySelector("p")!.append(link(this.#selected), ` ${this.dataset.connects}`);
    for (const list of content.querySelectorAll<HTMLElement>("dd")) {
      const ids = [...linked].filter(([, kind]) => kind === list.dataset.kind).map(([id]) => id);
      if (ids.length) list.append(...ids.map((id) => Object.assign(link(id), { className: "chip inline-flex items-center" })));
      else list.parentElement!.remove();
    }
    result.replaceChildren(content);
  }
  #hint: string | undefined;
}
customElements.define("synergy-map", SynergyMap);
