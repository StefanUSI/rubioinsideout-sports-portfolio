import type { Clip } from "../utils/clips";
import { isPaused, setMotion } from "./motion";

const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
/** These visitors get the still image and a play button instead of a video that starts by itself. */
const onRequestOnly = matchMedia("(prefers-reduced-motion: reduce)").matches || !!connection?.saveData || /2g/.test(connection?.effectiveType ?? "");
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

class HeroClip extends HTMLElement {
  #clips: Clip[] = [];
  #queue: Clip[] = [];
  #current: Clip | undefined;
  #video: HTMLVideoElement | undefined;
  #loading = false;
  #visible = true;
  #hero!: HTMLElement;

  connectedCallback() {
    this.#clips = JSON.parse(this.dataset.clips ?? "[]");
    this.#hero = this.closest("section")!;

    new IntersectionObserver(([entry]) => { this.#visible = entry!.isIntersecting; this.#sync(); }).observe(this);
    document.addEventListener("motionchange", () => {
      if (isPaused() || this.#video?.isConnected) this.#sync();
      else if (!this.#loading) this.next();
    });
    if ("loop" in this.dataset) {
      this.#hero.addEventListener("click", (event) => {
        const control = (event.target as Element).closest("a, button");
        if (control && !control.matches("[data-next-clip]")) return;
        if (isPaused()) setMotion(true);
        // Impatient taps must not throw away a clip that is still loading.
        else if (!this.#loading) this.next();
      });
    }

    this.#colour();
    if (onRequestOnly) return setMotion(false);
    // The still image comes first; the clip follows as soon as it is there.
    const still = this.#hero.querySelector("img");
    if (!still || still.complete) this.next();
    else for (const event of ["load", "error"]) still.addEventListener(event, () => { if (!this.#video) this.next(); }, { once: true });
  }

  /** Plays the next clip; none repeats before all have been shown, nor twice in a row. */
  next() {
    if (!this.#queue.length) {
      this.#queue = shuffle(this.#clips);
      if (this.#queue.length > 1 && this.#queue[0] === this.#current) this.#queue.push(this.#queue.shift()!);
    }
    this.#current = this.#queue.shift();
    if (this.#current) void this.#load(this.#current);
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
    video.preload = "auto";

    video.addEventListener("playing", () => {
      if (video !== this.#video) return; // skipped before it could start
      this.#loading = false;
      video.classList.add("shown");
      const label = this.#hero.querySelector("[data-clip-label]");
      if (label && clip.label) label.textContent = clip.label;
      this.#colour();
      setTimeout(() => { while (video.previousElementSibling) video.previousElementSibling.remove(); }, 1000);
    }, { once: true });
    video.addEventListener("ended", () => {
      if (video !== this.#video) return;
      if ("loop" in this.dataset) return this.next();
      // Played once: fade back to the still image.
      video.classList.remove("shown");
      setTimeout(() => video.remove(), 1000);
    });

    const [av1, h264] = clip[variant];
    const sources = [{ src: av1, type: AV1 }, { src: h264, type: H264 }];
    if (!(await prefersAv1)) sources.reverse();
    // A file that turns out to be undecodable: try the other format once.
    video.addEventListener("error", () => { video.replaceChildren(); video.src = sources[1]!.src; this.#sync(); }, { once: true });
    video.append(...sources.map((source) => Object.assign(document.createElement("source"), source)));
    this.append(video);
    this.#sync();
  }

  /** On touch screens nothing can hover, so the hero starts grey and then turns to colour, clip or not. */
  #colour() {
    delete this.#hero.dataset.colour;
    const video = this.#video;
    setTimeout(() => { if (video === this.#video) this.#hero.dataset.colour = ""; }, 1200);
  }

  #sync() {
    if (!this.#video?.isConnected) return;
    if (!this.#visible || isPaused()) return this.#video.pause();
    this.#video.play().catch((error: DOMException) => {
      if (error.name !== "NotAllowedError") return; // merely interrupted by the next clip
      // Autoplay refused, e.g. by a battery saver: offer the play button and start with the first touch.
      setMotion(false);
      document.addEventListener("click", (event) => { if (!(event.target as Element).closest("a, button")) setMotion(true); }, { once: true });
    });
  }
}
customElements.define("hero-clip", HeroClip);
