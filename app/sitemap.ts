import type { MetadataRoute } from "next";

import { getNewsSlugs } from "@/lib/content";
import { defaultLocale, href, locales, pageKeys, type PageKey } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** Един запис на страница, с връзки към другия език (hreflang в sitemap-а). */
function entry(page?: PageKey, rest?: string): MetadataRoute.Sitemap[number] {
  const languages: Record<string, string> = {};
  for (const code of locales) languages[code] = SITE_URL + href(code, page, rest);

  return {
    url: SITE_URL + href(defaultLocale, page, rest),
    lastModified: new Date(),
    alternates: { languages },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getNewsSlugs();

  return [
    entry(),
    ...pageKeys.map((page) => entry(page)),
    ...slugs.map((slug) => entry("news", slug)),
  ];
}
