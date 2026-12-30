/** Page-wide motion switch. Everything that moves follows <html data-motion> and the `motionchange` event. */
const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]");

export const isPaused = () => root.dataset.motion === "paused";

export function setMotion(running: boolean) {
  root.dataset.motion = running ? "running" : "paused";
  for (const button of buttons) button.ariaLabel = (running ? button.dataset.pause : button.dataset.play) ?? "";
  document.dispatchEvent(new Event("motionchange"));
}

for (const button of buttons) button.addEventListener("click", () => setMotion(isPaused()));
