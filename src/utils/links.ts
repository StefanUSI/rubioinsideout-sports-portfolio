import { site } from "../data/site";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Splits text with `[words](sport)` links into plain and linked parts. `instagram` stands for the main account. */
export function parts(text: string): { text: string; to?: string }[] {
  const out: { text: string; to?: string }[] = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    out.push({ text: text.slice(end, match.index) }, { text: match[1]!, to: match[2]! });
    end = match.index + match[0].length;
  }
  return [...out, { text: text.slice(end) }].filter((part) => part.text);
}

export const plain = (text: string) => text.replace(LINK, "$1");
export const external = (to: string) => (to === "instagram" ? site.social.instagram : undefined);
