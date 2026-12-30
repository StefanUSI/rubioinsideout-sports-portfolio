/** Page-wide motion switch. Videos listen for the `motionchange` event. */
const root = document.documentElement;
for (const button of document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]")) {
  button.addEventListener("click", () => {
    const paused = root.dataset.motion !== "paused";
    root.dataset.motion = paused ? "paused" : "running";
    button.ariaLabel = (paused ? button.dataset.play : button.dataset.pause) ?? "";
    document.dispatchEvent(new Event("motionchange"));
  });
}
