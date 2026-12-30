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

test("[CONTENT-5] cards name the disciplines a sport covers", async ({ page }) => {
  await page.goto("/");
  for (const note of ["Juggling, Poi, Rope Jumping", "Longboarding, Pumptrack", "Freeskating, Aggressive, Wizard"]) await expect(page.locator("#sports").getByText(note)).toBeVisible();
  await expect(page.locator("#about").getByRole("link", { name: "RubioInsideOut" })).toHaveAttribute("href", "https://www.instagram.com/rubioinsideout/");
});

test("[CONTENT-7] the home page says where to find Stefan, and where he likely is now", async ({ page }) => {
  for (const [month, here] of [["01", "Saas-Fee"], ["07", "Lugano"], ["10", "Baden & Zurich"]] as const) {
    await page.clock.setFixedTime(new Date(`2027-${month}-15T12:00:00`));
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const section = page.locator("#where");
    for (const place of ["Saas-Fee", "Lugano", "Baden & Zurich", "In the World"]) await expect(section.getByRole("heading", { name: place })).toBeAttached();
    await expect(section.locator("li", { has: page.getByText("This time of year").filter({ visible: true }) }).getByRole("heading")).toHaveText(here);
  }
});

test("[CONTENT-6] certificates name who issued them", async ({ page }) => {
  for (const [path, level] of [["/freediving", "AIDA Level 2"], ["/snowboarding", "SSBS Level 2"], ["/skiing", "Swiss Snowsports & SSBS"], ["/de/skiing", "Swiss Snowsports & SSBS"]] as const) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.getByText(level, { exact: true })).toBeVisible();
  }
});

test("[LAYOUT-5] sport pages show the place small and on two lines", async ({ page }) => {
  await page.goto("/freediving", { waitUntil: "domcontentloaded" });
  const label = page.locator("[data-clip-label]");
  await expect(label).toHaveText("Nusa Penida, Indonesia", { timeout: 15_000 });
  const { lines, size, align } = await label.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return { lines: new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size, size: parseFloat(getComputedStyle(el).fontSize), align: getComputedStyle(el).textAlign };
  });
  expect(lines).toBe(2);
  expect(align).toBe("left");
  expect(size).toBeLessThanOrEqual(10);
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

const playing = (page: Page) => video(page).evaluate((v: HTMLVideoElement) => (v.currentSrc || v.querySelector("source")!.src).match(/([\w-]+)-(?:wide|tall)/)![1]!);
/** Taps the left (0.25) or right (0.75) half of the hero, below the headline. */
async function tapHero(page: Page, x: number) {
  const box = (await page.locator(".hero-media").boundingBox())!;
  await page.mouse.click(box.x + box.width * x, box.y + box.height * 0.8);
}

test("[MEDIA-1] right half: another clip, left half: the one before, and on when a clip ends", async ({ page }) => {
  await page.goto("/");
  const shown = async () => { await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 }); return playing(page); };
  const first = await shown();
  await tapHero(page, 0.75);
  await expect.poll(() => playing(page)).not.toBe(first);
  const second = await shown();
  await tapHero(page, 0.75);
  await expect.poll(() => playing(page)).not.toBe(second);
  await shown();
  await tapHero(page, 0.25);
  await expect.poll(() => playing(page)).toBe(second);
  await shown();
  await tapHero(page, 0.25);
  await expect.poll(() => playing(page)).toBe(first);
  await shown();
  await expect(page.locator("[data-clip-label]")).toHaveText(/\w+,\s\w+|^$/);
  await video(page).evaluate((v: HTMLVideoElement) => { v.currentTime = v.duration - 0.05; });
  await expect.poll(() => playing(page)).not.toBe(first);
  // Replaced clips are cleaned up instead of piling up.
  await expect(page.locator("hero-clip video")).toHaveCount(1, { timeout: 15_000 });
  // The two halves are real buttons without anything to see.
  for (const name of ["Another video", "Previous video"]) await expect(page.getByRole("button", { name })).toHaveText("");
});

