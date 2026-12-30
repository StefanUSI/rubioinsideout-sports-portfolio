import type { Clip } from "../utils/clips";
import { isPaused, setMotion } from "./motion";

const connection = (navigator as { connection?: { effectiveType?: string } }).connection;
/** On a crawling connection the still frame stays until the hero is tapped. */
const onRequestOnly = /2g/.test(connection?.effectiveType ?? "");
const variant = matchMedia("(min-width: 768px)").matches ? "wide" : "tall";

const AV1 = 'video/mp4; codecs="av01.0.05M.08"';
const H264 = 'video/mp4; codecs="avc1.64001f"';
/** AV1 files are smaller, but only worth it where the device decodes them in hardware. H.264 plays everywhere. */
const prefersAv1 = (async () => {
  const [width, height] = variant === "wide" ? [1600, 900] : [540, 960];
  try {
    const info = await navigator.mediaCapabilities.decodingInfo({ type: "file", video: { contentType: AV1, width, height, bitrate: 1_500_000, framerate: 30 } });
    return info.supported && info.smooth && info.powerEfficient;
  } catch {
    return false;
  }
})();

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

/** From here on a touch or a pressed mouse button freezes the picture; anything shorter may be the start of scrolling. */
const FREEZE_AFTER = 100;
/** Held longer than this, letting go only continues the clip. Anything shorter is a tap, which changes it. */
const HOLD = 300;

class HeroClip extends HTMLElement {
  #clips: Clip[] = [];
  #queue: Clip[] = [];
  #history: Clip[] = [];
  #current: Clip | undefined;
  #video: HTMLVideoElement | undefined;
  #loading = false;
  #visible = true;
  #waiting = false;
  #holding = false;
  /** The last press was a hold, so the click that follows it must not change the clip. */
  #held = false;
  #hero!: HTMLElement;

  connectedCallback() {
    this.#clips = JSON.parse(this.dataset.clips ?? "[]");
    this.#hero = this.closest("section")!;

    new IntersectionObserver(([entry]) => { this.#visible = entry!.isIntersecting; this.#sync(); }).observe(this);
    document.addEventListener("motionchange", () => {
      if (isPaused() || this.#video) this.#sync();
      else this.#step(1);
    });
    this.#hero.addEventListener("click", (event) => {
      if ((event.target as Element).closest("a, [data-motion-toggle]")) return;
      if (this.#held && event.detail) return void (this.#held = false);
      if (isPaused()) return setMotion(true);
      if (!this.#video) return this.#step(1);
      const half = (event.target as Element).closest<HTMLElement>("[data-step]");
      // Impatient taps must not throw away a clip that is still loading.
      if (half && !this.#loading) this.#step(Number(half.dataset.step));
    });

    this.#freezeOnHold();

    // Phones stop videos when the browser goes to the background.
    document.addEventListener("visibilitychange", () => this.#sync());
    if (onRequestOnly) return;
    // The still frame comes first; the clip follows as soon as it is there.
    const still = this.#hero.querySelector("img");
    if (!still || still.complete) this.#step(1);
    else for (const event of ["load", "error"]) still.addEventListener(event, () => { if (!this.#video) this.#step(1); }, { once: true });
  }

  #freezeOnHold() {
    let pressed = 0;
    let timer: ReturnType<typeof setTimeout>;
    let touch = false;
    this.#hero.addEventListener("pointerdown", (event) => {
      this.#held = false;
      if (event.button !== 0 || !event.isPrimary || (event.target as Element).closest("a, [data-motion-toggle]")) return;
      pressed = event.timeStamp;
      touch = event.pointerType !== "mouse";
      clearTimeout(timer);
      timer = setTimeout(() => { this.#holding = true; this.#hero.dataset.held = ""; this.#sync(); }, FREEZE_AFTER);
    });
    const release = (event: Event) => {
      if (!pressed) return;
      clearTimeout(timer);
      this.#held = this.#holding && event.timeStamp - pressed > HOLD;
      pressed = 0;
      this.#holding = false;
      delete this.#hero.dataset.held;
      this.#sync();
    };
    for (const type of ["pointerup", "pointercancel", "blur"]) window.addEventListener(type, release);
    // A long touch would open the phone's menu for videos. The right mouse button keeps working.
    this.#hero.addEventListener("contextmenu", (event) => { if (pressed && touch) event.preventDefault(); });
  }

  /** Forward: another clip at random. Back: the one before, as long as there is one. */
  #step(direction: number) {
    const before = direction < 0 ? this.#history.pop() : undefined;
    if (!before && direction > 0 && this.#current) this.#history.push(this.#current);
    this.#current = before ?? this.#draw();
    void this.#load(this.#current);
  }

  /** None repeats before all have been shown, nor twice in a row. */
  #draw(): Clip {
    if (!this.#queue.length) this.#queue = shuffle(this.#clips);
    if (this.#queue.length > 1 && this.#queue[0] === this.#current) this.#queue.push(this.#queue.shift()!);
    return this.#queue.shift()!;
  }

  async #load(clip: Clip) {
    this.#loading = true;
    const video = document.createElement("video");
    this.#video = video;
    // Give up waiting at some point, so that a tap can move on from a clip that never arrives.
    setTimeout(() => { if (video === this.#video) this.#loading = false; }, 8000);
    // As attributes, not only properties: some phones check these before they allow autoplay.
    for (const name of ["muted", "playsinline"]) video.setAttribute(name, "");
    video.muted = true;
    video.loop = this.#clips.length === 1;
    video.preload = "auto";

    video.addEventListener("playing", () => {
      if (video !== this.#video) return; // skipped before it could start
      this.#loading = false;
      video.classList.add("shown");
      const label = this.#hero.querySelector("[data-clip-label]");
      if (label) label.textContent = clip.label;
      setTimeout(() => { while (video.previousElementSibling) video.previousElementSibling.remove(); }, 700);
    }, { once: true });
    video.addEventListener("ended", () => { if (video === this.#video) this.#step(1); });

    const [av1, h264] = clip[variant];
    const sources = [{ src: av1, type: AV1 }, { src: h264, type: H264 }];
    if (!(await prefersAv1)) sources.reverse();
    // A file that turns out to be undecodable: try the other format once.
    video.addEventListener("error", () => { video.replaceChildren(); video.src = sources[1]!.src; this.#sync(); }, { once: true });
    video.append(...sources.map((source) => Object.assign(document.createElement("source"), source)));
    this.append(video);
    this.#sync();
  }

  #sync() {
    if (!this.#video?.isConnected) return;
    if (!this.#visible || this.#holding || isPaused()) return this.#video.pause();
    this.#video.play().catch((error: DOMException) => {
      if (error.name !== "NotAllowedError" || this.#waiting) return; // merely interrupted by the next clip
      // Autoplay refused, e.g. by a data saver: any first touch of the page starts it.
      this.#waiting = true;
      const start = new AbortController();
      for (const type of ["pointerup", "touchend", "keydown"]) document.addEventListener(type, () => { start.abort(); this.#waiting = false; this.#sync(); }, { signal: start.signal });
    });
  }
}
customElements.define("hero-clip", HeroClip);
