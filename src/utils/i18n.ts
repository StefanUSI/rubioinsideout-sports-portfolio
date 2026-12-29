/** Locale helpers. English is served at the root, German under /de. */
export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];
/** A text in both languages. */
export type Localized<T = string> = Record<Locale, T>;

/** Shared `getStaticPaths` result for pages that exist once per language. */
export const localePaths = () =>
  locales.map((locale) => ({ params: { lang: locale === "en" ? undefined : locale }, props: { locale } }));

/** Prefixes a root-relative path for a language: ("de", "/#about") → "/de#about". */
export function href(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path.startsWith("/#") || path === "/" ? `/de${path.slice(1)}` : `/de${path}`;
}
