export const locales = ["bg", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bg";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Страниците на сайта. `bg` и `en` са сегментите, които се виждат в адреса;
 * ключът е каноничното име на папката в app/[locale]/.
 */
export const pages = {
  about: { bg: "za-nas", en: "about" },
  work: { bg: "deynosti", en: "our-work" },
  news: { bg: "novini", en: "news" },
  gallery: { bg: "galeria", en: "gallery" },
  contact: { bg: "kontakti", en: "contact" },
} as const;

export type PageKey = keyof typeof pages;
export const pageKeys = Object.keys(pages) as PageKey[];

/** Публичният адрес на дадена страница за даден език. */
export function href(locale: Locale, page?: PageKey, rest?: string): string {
  const base = page ? `/${locale}/${pages[page][locale]}` : `/${locale}`;
  return rest ? `${base}/${rest}` : base;
}

/** Каноничният сегмент по публичния сегмент (за middleware). */
export function pageKeyFromSegment(locale: Locale, segment: string): PageKey | null {
  return pageKeys.find((key) => pages[key][locale] === segment) ?? null;
}

/**
 * Превключване на езика със запазване на текущата страница.
 * /bg/novini/mоя-статия  ->  /en/news/mоя-статия
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  const [current, segment, ...rest] = parts;
  if (!current || !isLocale(current)) return `/${target}`;
  if (!segment) return `/${target}`;

  const key = pageKeyFromSegment(current, segment);
  if (!key) return `/${target}`;

  return [`/${target}`, pages[key][target], ...rest].join("/");
}
