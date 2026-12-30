// Temporary probe: does the real YouTube player start after one tap?
import { chromium, devices, webkit } from "@playwright/test";
for (const [name, engine, device] of [["android", chromium, "Pixel 7"], ["iphone", webkit, "iPhone 15"], ["desktop", chromium, "Desktop Chrome"]]) {
  const browser = await engine.launch();
  const page = await (await browser.newContext(devices[device])).newPage();
  const states = [];
  await page.exposeFunction("report", (s) => states.push(s));
  await page.addInitScript(() => { if (top === self) addEventListener("message", ({ origin, data }) => { const m = String(data).match(/"playerState":(-?\d)|"event":"(onError|onReady|initialDelivery)"/); if (m) report(`${origin.replace("https://www.", "")}:${m[1] ?? m[2]}`); }); });
  page.on("console", (m) => m.type() === "error" && states.push("console " + m.text().slice(0, 140)));
  await page.goto("http://localhost:4321/videos");
  await page.locator("a[data-youtube]").nth(1).click();
  await page.waitForTimeout(12000);
  const frame = page.frames().find((f) => f.url().includes("youtube"));
  const info = await frame?.evaluate(() => ({ video: [...document.querySelectorAll("video")].map((v) => [v.paused, +v.currentTime.toFixed(1), v.readyState, v.muted]), text: document.body.innerText.replace(/\s+/g, " ").slice(0, 200) })).catch((e) => String(e).slice(0, 200));
  console.log("PROBE", name, frame?.url().slice(0, 140), JSON.stringify(info), [...new Set(states)].join(" | "));
  await browser.close();
}
