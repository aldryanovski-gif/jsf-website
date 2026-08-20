import type { Locale } from "./i18n";

import bg from "@/messages/bg.json";
import en from "@/messages/en.json";

const dictionaries = { bg, en } as const;

export type Dictionary = typeof bg;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary;
}