test("[MEDIA-8] sports with footage play it, below or beside the title", async ({ page }) => {
  test.setTimeout(90_000);
  for (const path of ["/iceskating", "/weightlifting", "/freediving", "/pumpfoiling", "/inlineskating", "/handstands", "/skiing"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(video(page), path).toHaveClass(/shown/, { timeout: 15_000 });
    expect(await video(page).evaluate((v: HTMLVideoElement) => !v.paused && (v.loop || v.closest("section")!.querySelectorAll("[data-step]").length === 2)), path).toBe(true);
    const [media, title] = await Promise.all([page.locator(".hero-media").boundingBox(), page.locator("h1").boundingBox()]);
    expect(title!.y, path).toBeGreaterThan(media!.y + media!.height * (isPhone() ? 0.8 : 0.6));
  }
});

test("[MEDIA-1] visits start with different clips", async ({ page }) => {
  const first = new Set<string>();
  page.on("request", (r) => { if (r.url().endsWith(".mp4")) first.add(r.url()); });
  // Eleven clips: eight visits starting with the same one would mean the order is fixed.
  for (let visit = 0; visit < 8; visit++) { await page.goto("/"); await expect(video(page)).toBeAttached(); }
  expect(first.size).toBeGreaterThan(1);
});

test("[MEDIA-6] colour on hover with a mouse, plain colour on touch screens", async ({ page }) => {
  await page.goto("/");
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  const filter = (selector: string) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).filter);
  if (isPhone()) {
    for (const selector of ["hero-clip", ".hero .film", ".marquee a"]) expect(await filter(selector), selector).toBe("none");
    expect(await page.locator(".veil").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgba(0, 0, 0, 0)");
    expect(await page.locator("#videos a[data-youtube] > span").first().isVisible()).toBe(false);
  } else {
    await page.mouse.move(700, 850);
    await expect.poll(() => filter("hero-clip")).toBe("grayscale(1)");
    await page.mouse.move(900, 500);
    await expect.poll(() => filter("hero-clip")).toBe("none");
  }
});

test("[LAYOUT-3] on phones the headline leaves the video free and the quote does not wrap", async ({ page }) => {
  test.skip(!isPhone(), "phones only");
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const text = (selector: string) => page.locator(selector).evaluate((el) => { const range = document.createRange(); range.selectNodeContents(el); const box = range.getBoundingClientRect(); return { height: el.getBoundingClientRect().height - parseFloat(getComputedStyle(el).paddingTop), right: box.right, lines: new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top / 4))).size }; });
    const hero = (await page.locator(".hero").boundingBox())!;
    const headline = await text(".hero h1");
    expect(headline.lines, `${width}`).toBe(4);
    expect(headline.height, `${width}`).toBeLessThan(hero.height / 4);
    expect(headline.right, `${width}`).toBeLessThan(width / 2);
    const quote = await text("blockquote p");
    expect(quote.lines, `${width}`).toBe(2);
    expect(quote.right, `${width}`).toBeLessThanOrEqual(width);
    for (const path of ["/", "/de/legal"]) {
      if (path !== "/") await page.goto(path, { waitUntil: "domcontentloaded" });
      const notice = await text("footer p");
      expect(notice.lines, `${path} ${width}`).toBe(1);
      expect(notice.right, `${path} ${width}`).toBeLessThanOrEqual(width);
    }
  }
});

test("[NAV-6] the picture of a card grows into the hero", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium reports the animation");
  await page.addInitScript(() => addEventListener("pagereveal", (event) => {
    const { viewTransition } = event as Event & { viewTransition?: { ready: Promise<void> } };
    void viewTransition?.ready.then(() => {
      const group = document.getAnimations().find((a) => (a.effect as KeyframeEffect).pseudoElement === "::view-transition-group(hero)");
      (window as unknown as { grownFrom: number }).grownFrom = parseFloat(String((group?.effect as KeyframeEffect | undefined)?.getKeyframes()[0]!.width));
    });
  }));
  const grownFrom = () => page.evaluate(() => (window as unknown as { grownFrom?: number }).grownFrom ?? 0);
  await page.goto("/");
  const card = page.locator('#sports a[href="/surfskating"]');
  await card.scrollIntoViewIfNeeded();
  const width = (await card.locator("[data-grow]").boundingBox())!.width;
  await card.click();
  await expect(page).toHaveURL(/\/surfskating$/);
  await expect.poll(grownFrom).toBeGreaterThan(0);
  expect(Math.abs((await grownFrom()) - width)).toBeLessThan(4);
});

