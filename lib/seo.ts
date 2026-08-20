import type { Metadata } from "next";

import { defaultLocale, href, locales, type Locale, type PageKey } from "./i18n";

/**
 * Каноничен адрес + hreflang връзки към същата страница на другия език.
 * Адресите са относителни — Next ги дописва спрямо metadataBase.
 */
export function alternates(
  locale: Locale,
  page?: PageKey,
  rest?: string,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const code of locales) languages[code] = href(code, page, rest);
  languages["x-default"] = href(defaultLocale, page, rest);

  return { canonical: href(locale, page, rest), languages };
}
