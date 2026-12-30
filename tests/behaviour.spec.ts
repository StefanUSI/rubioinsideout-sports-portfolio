/** What a visitor experiences, on a desktop and on a phone. */
import AxeBuilder from "@axe-core/playwright";
import { devices, expect, test, type Page } from "@playwright/test";
import { templates } from "./pages";

const isPhone = () => !!test.info().project.use.isMobile;
const video = (page: Page) => page.locator("hero-clip video").last();

/** Scrolls through the page so that lazy images load and reveal animations run. */
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
  });
}

test("[CONTENT-3] timeline entries are all readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const entries = page.locator("section:has(> h2:text('The Journey')) li h3");
  expect(await entries.count()).toBeGreaterThan(8);
  for (const entry of await entries.all()) {
    await expect(entry).toBeVisible();
    expect(await entry.evaluate((el) => el.checkVisibility({ opacityProperty: true }))).toBe(true);
  }
});

test("[CONTENT-4] the video library filters by sport", async ({ page }) => {
  await page.goto("/videos");
  const cards = page.locator("[data-videos] > article");
  const total = await cards.filter({ visible: true }).count();
  await page.getByRole("button", { name: "Highlining" }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(total);
});

test("[NAV-1] the sports menu leads to a sport and the language switch keeps the page", async ({ page }) => {
  await page.goto("/services");
  if (isPhone()) await page.getByRole("button", { name: "Open menu" }).click();
  else await page.getByRole("button", { name: "Sports" }).click();
  await page.getByRole("link", { name: "Skiing" }).filter({ visible: true }).click();
  await expect(page).toHaveURL("/skiing");
  if (isPhone()) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "de", exact: true }).filter({ visible: true }).click();
  await expect(page).toHaveURL("/de/skiing");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("[NAV-2] the phone menu opens and closes", async ({ page }) => {
    test.skip(!isPhone(), "phones only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const services = page.locator("#site-menu").getByRole("link", { name: "Services" });
    await expect(services).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(services).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    await services.click();
    await expect(page).toHaveURL("/services");
  });
});

test("[NAV-3] unknown addresses answer with 404", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to the home page" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Zurück zur Startseite" })).toBeVisible();
});

test("[NAV-4] old addresses redirect permanently", async ({ request }) => {
  for (const [from, to] of [["/freeskating", "/inlineskating"], ["/videos/1snowboard", "/videos"], ["/videos/home_snowboarding", "/videos"], ["/sitemap.xml", "/sitemap-index.xml"]] as const) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location).toBe(to);
    expect((await request.get(to)).status(), to).toBe(200);
  }
});

test("[MEDIA-1] the home hero moves on when a clip ends and on click", async ({ page }) => {
  await page.goto("/");
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  const source = () => video(page).evaluate((v: HTMLVideoElement) => v.currentSrc || v.querySelector("source")!.src);
  const first = await source();
  await video(page).evaluate((v: HTMLVideoElement) => { v.currentTime = v.duration - 0.05; });
  await expect.poll(source).not.toBe(first);
  const second = await source();
  await page.getByRole("button", { name: "Next clip" }).click();
  await expect.poll(source).not.toBe(second);
  await expect(page.locator("[data-clip-label]")).toHaveText(/\w+, \w+/);
  // Replaced clips are cleaned up instead of piling up.
  await expect(page.locator("hero-clip video")).toHaveCount(1, { timeout: 15_000 });
});

test("[MEDIA-1] visits start with different clips", async ({ page }) => {
  const first = new Set<string>();
  page.on("request", (r) => { if (r.url().endsWith(".mp4")) first.add(r.url()); });
  // Eleven clips: eight visits starting with the same one would mean the order is fixed.
  for (let visit = 0; visit < 8; visit++) { await page.goto("/"); await expect(video(page)).toBeAttached(); }
  expect(first.size).toBeGreaterThan(1);
});

