import type { ImageMetadata } from "astro";
import { places, type Region } from "../data/places";
import { spots, type Spot } from "../data/spots";
import type { Locale } from "./i18n";

export interface Photo { image: ImageMetadata; code: string; region: Region; year: number; upTo: boolean; spot?: Spot | undefined; area?: string | undefined; at: [lat: number, lon: number] }

const spotOf = new Map(spots.flatMap((spot) => spot.photos.map((photo) => [photo, spot] as const)));

const files = import.meta.glob<ImageMetadata>("../assets/handstands/*/*.{jpg,jpeg,png}", { eager: true, import: "default" });

/** Every photo in src/assets/handstands. The folder name (`2023-peru`) supplies year and place. */
const newestFirst: Photo[] = Object.entries(files)
  .map(([path, image]) => {
    const folder = path.split("/").at(-2)!;
    const [, year, name] = folder.match(/^(\d{4})-(.+)$/) ?? [];
    const place = name && places[name];
    if (!year || !place) throw new Error(`Gallery folder "${folder}" must be named <year>-<place>, with the place listed in src/data/places.ts`);
    const spot = spotOf.get(path.split("/").slice(-2).join("/"));
    return { path, image, code: place.code, region: place.region, year: Number(year), upTo: !!place.upTo, spot, area: place.area, at: spot?.at ?? place.at };
  })
  .sort((a, b) => b.year - a.year || a.path.localeCompare(b.path));

/** One photo of each named place opens the gallery, countries taking turns; all others follow, newest first. */
const onePerSpot = newestFirst.filter((p, i) => p.spot && newestFirst.findIndex((q) => q.spot === p.spot) === i);
const turn = (p: Photo) => onePerSpot.filter((q) => q.code === p.code).indexOf(p);
const openers = new Set([...onePerSpot].sort((a, b) => turn(a) - turn(b)));
export const photos: Photo[] = [...openers, ...newestFirst.filter((p) => !openers.has(p))];

const names = Object.fromEntries((["en", "de"] as const).map((l) => [l, new Intl.DisplayNames([l], { type: "region" })])) as Record<Locale, Intl.DisplayNames>;
export const countryName = (locale: Locale, code: string) => names[locale].of(code) ?? code;

/** "Machu Picchu, Peru, 2023" with as much of it as is known. */
export function caption(locale: Locale, { code, year, upTo, spot, area }: Photo): string {
  const t = locale === "de" ? { near: "bei ", upTo: "bis " } : { near: "near ", upTo: "up to " };
  const place = spot && (spot.near ? t.near : "") + spot.name[locale];
  const text = [place, area, countryName(locale, code), (upTo ? t.upTo : "") + year].filter(Boolean).join(", ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Fails the build when a listed photo has been renamed or removed. */
const known = new Set(Object.keys(files).map((path) => path.split("/").slice(-2).join("/")));
for (const photo of spotOf.keys()) if (!known.has(photo)) throw new Error(`src/data/spots.ts lists "${photo}", which is not in src/assets/handstands`);
