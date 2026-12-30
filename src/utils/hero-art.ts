import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

/** Srcset for a hero still. Shared, so that a swipe preview and the page it leads to use the same files. */
export const heroSources = async (image: ImageMetadata, widths: number[], format: "avif" | "webp" = "avif") =>
  (await Promise.all(widths.map(async (width) => `${(await getImage({ src: image, width, format, quality: format === "avif" ? 48 : 60 })).src} ${width}w`))).join(", ");
