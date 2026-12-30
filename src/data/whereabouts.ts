/** Where to find Stefan over the year. The pins are placed on `switzerland`, drawn 400 units wide. */
import type { ImageMetadata } from "astro";
import lugano from "../assets/handstands/2025-switzerland/IMG_20250908_091753_edit_309506479762447_309591540965760.jpg";
import world from "../assets/video/inline-cusco-wide.jpg";
import saasFee from "../assets/video/snowboarding-2-wide.jpg";
import type { Localized } from "../utils/i18n";

export interface Whereabouts {
  id: "winter" | "summer" | "between" | "world";
  when: Localized;
  place: Localized;
  text: Localized;
  /** Months in which this is the likely place, 1 to 12. */
  months: number[];
  photo?: { src: ImageMetadata; focus: string };
  /** Sports by id, or "contact". */
  links: string[];
}

export const whereabouts: Whereabouts[] = [
  { id: "winter", months: [12, 1, 2, 3, 4], when: { en: "Winter", de: "Winter" }, place: { en: "Saas-Fee", de: "Saas-Fee" }, photo: { src: saasFee, focus: "66% 50%" }, links: ["skiing", "snowboarding"],
    text: { en: "Then I'm on my skis or on the snowboard.", de: "Dann bin ich auf den Ski oder auf dem Snowboard." } },
  { id: "summer", months: [6, 7, 8, 9], when: { en: "Summer", de: "Sommer" }, place: { en: "Lugano", de: "Lugano" }, photo: { src: lugano, focus: "50% 18%" }, links: ["pumpfoiling", "viaferrata"],
    text: { en: "Then I'm on the lake with the pumpfoil, or on the via ferrata up the San Salvatore.", de: "Dann bin ich mit dem Pumpfoil auf dem See oder am Klettersteig auf den San Salvatore." } },
  { id: "between", months: [5, 10, 11], when: { en: "In between", de: "Dazwischen" }, place: { en: "Baden & Zurich", de: "Baden & Zürich" }, links: ["contact"],
    text: { en: "The rest of the year I'm around Baden and Zurich.", de: "Den Rest des Jahres bin ich in der Region Baden und Zürich." } },
  { id: "world", months: [], when: { en: "Or somewhere else", de: "Oder ganz woanders" }, place: { en: "In the World", de: "In der Welt" }, photo: { src: world, focus: "50% 0%" }, links: ["inlineskating", "handstands"],
    text: { en: "Travelling with a backpack, and my inline skates in it.", de: "Unterwegs mit dem Rucksack, und die Inlineskates sind dabei." } },
];

export const pins = [
  { id: "winter", name: { en: "Saas-Fee", de: "Saas-Fee" }, x: 174.8, y: 219.3, left: true },
  { id: "summer", name: { en: "Lugano", de: "Lugano" }, x: 265.6, y: 232.8 },
  { id: "between", name: { en: "Baden", de: "Baden" }, x: 208.4, y: 42.5, left: true },
  { id: "between", name: { en: "Zurich", de: "Zürich" }, x: 229.3, y: 54.9 },
];