/** A finger moving across the page. Plain events, because Safari's engine has no way to make real ones in tests. */
const swipe = (page: Page, selector: string, from: [number, number], to: [number, number]) => page.locator(selector).first().evaluate(async (el, [from, to]) => {
  const send = (type: string, touches: object[]) => el.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { touches }));
  send("touchstart", [{ clientX: from[0], clientY: from[1] }]);
  for (let i = 1; i <= 8; i++) {
    await new Promise((r) => setTimeout(r, 15));
    send("touchmove", [{ clientX: from[0] + ((to[0] - from[0]) * i) / 8, clientY: from[1] + ((to[1] - from[1]) * i) / 8 }]);
  }
  send("touchend", []);
}, [from, to] as const);

test("[NAV-5] swiping leads from sport to sport", async ({ page }) => {
  test.skip(!isPhone(), "phones only");
  await page.goto("/de/skiing");
  await swipe(page, ".hero-title", [330, 400], [120, 410]);
  await expect(page).toHaveURL(/\/de\/snowboarding$/);
  await page.waitForLoadState();
  await swipe(page, ".story", [80, 400], [300, 390]);
  await expect(page).toHaveURL(/\/de\/skiing$/);
  await page.waitForLoadState();
  await swipe(page, ".hero-title", [80, 400], [300, 400]);
  await expect(page).toHaveURL(/\/de\/handstands$/);
  await page.waitForLoadState();
  await swipe(page, ".hero-title", [80, 400], [300, 400]);
  await expect(page, "in a circle").toHaveURL(/\/de\/viaferrata$/);
});

