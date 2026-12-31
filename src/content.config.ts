import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const hex = z.string().regex(/^#[0-9a-f]{6}$/i);
const rating = z.number().int().min(1).max(5);

/** Text of a sport in one language. Both languages are mandatory. */
const text = z.strictObject({
  name: z.string(),
  /** The page title in two halves; the second one takes the accent colour. A space at the end of the first separates two words. */
  wordmark: z.tuple([z.string(), z.string()]),
  /** What the page is about and where, in words people search for. Stands above the heading. */
  topic: z.string(),
  /** Search result headline. */
  title: z.string().max(60),
  description: z.string().max(155),
  card: z.strictObject({ note: z.string().optional(), text: z.string() }),
  photoAlt: z.string(),
  /** Continues "The art of …" / "Die Kunst, …". */
  tagline: z.string(),
  /** Two parts; the second takes the accent colour. */
  heading: z.tuple([z.string(), z.string()]),
  /** `[words](sport)` links to another sport. */
  story: z.array(z.string()).min(1),
  gear: z.string(),
  certificate: z.strictObject({ level: z.string(), role: z.string(), text: z.string().optional() }).optional(),
});

const sports = defineCollection({
  loader: glob({ base: "src/content/sports", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.strictObject({
      order: z.number(),
      theme: z.strictObject({ bg: hex, accent: hex, tone: z.enum(["dark", "light"]) }),
      effect: z.enum(["none", "snow", "rain", "bubbles", "haze", "ripple", "orbit"]),
      photo: image(),
      /** Hero videos by name (media/clips.json). Without any, `hero` supplies a photo. */
      clips: z.array(z.string()).default([]),
      hero: image().optional(),
      /** CSS object-position that keeps the athlete in view when the hero is cropped. */
      focus: z.string().default("50% 50%"),
      waves: z.boolean().default(false),
      skills: z.strictObject({ strength: rating, endurance: rating, technique: rating, mentalGame: rating }),
      /** Sports to suggest next, by file name. */
      related: z.array(reference("sports")).min(2).max(3),
      /** Matching offer from src/data/services.ts. */
      service: z.enum(["coaching", "pumpfoil", "viaferrata"]).optional(),
      cities: z.array(z.strictObject({ name: z.string(), lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) })).optional(),
      en: text,
      de: text,
    }),
});

export const collections = { sports };