/** Outline from Natural Earth (public domain). */
export const switzerland = { width: 400, height: 257, d: "M398.7 121.4l-0.6 5.2l-2.6 3.1l1 5.7l-2.6 2.6l-0.3 4.4l-2.2 3.7l0.6 2.6l1.6 1.8l3.8 0.4l2 1.6l0.6 5.9l-1.9 5.2l-13.4-1.7l-1.6-1.8l-3.9-1.3l-0-5.7l-1.2-1.1l-2.3 0l-8.6 2.4l-1.3 1.6l-0.9 4.1l-3.5 4.2l-0.3 6.3l1.2 2.2l-1.2 2.6l1.2 1.8l8 2.4l0.6 1.5l-0.6 2.9l-2.5 2.4l-1 3l1 3.7l3.8 3.8l0.9 2.4l-0.9 2.4l-2.6 1.7l-3.8 1.3l-2.9-0l-0.9-5.2l-4.8-4.8l-1.3-7.5l-3.8-1.9l-5.8 0.4l-7.6 3.7l-4.2-1.5l-1.3 1.1l0 3.9l-1.2 2l-1.6 0.6l-12.5-0.8l-2.9-2.9l-1.6-4.8l-3.8-3l-0.6-15.4l-4.5 4.2l-2.9-2.4l0-1.5l-1.9-0.7l-4.1 0.7l-1.6 1.5l-2.3 6.3l2 2.7l1.2 10.9l-4.4 13.1l-3.9 3.5l-1.6 4l-8.3 7l0 4.6l-0.9 2.8l-5.1 2.8l-0.3 1.6l1.5 4.6l-3.1 3.7l2.5 4.8l3.8 1.3l1 2.2l-2.6 6.6l-2.8 3.7l-5.5-2l-3.5 1.1l1.3-5l-0.3-2.2l-3.5-8.3l-6.4-4.2l-2.9-0.6l5.8-10.8l-2.3-3l-5.4-0.5l-1.6-1.9l-2.9 1.7l-1.6 0l-6.7-3.5l-8.3-11.1l-6.3-3.5l-1.3-5.3l1.9-10l0.3-7.7l-1.6-4.6l-3.8-0.2l-6.1 2.2l-2.9 3.5l1 2.4l-1.3 2.2l-3.5 2.2l-4.5 5.6l-1.9 1.4l-5.7 1.7l-2.6 3.1l0 1.7l4.8 6.8l0 4.8l-1.9 4.2l-3.8 3.5l-3.5 1.1l-1.3 8.1l-2.3 3.9l-7.9 2.2l-2.3 3l0 2.4l-1.9 0l-0.3 2.2l-1.3 1.1l-8.9-1.9l-3.2 0.2l-4.5-5.1l-9.2-2.1l-1.3 0.6l-1.9 2.9l-1.9 0.2l-10.9 6.1l-6.4-0.7l-11.8 4.9l-5.7-0.7l-2-1.3l-4.1-4.4l-3.5-9.2l-6.1-6.8l-1.9-0.8l-2.9 1.3l-0.9-1.1l0-4.2l1.9-3.5l-1.6-1.3l-7-1.5l-0.7-2.2l0.7-4.6l4.8-10.7l-6.7-9.8l3.1-6.6l0-2.4l-2.2-2l-13.1-3.5l-6 0l-5.8 1.1l-7.3 5.3l-8.7 1.7l-5.4 5.9l-2.2 4.4l1.9 6.1l1.3 1.1l1.6-0.9l0.6 0.5l0.3 2.8l-2.2 2.6l-5.7 3.8l-4.5 5.4l-2.9 1.3l-2.9-1.3l-4.1 0.2l-4.2 0.9l-1.9 1.3l1.9-5.2l-1.6-2l-0.3-3.3l7.7-4.1l3.8-0.2l1-7.3l3.2-8.9l-2.6-3.3l-4.8-3.1l1.3-1.7l-0.3-5.1l7.3-10.2l-2.2-2.4l-0.3-1.8l13.1-12.5l6.3-3.5l8-7l0.3-3.2l-1.2-2.7l2.8-8.5l-1.9-4.8l1.3-4.6l4.5-2.4l9.2-3.1l6.1-4.3l1.9-3.1l-1-2.4l2-2.9l4.1-2.4l0-2.1l2.6-1.1l6-5.3l4.2-5.5l6-4.3l0-5.9l7.1-5.1l0.6-1.3l-3.5-3.7l-1.6 0.9l-10.5 1.1l2.8-5.5l2.3-1.3l0-2.4l3.8-1.3l1.9-2.4l-1.3-4.6l3.2-1.3l3.9 1l4.4-0.8l3.2 1.1l3.5 0l-1.6 3.7l0.7 2.2l6.7 3.3l3.2-1.6l8.6-0.2l2.6-0.9l1.9-3.5l-1.3-3.3l4.8 1.1l1.6-1.5l-1-2.8l2.3-0.3l0.3-1.9l-1.9-1.3l6-4.4l7.7-2.4l1.9-0.2l-1 3.2l-0.9 0.9l-2.6 0l6.7 2.6l7.4-1.5l4.8-5l6.7 0.9l1.2 3.5l11.5 0l5.1-1.4l1.3-2.1l4.5-2l1.3-1.5l4.8-0.9l5.1 0.9l1.6 3l4.1 1.3l8.3-0.4l1.3-2.8l2.5-1.8l2.9-0.2l3.2 4.1l1.6-0.6l0.6-3.5l-0.6-1.5l1.6-1.1l0.6 1.3l0.4-3.1l-3.2-0.9l-4.5 0.7l-3.8 2.2l-1.6 0l-6.1-3.3l0.6-1.3l-0.6-2.2l1-2l3.2-1.9l2.2-5.3l8-2l-1-2.1l1.6-0.7l3.8 0.9l0.4 4.1l0.9 0.7l1.3-0.7l0.3-2.8l1-0.9l1.9 1.5l1.3 2.7l2.8 0.2l0.7 1.3l-1.9 3.1l1.6 3.7l4.7 0l-0.9-0.9l0.9-2.6l2.3 0.2l5.1 3.7l-1.6 0.5l1.3 2.1l4.8 2.4l6.7-1.3l3.1-2.2l14.7 1.1l1.3 2l6.7 0.7l24.6 15.1l0.6 3l2.6 4l3.2 1.3l2.5 2.4l0 5.4l-4.4 6.2l-1 4.3l-6.1 8.6l-2.8 6.8l-0.4 4.3l2.6 6.2l0 2.6l-3.2 5.7l7.4 1.5l8.3-0.7l18.1 5.5l-0.3 1.5l1.3 0.7l-0.6 7.7l1.2 1.5l2 1.7l9.5 3.1l3.5 3.3l5.8 2.4l4.1-0.7l3.9-1.9l1.3-2.2l0.3-2.9l1.6-2.2l5.1 0l1.6-5.4l5.4-4.2l7.7 7.9l-0.7 9.4Z" };