test("[NAV-5] other gestures do not leave the page", async ({ page }) => {
  test.skip(!isPhone(), "phones only");
  await page.goto("/skiing");
  await swipe(page, ".story", [200, 700], [180, 300]); // scrolling
  await swipe(page, ".story", [8, 400], [300, 400]); // the phone's back gesture
  await swipe(page, ".rail article", [330, 400], [100, 400]); // the row of videos
  await swipe(page, "header", [330, 40], [100, 40]);
  await page.waitForTimeout(600);
  await expect(page).toHaveURL(/\/skiing$/);
  await expect(page.locator("[data-swipe-sports]")).toBeHidden();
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

test("[LAYOUT-4] hero clips fill the whole width of any desktop", async ({ page }) => {
  test.skip(isPhone(), "desktop only");
  for (const [width, height] of [[1440, 800], [1920, 700], [2560, 1000]] as const) {
    await page.setViewportSize({ width, height });
    for (const path of ["/snowboarding", "/skiing", "/handstands"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
      const hero = (await page.locator(".hero-media").boundingBox())!;
      const box = (await video(page).boundingBox())!;
      expect(box.x, path).toBe(0);
      expect(box.width, path).toBe(hero.width);
      expect(await video(page).evaluate((v) => { const s = getComputedStyle(v); return [s.maskImage, s.filter, s.objectFit]; })).toEqual(["none", "none", "cover"]);
      expect(await video(page).evaluate((v: HTMLVideoElement) => Math.min(1, v.clientHeight / v.clientWidth / (v.videoHeight / v.videoWidth))), `${path} at ${width}x${height}`).toBeGreaterThan(0.75);
      const title = () => page.locator("h1").evaluate((h) => h.getBoundingClientRect());
      expect((await title()).bottom, "the title is in sight at once").toBeLessThan(height);
      expect((await title()).top).toBeGreaterThan(height / 2);
    }
  }
});

test("[LAYOUT-2] large monitors get a larger layout", async ({ page }) => {
  test.skip(isPhone(), "desktop only");
  await page.setViewportSize({ width: 2560, height: 1440 });
  await page.goto("/");
  expect((await page.locator("#sports").boundingBox())!.width).toBeGreaterThan(1700);
});

/** Horizontal position of the photo banner. */
const banner = (page: Page) => page.locator(".marquee > div").evaluate((el) => el.getBoundingClientRect().x);

test("[MEDIA-2] reduced motion: effects stay on phones and stop on computers, videos and banner always run", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  const before = await banner(page);
  await expect.poll(() => banner(page)).toBeLessThan(before - 1);
  for (const path of ["/skiing", "/freediving"]) {
    await page.goto(path);
    await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
    const moving = await page.locator(".effect").evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
    if (isPhone()) expect(moving, path).toBeGreaterThan(10);
    else expect(moving, path).toBe(0);
  }
});

test("[MEDIA-10] the photo banner can be dragged both ways without opening a sport", async ({ page }) => {
  test.skip(isPhone(), "the mouse; a finger uses the same code");
  await page.goto("/");
  const box = (await page.locator(".marquee").evaluate((el) => { el.scrollIntoView({ block: "center", behavior: "instant" }); return el.getBoundingClientRect().toJSON(); })) as DOMRect;
  const y = box.y + box.height / 2;
  for (const by of [-300, 300]) {
    await page.mouse.move(700, y);
    const before = await banner(page);
    await page.mouse.down();
    await page.mouse.move(700 + by, y, { steps: 10 });
    await page.waitForTimeout(150); // held still: no flick
    const moved = (await banner(page)) - before;
    await page.mouse.up();
    const round = await page.locator(".marquee > div").evaluate((el: HTMLElement) => el.offsetWidth / 2);
    // It repeats after half its width, so moving by d looks the same as by d minus one round.
    expect(Math.min(...[-round, 0, round].map((turn) => Math.abs(moved + turn - by))), `${by}`).toBeLessThan(12);
    await expect(page).toHaveURL(/\/$/);
  }
  await page.locator(".marquee a").nth(3).click();
  await expect(page).not.toHaveURL(/\/$/);
});

test("[MEDIA-9] holding a finger or the mouse button freezes the video", async ({ page }) => {
  for (const path of ["/snowboarding", "/skiing"]) {
    await page.goto(path);
    await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
    const state = () => video(page).evaluate((v: HTMLVideoElement) => ({ paused: v.paused, time: v.currentTime, file: v.currentSrc }));
    const box = (await page.locator(".hero-media").boundingBox())!;
    const at = { clientX: box.width * 0.7, clientY: box.height * 0.4, button: 0, isPrimary: true, pointerType: isPhone() ? "touch" : "mouse", bubbles: true, detail: 1 };
    const target = page.locator(".hero-media");
    if (isPhone()) await target.dispatchEvent("pointerdown", at);
    else { await page.mouse.move(at.clientX, at.clientY); await page.mouse.down(); }
    await expect.poll(async () => (await state()).paused).toBe(true);
    const frozen = await state();
    await page.waitForTimeout(500);
    expect((await state()).time, "stands still").toBe(frozen.time);
    if (isPhone()) { await target.dispatchEvent("pointerup", at); await target.dispatchEvent("click", at); }
    else await page.mouse.up();
    await expect.poll(async () => (await state()).paused).toBe(false);
    await page.waitForTimeout(300);
    expect((await state()).file, "the same clip goes on").toBe(frozen.file);
  }
});

test("[MEDIA-7] refused autoplay: the first touch starts the video", async ({ page }) => {
  // What battery savers do: playing is allowed only after the visitor has touched the page.
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let touched = false;
    addEventListener("pointerup", () => { touched = true; }, { capture: true });
    HTMLMediaElement.prototype.play = function () { return touched ? play.call(this) : Promise.reject(new DOMException("refused", "NotAllowedError")); };
  });
  for (const path of ["/", "/skiing"]) {
    await page.goto(path);
    await expect(video(page)).toBeAttached();
    if (path === "/") { const before = await banner(page); await expect.poll(() => banner(page)).toBeLessThan(before - 1); }
    await expect(video(page)).not.toHaveClass(/shown/);
    await tapHero(page, 0.6);
    await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  }
});

