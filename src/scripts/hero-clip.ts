import type { Clip } from "../utils/clips";

const saveData = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
const wantsVideo = !matchMedia("(prefers-reduced-motion: reduce)").matches && !saveData?.saveData && !/2g/.test(saveData?.effectiveType ?? "");
const variant = matchMedia("(min-width: 768px)").matches ? "wide" : "tall";
const isPaused = () => document.documentElement.dataset.motion === "paused";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

class HeroClip extends HTMLElement {
  #clips: Clip[] = [];
  #queue: Clip[] = [];
  #current: Clip | undefined;
  #video: HTMLVideoElement | undefined;
  #visible = true;

  connectedCallback() {
    if (!wantsVideo) return;
    this.#clips = JSON.parse(this.dataset.clips ?? "[]");

    // The still image is the largest paint; do not compete with it.
    if (document.readyState === "complete") this.next();
    else addEventListener("load", () => this.next(), { once: true });

    new IntersectionObserver(([entry]) => { this.#visible = entry!.isIntersecting; this.#sync(); }).observe(this);
    document.addEventListener("motionchange", () => this.#sync());

    if ("loop" in this.dataset) {
      this.closest("section")?.addEventListener("click", (event) => {
        const control = (event.target as Element).closest("a, button");
        if (!control || control.matches("[data-next-clip]")) this.next();
      });
    }
  }

  /** Plays the next clip; none repeats before all have been shown, nor twice in a row. */
  next() {
    if (!this.#queue.length) {
      this.#queue = shuffle(this.#clips);
      if (this.#queue.length > 1 && this.#queue[0] === this.#current) this.#queue.push(this.#queue.shift()!);
    }
    this.#current = this.#queue.shift();
    if (this.#current) this.#load(this.#current);
  }

  #load(clip: Clip) {
    const video = document.createElement("video");
    video.muted = video.playsInline = true;
    for (const [i, type] of ['video/mp4; codecs="av01.0.05M.08"', "video/mp4"].entries()) {
      video.append(Object.assign(document.createElement("source"), { src: clip[variant][i], type }));
    }
    video.addEventListener("playing", () => {
      if (video !== this.#video) return; // skipped before it could start
      video.classList.add("shown");
      const label = this.closest("section")?.querySelector("[data-clip-label]");
      if (label && clip.label) label.textContent = clip.label;
      this.#colour(video);
      setTimeout(() => { while (video.previousElementSibling) video.previousElementSibling.remove(); }, 1000);
    }, { once: true });
    video.addEventListener("ended", () => {
      if (video !== this.#video) return;
      if ("loop" in this.dataset) return this.next();
      // Played once: fade back to the still image.
      video.classList.remove("shown");
      setTimeout(() => video.remove(), 1000);
    });
    this.#video = video;
    this.append(video);
    this.#sync();
  }

  /** On touch screens nothing can hover, so every clip starts grey and then turns to colour. */
  #colour(video: HTMLVideoElement) {
    const hero = this.closest<HTMLElement>("section")!;
    delete hero.dataset.colour;
    setTimeout(() => { if (video === this.#video) hero.dataset.colour = ""; }, 1200);
  }

  #sync() {
    if (this.#visible && !isPaused()) this.#video?.play().catch(() => { /* autoplay refused: the still image stays */ });
    else this.#video?.pause();
  }
}
customElements.define("hero-clip", HeroClip);
