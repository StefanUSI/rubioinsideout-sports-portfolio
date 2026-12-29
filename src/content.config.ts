import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const hex = z.string().regex(/^#[0-9a-f]{6}$/i);
const rating = z.number().int().min(1).max(5);

/** Text of a sport in one language. Both languages are mandatory. */
const text = z.strictObject({
  name: z.string(),
  description: z.string().max(155),
  card: z.strictObject({ note: z.string().optional(), text: z.string() }),
  tagline: z.string(),
  heading: z.strictObject({ lead: z.string(), accent: z.string(), tail: z.string().optional() }),
  subheading: z.string().optional(),
  story: z.array(z.string()).min(1),
  gear: z.string(),
  returnLabel: z.string(),
  certificate: z.strictObject({ level: z.string(), role: z.string(), text: z.string() }).optional(),
});

const sports = defineCollection({
  loader: glob({ base: "src/content/sports", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.strictObject({
      order: z.number(),
      /** The page title in two halves; the second one takes the accent colour. */
      wordmark: z.tuple([z.string(), z.string()]),
      theme: z.strictObject({ bg: hex, accent: hex, tone: z.enum(["dark", "light"]) }),
      effect: z.enum(["none", "snow", "rain", "bubbles", "haze", "ripple", "orbit", "grid"]),
      photo: image(),
      hero: image(),
      /** CSS object-position that keeps the athlete in view when the hero is cropped. */
      focus: z.string().default("50% 50%"),
      /** Key in media/clips.json; omit for sports without a hero video. */
      clip: z.string().optional(),
      waves: z.boolean().default(false),
      skills: z.strictObject({ strength: rating, endurance: rating, technique: rating, mentalGame: rating }),
      cities: z.array(z.strictObject({ name: z.string(), lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) })).optional(),
      en: text,
      de: text,
    }),
});

export const collections = { sports };