test("[MEDIA-7] impatient taps do not interrupt a loading clip", async ({ page }) => {
  const requested = new Set<string>(); // clip names, because a browser may need the second format
  await page.route("**/*.mp4", async (route) => { requested.add(route.request().url().match(/([\w-]+)-(?:wide|tall)/)![1]!); await new Promise((r) => setTimeout(r, 2500)); await route.continue().catch(() => {}); });
  await page.goto("/", { waitUntil: "domcontentloaded" }); // the load event would wait for the video
  await expect(video(page)).toBeAttached();
  await page.evaluate(() => { for (let tap = 0; tap < 4; tap++) document.querySelector<HTMLElement>('[data-step="1"]')!.click(); });
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  expect(requested.size).toBe(1);
});

test("[MEDIA-3] one control pauses all motion", async ({ page }) => {
  await page.goto("/skiing");
  await expect(video(page)).toHaveClass(/shown/, { timeout: 15_000 });
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity).length);
  expect(await running()).toBeGreaterThan(0);
  // Invisible until it has focus.
  const toggle = page.getByRole("button", { name: "Pause motion" });
  expect((await toggle.boundingBox())!.width).toBeLessThan(2);
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect.poll(running).toBe(0);
  expect(await video(page).evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.keyboard.press("Enter");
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
  await page.getByRole("button", { name: "Southeast Asia", exact: true }).click();
  await expect(lit).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Peru", exact: true })).toBeHidden();
  await page.getByRole("button", { name: "Vietnam", exact: true }).click();
  await expect(photos).toHaveCount(8);
  await expect(lit).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("8 photos");
  await page.getByRole("group", { name: "Filter by world area" }).getByRole("button", { name: "All" }).click();
  await expect(photos).toHaveCount(all);
});

test("[GALLERY-4] the map groups photos, flies closer and opens them", async ({ page }) => {
  await page.goto("/handstands");
  const markers = page.locator("photo-map .marker");
  const counts = async () => (await markers.evaluateAll((all) => all.map((m) => Number(m.ariaLabel!.match(/: (\d+) /)![1]))));
  const settled = () => expect(page.locator("photo-map")).not.toHaveAttribute("data-flying");
  const whole = page.getByRole("button", { name: "Whole map" });
  await expect(markers.first()).toBeVisible();
  const total = await page.locator("[data-photo]").count();
  const atFirst = await counts();
  expect(atFirst.reduce((a, b) => a + b, 0), "every photo is on the map").toBe(total);
  await expect(whole).toBeHidden();
  await markers.nth(atFirst.indexOf(Math.max(...atFirst))).click();
  await settled();
  await expect(whole).toBeVisible();
  expect(Math.max(...(await counts()))).toBeLessThan(Math.max(...atFirst));

  await page.getByRole("button", { name: "Vietnam", exact: true }).click();
  await settled();
  const bay = page.getByRole("button", { name: "Lan Ha Bay: 1 photo" });
  await bay.click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer.locator("p")).toContainText("Lan Ha Bay, Vietnam, 2022 · 1/1");
  await expect(viewer.getByRole("button", { name: "Next photo" })).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(bay).toBeFocused();
  await whole.click();
  await settled();
  expect((await counts()).reduce((a, b) => a + b, 0)).toBe(total);
  await expect(page.getByRole("status")).toHaveText(`${total} photos`);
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

test("[CONTACT-2] WhatsApp leads to a prepared contact form until there is a number", async ({ page }) => {
  for (const [path, words] of [["/services", "can we chat on WhatsApp"], ["/de/pumpfoiling", "können wir auf WhatsApp schreiben"]] as const) {
    await page.goto(path);
    expect(await page.content()).not.toContain("wa.me");
    await page.getByRole("link", { name: "WhatsApp" }).first().click();
    await expect(page).toHaveURL(/#whatsapp$/);
    await expect(page.locator("textarea[name=message]")).toHaveValue(new RegExp(words));
    await expect(page.locator("form[name=contact]")).toBeInViewport();
  }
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
      .filter((el) => !el.closest(".rail > *, .photo-map svg, .marquee, .effect, .loops, [popover], hero-clip, .sr-only") && el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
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
