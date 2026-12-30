/** The photo banner of the home page can be dragged and flicked in both directions; let go, it glides out and moves on. */
const banner = document.querySelector<HTMLElement>(".marquee");
const track = banner?.firstElementChild as HTMLElement | null;

if (banner && track) {
  let last: { x: number; time: number } | undefined;
  let start = 0;
  /** Pixels per millisecond. */
  let speed = 0;
  let gliding = 0;

  /** Moves the running animation along, so that it simply continues from wherever it is let go. */
  const move = (pixels: number) => {
    const animation = track.getAnimations()[0];
    const duration = Number(animation?.effect?.getComputedTiming().duration);
    if (!animation || !duration) return;
    // One round shifts the track by half its width, after which it looks the same again.
    const time = Number(animation.currentTime ?? 0) - (pixels / (track.offsetWidth / 2)) * duration;
    animation.currentTime = ((time % duration) + duration) % duration;
  };
  const glide = (before: number) => (now: number) => {
    const passed = Math.min(50, now - before);
    move(speed * passed);
    speed *= 0.996 ** passed;
    if (Math.abs(speed) > 0.02) gliding = requestAnimationFrame(glide(now));
    else delete banner.dataset.dragging;
  };

  banner.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    cancelAnimationFrame(gliding);
    last = { x: event.clientX, time: event.timeStamp };
    start = event.clientX;
    speed = 0;
  });
  addEventListener("pointermove", (event) => {
    if (!last || (!("dragging" in banner.dataset) && Math.abs(event.clientX - start) < 4)) return;
    banner.dataset.dragging = "";
    const passed = Math.max(1, event.timeStamp - last.time);
    move(event.clientX - last.x);
    speed = 0.7 * ((event.clientX - last.x) / passed) + 0.3 * speed;
    last = { x: event.clientX, time: event.timeStamp };
  });
  for (const type of ["pointerup", "pointercancel"] as const) addEventListener(type, (event) => {
    if (!last) return;
    if (event.timeStamp - last.time > 80) speed = 0; // held still before letting go
    last = undefined;
    gliding = requestAnimationFrame(glide(performance.now()));
  });
  // Dragging must neither pick up a picture nor open the sport below the pointer.
  banner.addEventListener("dragstart", (event) => event.preventDefault());
  banner.addEventListener("click", (event) => { if (Math.abs(event.clientX - start) > 4) event.preventDefault(); }, { capture: true });
}
