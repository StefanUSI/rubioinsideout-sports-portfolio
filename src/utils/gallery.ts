import type { ImageMetadata } from "astro";
import { places, type Region } from "../data/places";
import type { Locale } from "./i18n";

export interface Photo { image: ImageMetadata; code: string; region: Region; year: number; upTo: boolean }

const files = import.meta.glob<ImageMetadata>("../assets/handstands/*/*.{jpg,jpeg,png}", { eager: true, import: "default" });

/** Every photo in src/assets/handstands, newest first. The folder name (`2023-peru`) supplies year and place. */
export const photos: Photo[] = Object.entries(files)
  .map(([path, image]) => {
    const folder = path.split("/").at(-2)!;
    const [, year, name] = folder.match(/^(\d{4})-(.+)$/) ?? [];
    const place = name && places[name];
    if (!year || !place) throw new Error(`Gallery folder "${folder}" must be named <year>-<place>, with the place listed in src/data/places.ts`);
    return { path, image, code: place.code, region: place.region, year: Number(year), upTo: !!place.upTo };
  })
  .sort((a, b) => b.year - a.year || a.path.localeCompare(b.path));

const names = Object.fromEntries((["en", "de"] as const).map((l) => [l, new Intl.DisplayNames([l], { type: "region" })])) as Record<Locale, Intl.DisplayNames>;
export const countryName = (locale: Locale, code: string) => names[locale].of(code) ?? code;
