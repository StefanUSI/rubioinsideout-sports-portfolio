import type { ImageMetadata } from "astro";

/** Resolves encoded hero clips (see media/clips.json) to their hashed URLs. */
const files = import.meta.glob<string>("../assets/video/*.mp4", { eager: true, query: "?url", import: "default" });
const stills = import.meta.glob<ImageMetadata>("../assets/video/*.jpg", { eager: true, import: "default" });

/** Where a clip was filmed; shown while it plays. */
const places: Record<string, string> = {
  skiing: "Saas-Fee, Switzerland", snowboarding: "Saas-Fee, Switzerland", "snowboarding-2": "Saas-Fee, Switzerland", "snowboarding-3": "Saas-Fee, Switzerland",
  iceskating: "Saas-Fee, Switzerland", "iceskating-2": "Saas-Fee, Switzerland", freediving: "Nusa Penida, Indonesia", pumpfoiling: "Lugano, Switzerland",
  "highlining-cusco": "Cusco, Peru", "inline-cusco": "Cusco, Peru", "surfskating-france": "Angresse, France", viaferrata: "San Salvatore, Lugano",
  mountaineering: "Huayna Potosí (6088 m), Bolivia",
  "handstand-chile": "Huilo-Huilo, Chile", "handstand-rio": "Rio de Janeiro, Brazil",
};

export interface Clip { wide: [av1: string, h264: string]; tall: [av1: string, h264: string]; label: string }

function find<T>(from: Record<string, T>, file: string): T {
  const found = from[`../assets/video/${file}`];
  if (!found) throw new Error(`Missing "${file}". Run: npm run media:video`);
  return found;
}

export const getClip = (name: string): Clip => ({
  wide: [find(files, `${name}-wide.av1.mp4`), find(files, `${name}-wide.h264.mp4`)],
  tall: [find(files, `${name}-tall.av1.mp4`), find(files, `${name}-tall.h264.mp4`)],
  // The line break only shows on the sport pages (see HeroMedia).
  label: (places[name] ?? "").replace(", ", ",\n"),
});

/** The frame that stands in for a clip until it plays. */
export const getStill = (name: string) => ({ wide: find(stills, `${name}-wide.jpg`), tall: find(stills, `${name}-tall.jpg`) });