test("[MEDIA-6] the hero turns to colour, by hover or by itself on touch screens", async ({ page }) => {
  await page.goto("/");
  const filter = () => page.locator(".hero .film").last().evaluate((el) => getComputedStyle(el).filter);
  await page.mouse.move(700, 850);
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  if (isPhone()) {
    expect(await filter()).toContain("grayscale");
    await expect.poll(filter, { timeout: 8_000 }).toBe("none");
  } else {
    await page.waitForTimeout(3000);
    expect(await filter()).toBe("grayscale(1)");
    await page.mouse.move(700, 300);
    await expect.poll(filter).toBe("none");
  }
});

test("[LAYOUT-1] phones get a compact layout made for swiping", async ({ page }) => {
  test.skip(!isPhone(), "phones only");
  await page.goto("/");
  const [a, b, c] = await Promise.all([0, 1, 2].map((i) => page.locator("#sports li").nth(i).boundingBox()));
  expect(a!.y).toBeCloseTo(b!.y, 0);
  expect(c!.y).toBeGreaterThan(a!.y);
  const swipes = (selector: string) => page.locator(selector).evaluate((el) => el.scrollWidth > el.clientWidth + 50);
  expect(await swipes("#videos .rail")).toBe(true);
  await page.goto("/handstands");
  expect(await swipes("photo-gallery .rail >> nth=1")).toBe(true);
});

test("[LAYOUT-2] large monitors get a larger layout", async ({ page }) => {
  test.skip(isPhone(), "desktop only");
  await page.setViewportSize({ width: 2560, height: 1440 });
  await page.goto("/");
  expect((await page.locator("#sports").boundingBox())!.width).toBeGreaterThan(1700);
});

test("[MEDIA-2] no video loads for visitors who prefer less", async ({ browser }) => {
  for (const setup of ["reduced motion", "save data"]) {
    const page = await browser.newPage(setup === "reduced motion" ? { reducedMotion: "reduce" } : {});
    if (setup === "save data") await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true } }));
    const requested: string[] = [];
    page.on("request", (r) => { if (r.url().endsWith(".mp4")) requested.push(r.url()); });
    for (const path of ["/", "/skiing"]) { await page.goto(path); await page.waitForTimeout(500); }
    expect(requested, setup).toEqual([]);
    await page.close();
  }
});

test("[MEDIA-2] a play button starts the video on request", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/skiing"]) {
    await page.goto(path);
    await expect(page.locator("hero-clip video")).toHaveCount(0);
    await page.getByRole("button", { name: "Play video and motion" }).click();
    await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  }
});

test("[MEDIA-7] refused autoplay leaves a play button, and one tap starts the video", async ({ page }) => {
  // What battery savers do: playing is allowed only after the visitor has touched the page.
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let touched = false;
    addEventListener("click", () => { touched = true; }, { capture: true });
    HTMLMediaElement.prototype.play = function () { return touched ? play.call(this) : Promise.reject(new DOMException("refused", "NotAllowedError")); };
  });
  for (const path of ["/", "/skiing"]) {
    await page.goto(path);
    await expect(page.getByRole("button", { name: "Play video and motion" })).toBeVisible();
    await page.locator("h1").click();
    await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
    await expect(page.getByRole("button", { name: "Pause motion" })).toBeVisible();
  }
});

test("[MEDIA-7] impatient taps do not interrupt a loading clip", async ({ page }) => {
  const requested = new Set<string>(); // clip names, because a browser may need the second format
  await page.route("**/*.mp4", async (route) => { requested.add(route.request().url().match(/([\w-]+)-(?:wide|tall)/)![1]!); await new Promise((r) => setTimeout(r, 2500)); await route.continue().catch(() => {}); });
  await page.goto("/", { waitUntil: "domcontentloaded" }); // the load event would wait for the video
  await expect(video(page)).toBeAttached();
  await page.evaluate(() => { for (let tap = 0; tap < 4; tap++) document.querySelector("h1")!.click(); });
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  expect(requested.size).toBe(1);
});

