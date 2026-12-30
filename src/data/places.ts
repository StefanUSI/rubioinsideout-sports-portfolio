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
 * `code` is the ISO country code; country names are derived from it. `at` puts
 * photos on the map whose exact spot is not listed in spots.ts.
 */
export const places: Record<string, { code: string; region: Region; at: [lat: number, lon: number]; upTo?: true; area?: string }> = {
  portugal: { code: "PT", region: "europe", at: [39.6, -8.0] },
  czechia: { code: "CZ", region: "europe", at: [49.8, 15.4] },
  italy: { code: "IT", region: "europe", at: [42.8, 12.7] },
  spain: { code: "ES", region: "europe", at: [40.3, -3.6] },
  // Collected over several years, so the caption reads "up to <year>".
  switzerland: { code: "CH", region: "europe", at: [46.8, 8.2], upTo: true },
  mexico: { code: "MX", region: "north-america", at: [19.4, -99.1] },
  guatemala: { code: "GT", region: "central-america", at: [15.4, -90.4] },
  "costa-rica": { code: "CR", region: "central-america", at: [9.9, -84.1] },
  panama: { code: "PA", region: "central-america", at: [8.5, -80.1] },
  colombia: { code: "CO", region: "south-america", at: [4.6, -74.1] },
  ecuador: { code: "EC", region: "south-america", at: [-1.6, -78.7] },
  galapagos: { code: "EC", region: "south-america", at: [-0.6, -90.4], area: "Galápagos" },
  peru: { code: "PE", region: "south-america", at: [-11.0, -75.5] },
  bolivia: { code: "BO", region: "south-america", at: [-17.0, -65.0] },
  thailand: { code: "TH", region: "southeast-asia", at: [14.5, 100.9] },
  cambodia: { code: "KH", region: "southeast-asia", at: [12.6, 104.9] },
  vietnam: { code: "VN", region: "southeast-asia", at: [16.0, 107.8] },
};
