/** Facts about the built files: no browser needed, so every page is covered. */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { videos } from "../src/data/videos";
import { allPages, german, paths, sports } from "./pages";

const origin = "https://www.rubioinsideout.ch";
const html = (path: string) => readFileSync(path === "/" ? "dist/index.html" : `dist${path}.html`, "utf8");
const match = (text: string, pattern: RegExp) => text.match(pattern)?.[1] ?? "";
const decode = (text: string) => text.replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
const visibleText = (path: string) => decode(html(path).replace(/<(script|style|template)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
const assets = readdirSync("dist/_astro");

test("[CONTENT-1] every sport has a complete page in both languages", () => {
  expect(sports.length).toBeGreaterThanOrEqual(13);
  for (const path of sports.flatMap((s) => [`/${s}`, `/de/${s}`])) {
    const page = html(path);
    expect(page.match(/<h1/g), path).toHaveLength(1);
    expect(page.match(/<dt/g), path).toHaveLength(4);
    expect(page, path).toContain('class="story"');
    const prefix = path.startsWith("/de") ? "/de" : "";
    expect(page, path).toContain(`href="${prefix || "/"}#sports"`);
    if (/pumpfoiling|viaferrata/.test(path)) expect(page.split("<aside")[1], path).toContain(`href="${prefix || "/"}#contact"`);
  }
});

test("[CONTENT-2] the home page links to every discipline", () => {
  for (const [home, prefix] of [["/", ""], ["/de", "/de"]] as const) {
    const section = html(home).split('id="sports"')[1]!.split("</section>")[0]!;
    for (const id of ["handstands", ...sports]) expect(section).toContain(`href="${prefix}/${id}"`);
  }
});

test("[CONTENT-4] the video library lists every catalogued video", () => {
  const page = html("/videos");
  for (const { id } of videos) expect(page).toContain(`data-youtube="${id}"`);
  for (const { sport } of videos) expect(sports).toContain(sport);
});

test("[NAV-1] every page offers the same navigation", () => {
  for (const path of allPages) {
    const page = html(path);
    const prefix = path.startsWith("/de") ? "/de" : "";
    for (const link of ["/handstands", "/videos", "/services", ...sports.map((s) => `/${s}`)]) expect(page, path).toContain(`href="${prefix}${link}"`);
    expect(page, path).toContain(`href="${prefix || "/"}#about"`);
  }
});

test("[I18N-1] pages declare their language and link to their counterpart", () => {
  for (const path of paths) {
    for (const [page, lang] of [[path, "en"], [german(path), "de"]] as const) {
      const text = html(page);
      expect(text).toContain(`<html lang="${lang}"`);
      expect(text).toContain(`hreflang="en" href="${origin}${path}"`);
      expect(text).toContain(`hreflang="de" href="${origin}${german(path)}"`);
      expect(text).toMatch(new RegExp(`<a href="${path}" hreflang="en"`));
      expect(text).toMatch(new RegExp(`<a href="${german(path)}" hreflang="de"`));
    }
  }
});

test("[I18N-2] German pages carry no English interface text and no raw keys", () => {
  const english = ["What You Need", "Related", "The art of", "All sports", "About Me", "Get in Touch", "Send Message", "Filter by", "Skip to content", "All Rights Reserved", "Mental Game", "Get in touch", "Select a sport"];
  for (const path of paths) {
    const text = visibleText(german(path));
    for (const phrase of english) expect(text, `${german(path)}: "${phrase}"`).not.toContain(phrase);
  }
  for (const path of allPages) expect(visibleText(path), path).not.toMatch(/\b(nav|home|skills|videos|services_page)\.[a-z]\w+|undefined|\[object/);
});

test("[MEDIA-5] published images carry no EXIF data", async () => {
  test.setTimeout(60_000);
  const images = assets.filter((f) => /\.(webp|avif|jpe?g|png)$/.test(f));
  expect(images.length).toBeGreaterThan(500);
  const tagged: string[] = [];
  for (let i = 0; i < images.length; i += 50) {
    await Promise.all(images.slice(i, i + 50).map(async (f) => { if ((await sharp(`dist/_astro/${f}`).metadata()).exif) tagged.push(f); }));
  }
  expect(tagged).toEqual([]);
});

test("[CONTACT-1] Netlify can recognise the form in both languages", () => {
  for (const path of ["/", "/de"]) expect(html(path)).toMatch(/<form name="contact" method="POST" action="[^"]*\/thanks" data-netlify="true" netlify-honeypot="bot-field"/);
});

test("[SEO-1] titles, descriptions, canonical addresses and share images are sound", () => {
  for (const group of [paths, paths.map(german)]) {
    const titles = new Set<string>(), descriptions = new Set<string>();
    for (const path of group) {
      const page = html(path);
      const title = decode(match(page, /<title>([^<]+)/)), description = decode(match(page, /name="description" content="([^"]+)/));
      expect(title.length, path).toBeLessThanOrEqual(60);
      expect(description.length, path).toBeLessThanOrEqual(155);
      expect(description.length, path).toBeGreaterThan(50);
      titles.add(title); descriptions.add(description);
      expect(page, path).toContain(`rel="canonical" href="${origin}${path}"`);
      const share = match(page, /og:image" content="([^"]+)/);
      expect(share, path).toContain(origin);
      expect(statSync(`dist${new URL(share).pathname}`).size, path).toBeGreaterThan(5_000);
    }
    expect(titles.size).toBe(group.length);
    expect(descriptions.size).toBe(group.length);
  }
});

test("[SEO-2] structured data parses and the sitemap is complete", () => {
  for (const path of allPages) {
    const { "@context": context, "@graph": graph } = JSON.parse(match(html(path), /<script type="application\/ld\+json">([\s\S]*?)<\/script>/)) as { "@context": string; "@graph": Record<string, unknown>[] };
    expect(context).toBe("https://schema.org");
    const types = graph.map((node) => node["@type"]);
    expect(types, path).toEqual(expect.arrayContaining(["Person", "WebSite", ["/", "/de"].includes(path) ? "ProfilePage" : "WebPage"]));
    expect(graph.find((node) => node["@type"] === "Person")).toMatchObject({ name: "Stefan Carlen", alternateName: "RubioInsideOut" });
  }
  const listed = [...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]!).pathname);
  expect(listed.sort()).toEqual([...allPages].sort());
});

test("[SEO-4] headings name the topic in the language of the page", () => {
  const heading = (path: string, level: 1 | 2) => decode((html(path).match(new RegExp(`<h${level}[^>]*>([\\s\\S]*?)</h${level}>`))?.[1] ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
  const names = { "/skiing": "Alpine Skiing", "/iceskating": "Ice Skating", "/viaferrata": "Via Ferrata", "/snowboarding": "Snowboarding", "/handstands": "Handstands", "/de/skiing": "Skifahren", "/de/snowboarding": "Snowboarden", "/de/viaferrata": "Klettersteig", "/de/iceskating": "Eislaufen", "/de/freediving": "Freitauchen", "/de/mountaineering": "Bergsteigen", "/de/weightlifting": "Gewichtheben", "/de/handstands": "Handstände" };
  for (const [path, name] of Object.entries(names)) expect(heading(path, 1), path).toBe(name);
  expect(heading("/de/pumpfoiling", 2)).toContain("Pumpfoiling in Lugano und Pumpfoils zum Mieten");
  expect(heading("/skiing", 2)).toContain("Skiing in Saas-Fee");
  expect(visibleText("/")).toContain("I'm Stefan Carlen, a multi-sport athlete from Switzerland");
  expect(visibleText("/de")).toContain("Ich bin Stefan Carlen, Multisportler aus der Schweiz");
});

test("[SEO-5] texts link to other pages, and offers name page and place", () => {
  const story = (path: string) => html(path).split('class="story"')[1]!.split("</div>")[0]!;
  expect(story("/iceskating")).toContain('href="/inlineskating"');
  expect(story("/de/snowboarding")).toContain('href="/de/skiing"');
  expect(html("/")).toMatch(/Stefan Carlen, a multi-sport athlete[\s\S]{0,900}href="\/pumpfoiling"/);
  for (const path of allPages) expect(visibleText(path), path).not.toMatch(/\]\([a-z/]+\)/);
  const offers = html("/services");
  expect(offers).toContain('"url":"https://www.rubioinsideout.ch/pumpfoiling"');
  expect(offers).toContain('"areaServed":{"@type":"City","name":"Lugano"}');
});

test("[SEO-3] AI assistants can read the site", () => {
  const robots = readFileSync("dist/robots.txt", "utf8");
  expect(robots).toContain("Allow: /");
  expect(robots).not.toContain("Disallow");
  const overview = readFileSync("dist/llms.txt", "utf8");
  for (const [, address] of overview.matchAll(/\]\((https:\/\/www\.rubioinsideout\.ch[^)#]*)/g)) {
    const path = new URL(address!).pathname;
    expect(allPages, path).toContain(path);
  }
  for (const sport of sports) expect(overview).toContain(`${origin}/${sport})`);
  // The story is in the delivered HTML, not added by a script.
  expect(visibleText("/freediving")).toContain("I reached 30 metres by pulling myself down the rope");
});

test("[GALLERY-3] photos with a known place are captioned with it", () => {
  expect(visibleText("/handstands")).toContain("Machu Picchu, Peru, 2023");
  expect(visibleText("/handstands")).toContain("El Junco, Galápagos, Ecuador, 2023");
  const captions = [...html("/handstands").matchAll(/alt="Handstand: ([^"]+)"/g)].map((m) => m[1]!);
  expect(new Set(captions.slice(0, 20)).size, "openers are all different places").toBe(20);
  expect(html("/de/handstands")).toContain('alt="Handstand: Tatacoa-Wüste, Kolumbien, 2023"');
});

test("[PERF-1] JavaScript stays under 15 KB compressed per page", () => {
  /** Follows static imports, because a page pays for those as well. */
  const collect = (file: string, seen = new Set<string>()): Set<string> => {
    if (seen.has(file)) return seen;
    seen.add(file);
    for (const [, dep] of readFileSync(`dist/_astro/${file}`, "utf8").matchAll(/(?:from|import)\s*"\.\/([^"]+\.js)"/g)) collect(dep!, seen);
    return seen;
  };
  for (const path of allPages) {
    const files = new Set<string>();
    for (const [, file] of html(path).matchAll(/<script[^>]+src="\/_astro\/([^"]+)"/g)) collect(file!, files);
    const size = [...files].reduce((sum, f) => sum + gzipSync(readFileSync(`dist/_astro/${f}`)).length, 0);
    expect(size, path).toBeLessThan(15_000);
  }
});

test("[PERF-3] hero clips stay small", () => {
  const clips = assets.filter((f) => f.endsWith(".mp4"));
  expect(clips.length).toBeGreaterThan(0);
  for (const f of clips) expect(statSync(`dist/_astro/${f}`).size, f).toBeLessThan(f.includes("-tall") ? 1_600_000 : 3_000_000);
});

test("[SEC-2] links that open a new tab are isolated", () => {
  for (const path of allPages) {
    for (const [tag] of html(path).matchAll(/<a [^>]*target="_blank"[^>]*>/g)) expect(tag, path).toContain('rel="noopener noreferrer"');
  }
});