test("[MEDIA-3] one control pauses all motion", async ({ page }) => {
  await page.goto("/skiing");
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity).length);
  expect(await running()).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Pause motion" }).click();
  await expect.poll(running).toBe(0);
  expect(await video(page).evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.getByRole("button", { name: "Play video and motion" }).click();
  await expect.poll(running).toBeGreaterThan(0);
});

test("[MEDIA-4] YouTube is contacted only after pressing play", async ({ page }) => {
  const foreign: string[] = [];
  // Stands in for YouTube: plays when told to and reports it, as the real player does.
  const player = `<script>let id; addEventListener("message", ({ data }) => { const m = JSON.parse(data); if (m.func === "playVideo") { document.title = "playing"; parent.postMessage('{"event":"infoDelivery","info":{"playerState":1}}', "*"); } })</script>`;
  await page.route(/^https:/, (route) => { foreign.push(route.request().url()); return route.fulfill({ contentType: "text/html", body: player }); });
  await page.goto("/videos");
  await scrollThrough(page);
  expect(foreign).toEqual([]);
  await page.getByRole("link", { name: /^Play / }).first().click();
  await expect(page.locator("iframe")).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  expect(foreign.every((url) => url.startsWith("https://www.youtube-nocookie.com/"))).toBe(true);
  expect(foreign.length).toBeGreaterThan(0);
  await expect.poll(() => page.frames().at(-1)!.title()).toBe("playing");
});

test("[GALLERY-1] photos filter by region and country, and the map follows", async ({ page }) => {
  await page.goto("/handstands");
  const photos = page.locator("photo-gallery li").filter({ visible: true });
  const lit = page.locator("photo-gallery path[data-country]:not([data-off])");
  const all = await photos.count();
  expect(all).toBeGreaterThan(150);
  await page.getByRole("button", { name: "Southeast Asia" }).click();
  await expect(lit).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Peru" })).toBeHidden();
  await page.getByRole("button", { name: "Vietnam" }).click();
  await expect(photos).toHaveCount(8);
  await expect(lit).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("8 photos");
  await page.getByRole("group", { name: "Filter by world area" }).getByRole("button", { name: "All" }).click();
  await expect(photos).toHaveCount(all);
});

test("[GALLERY-2] the photo viewer works by keyboard and returns focus", async ({ page }) => {
  await page.goto("/handstands");
  const links = page.locator("[data-photo]");
  await links.nth(0).focus();
  await page.keyboard.press("Enter");
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator("p")).toContainText("1/");
  await expect(viewer.locator("img")).toHaveJSProperty("src", new URL((await links.nth(0).getAttribute("href"))!, page.url()).href);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("p")).toContainText("2/");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  const total = await links.count();
  await expect(viewer.locator("p")).toContainText(`${total}/${total}`);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(links.nth(total - 1)).toBeFocused();
});

test("[SYNERGY-1] selecting a sport names and links its connections", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const map = page.locator("synergy-map");
  await map.getByRole("button", { name: "Skiing" }).click();
  const result = map.locator("[data-result]");
  await expect(result).toContainText("Skiing goes well with");
  await expect(result.locator('[data-kind="direct"] a')).toHaveText(["Snowboarding", "Inline Skating"]);
  await expect(result.getByRole("link", { name: "Snowboarding" })).toHaveAttribute("href", "/snowboarding");
  await map.getByRole("button", { name: "Skiing" }).click();
  await expect(result).toContainText("Select a sport");
});

test("[CONTACT-1] the form is labelled, recognisable and honest about the result", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator('form[name="contact"]');
  await expect(form.locator('input[name="form-name"]')).toHaveValue("contact");
  await form.getByLabel("Name").fill("Test");
  await form.getByLabel("Email").fill("test@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("A message");

  let body = "";
  let status = 500;
  await page.route("/", (route) => { if (route.request().method() !== "POST") return route.fallback(); body = route.request().postData() ?? ""; return route.fulfill({ status }); });
  await form.getByRole("button", { name: "Send Message" }).click();
  await expect(form.getByRole("status")).toHaveText("Something went wrong. Please try again.");
  await expect(form.getByLabel("Message")).toHaveValue("A message");

  status = 200;
  await form.getByRole("button", { name: "Send Message" }).click();
  await expect(form.getByRole("status")).toHaveText("Message sent successfully!");
  await expect(form.getByLabel("Message")).toHaveValue("");
  expect(Object.fromEntries(new URLSearchParams(body))).toMatchObject({ "form-name": "contact", from_name: "Test", from_email: "test@example.com", subject: "Hello", message: "A message", "bot-field": "" });
});

