import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import handstandPhoto from "../assets/sports/handstands/card.jpg";
import { useUi } from "../data/ui";
import { href, type Locale } from "./i18n";

export type Sport = CollectionEntry<"sports">;

/** All sports in display order. */
export const getSports = async (): Promise<Sport[]> =>
  (await getCollection("sports")).sort((a, b) => a.data.order - b.data.order);

export interface Discipline { id: string; name: string; note?: string | undefined; text: string; url: string; photo: ImageMetadata }

/** Everything shown as a discipline: handstands (its own page type) first, then the sports. */
export async function getDisciplines(locale: Locale): Promise<Discipline[]> {
  const { handstands } = useUi(locale);
  return [
    { id: "handstands", name: handstands.name, text: handstands.card, url: href(locale, "/handstands"), photo: handstandPhoto },
    ...(await getSports()).map(({ id, data }) => ({
      id, name: data[locale].name, note: data[locale].card.note, text: data[locale].card.text, url: href(locale, `/${id}`), photo: data.photo,
    })),
  ];
}
