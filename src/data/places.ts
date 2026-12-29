import type { Localized } from "../utils/i18n";

export const regions = {
  europe: { en: "Europe", de: "Europa" },
  "north-america": { en: "North America", de: "Nordamerika" },
  "central-america": { en: "Central America", de: "Mittelamerika" },
  "south-america": { en: "South America", de: "Südamerika" },
  "southeast-asia": { en: "Southeast Asia", de: "Südostasien" },
} satisfies Record<string, Localized>;
export type Region = keyof typeof regions;

/**
 * Places used in gallery folder names (`src/assets/handstands/<year>-<place>`).
 * `code` is the ISO country code; country names are derived from it.
 */
export const places: Record<string, { code: string; region: Region; upTo?: true; area?: string }> = {
  portugal: { code: "PT", region: "europe" },
  czechia: { code: "CZ", region: "europe" },
  italy: { code: "IT", region: "europe" },
  spain: { code: "ES", region: "europe" },
  // Collected over several years, so the caption reads "up to <year>".
  switzerland: { code: "CH", region: "europe", upTo: true },
  mexico: { code: "MX", region: "north-america" },
  guatemala: { code: "GT", region: "central-america" },
  "costa-rica": { code: "CR", region: "central-america" },
  panama: { code: "PA", region: "central-america" },
  colombia: { code: "CO", region: "south-america" },
  ecuador: { code: "EC", region: "south-america" },
  galapagos: { code: "EC", region: "south-america", area: "Galápagos" },
  peru: { code: "PE", region: "south-america" },
  bolivia: { code: "BO", region: "south-america" },
  thailand: { code: "TH", region: "southeast-asia" },
  cambodia: { code: "KH", region: "southeast-asia" },
  vietnam: { code: "VN", region: "southeast-asia" },
};