for (const path of templates) {
  test(`[A11Y-1] no WCAG AA violation on ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
}

test("[A11Y-2] no page scrolls sideways at 320 px", async ({ page }) => {
  test.skip(!isPhone(), "phones only");
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of [...templates, "/mountaineering", "/de/calisthenics", "/de/weightlifting", "/de/privacy", "/de/services"]) {
    await page.goto(path);
    const wide = await page.evaluate(() => [...document.querySelectorAll("main *, header *, footer *")]
      .filter((el) => !el.closest(".rail > *, .marquee, .effect, .loops, [popover], hero-clip, .sr-only") && el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .slice(0, 3).map((el) => `${el.tagName}.${el.className}`));
    expect(wide, path).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBe(0);
  }
});

test("[PERF-2] pages are light before any video", async ({ browser }) => {
  test.skip(!isPhone(), "phones only");
  for (const path of ["/", "/handstands", "/videos", "/services", "/skiing", "/viaferrata", "/inlineskating"]) {
    // A fresh context per page: nothing comes from the cache of the previous one.
    const context = await browser.newContext(devices["Pixel 7"]);
    const page = await context.newPage();
    await page.route("**/*.mp4", (route) => route.abort());
    const transfers: Promise<{ url: string; size: number; type: string }>[] = [];
    page.on("requestfinished", (r) => transfers.push(r.sizes().then((s) => ({ url: r.url(), size: s.responseBodySize + s.responseHeadersSize, type: r.resourceType() }))));
    await page.goto(path, { waitUntil: "networkidle" });
    // Browsers preload lazy images up to 2500 px ahead, depending on the connection. Count the worst case.
    await page.evaluate(() => { for (const img of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) if (img.getBoundingClientRect().top < innerHeight + 2500) img.loading = "eager"; });
    await page.waitForTimeout(500);
    await page.waitForLoadState("networkidle");
    const files = await Promise.all(transfers);
    expect(files.reduce((sum, f) => sum + f.size, 0), path).toBeLessThan(700_000);
    for (const { url, size } of files.filter((f) => f.type === "image")) expect(size, url).toBeLessThan(200_000);
    await context.close();
  }
});

test("[PERF-4] the layout stays put while loading and scrolling", async ({ page }) => {
  for (const path of ["/", "/skiing", "/handstands", "/videos"]) {
    await page.goto(path);
    await page.evaluate(() => {
      (window as unknown as { cls: number }).cls = 0;
      new PerformanceObserver((list) => { for (const e of list.getEntries() as (PerformanceEntry & { value: number })[]) (window as unknown as { cls: number }).cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    await scrollThrough(page);
    expect(await page.evaluate(() => (window as unknown as { cls: number }).cls), path).toBeLessThan(0.1);
  }
});

test("[PERF-5] hashed assets are cached for good", async ({ page, request }) => {
  await page.goto("/");
  const script = await page.locator('script[src^="/_astro/"]').first().getAttribute("src");
  expect((await request.get(script!)).headers()["cache-control"]).toContain("immutable");
});

test("[SEC-1] the content security policy is strict and never violated", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(`${page.url()}: ${m.text()}`); });
  page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`));
  for (const path of templates.filter((p) => p !== "/404")) {
    const policy = (await page.goto(path))!.headers()["content-security-policy"] ?? "";
    expect(policy).toMatch(/script-src 'self';/);
    await page.waitForLoadState("load");
  }
  expect(problems).toEqual([]);
});
