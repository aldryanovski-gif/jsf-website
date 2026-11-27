import type { Locale } from "./i18n";
import { getSupabase } from "./supabase";

/**
 * Формата на съдържанието, както го вижда интерфейсът — вече на един език.
 * Полетата отговарят на колоните в таблиците news и gallery.
 */
export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverUrl: string;
  publishedAt: string;
  /** Примерно съдържание — показва се с малък етикет, вместо „(пример)“ в заглавието. */
  isSample: boolean;
};

export type GalleryImage = {
  id: string;
  imageUrl: string;
  caption: string;
};

type NewsRow = {
  slug: string;
  title_bg: string;
  title_en: string;
  excerpt_bg: string | null;
  excerpt_en: string | null;
  body_bg: string | null;
  body_en: string | null;
  cover_url: string | null;
  is_sample: boolean | null;
  published_at: string;
};

type GalleryRow = {
  id: string;
  image_url: string;
  caption_bg: string | null;
  caption_en: string | null;
  sort_order: number;
};

const NEWS_COLUMNS =
  "slug,title_bg,title_en,excerpt_bg,excerpt_en,body_bg,body_en,cover_url,is_sample,published_at";
/** Корица за публикации, които нямат своя. */
export const NEWS_COVER_FALLBACK = "/visuals/news/news-cover-fallback.png";

const GALLERY_COLUMNS = "id,image_url,caption_bg,caption_en,sort_order";

/**
 * Примерни данни. Ползват се само докато Supabase не е настроен, за да може
 * сайтът да се разработва и разглежда без база. Щом ключовете дойдат,
 * заявките отиват в Supabase и този списък спира да се вижда.
 */
const SAMPLE_NEWS: NewsRow[] = [
  {
    slug: "primer-obuchenie-media-gramotnost-plovdiv",
    title_bg: "Обучение по медийна грамотност в Пловдив",
    title_en: "A media literacy workshop in Plovdiv",
    excerpt_bg:
      "Четиридесет ученици от три гимназии прекараха два дни в проверка на новини, които вече бяха споделили. Половината от тях не издържаха проверката.",
    excerpt_en:
      "Forty students from three high schools spent two days fact-checking stories they had already shared. Half of them did not survive the check.",
    body_bg:
      "## Как мина\n\nЗапочнахме с едно просто упражнение: всеки извади телефона си и намери последната новина, която е препратил на някого.\n\n- проверка на източника\n- проверка на датата\n- проверка на снимката\n\n> Половината материали не издържаха и трите проверки.\n\nВторият ден беше за инструментите — обратно търсене на изображения, архиви на страници, регистри на фирми.",
    body_en:
      "## How it went\n\nWe started with a simple exercise: everyone took out their phone and found the last news story they had forwarded to someone.\n\n- check the source\n- check the date\n- check the picture\n\n> Half of the stories failed all three checks.\n\nThe second day was about the tools — reverse image search, page archives, company registers.",
    cover_url: "/visuals/news/news-cover-media-literacy.png",
    is_sample: true,
    published_at: "2026-07-28T09:00:00Z",
  },
  {
    slug: "primer-godishen-doklad-natisk-varhu-zhurnalisti",
    title_bg: "Годишен доклад: натискът върху журналисти",
    title_en: "Annual report: pressure on journalists",
    excerpt_bg:
      "Документирахме деветнадесет случая на съдебен и икономически натиск върху репортери през изминалата година. Докладът е свободен за препечатване.",
    excerpt_en:
      "We documented nineteen cases of legal and economic pressure on reporters over the past year. The report is free to republish.",
    body_bg:
      "## Какво съдържа докладът\n\nДеветнадесет случая, подредени по вид натиск, с описание на хода им и на изхода, ако има такъв.\n\n1. съдебни дела срещу публикации\n2. оттеглени реклами след критичен материал\n3. отказан достъп до обществена информация\n\nДокладът може да се препечатва свободно с посочване на източника.",
    body_en:
      "## What the report contains\n\nNineteen cases, grouped by type of pressure, with a description of how each developed and how it ended, where it did.\n\n1. lawsuits against publications\n2. advertising pulled after a critical story\n3. refused access to public information\n\nThe report may be republished freely with attribution.",
    cover_url: "/visuals/news/news-cover-annual-report.png",
    is_sample: true,
    published_at: "2026-06-12T09:00:00Z",
  },
  {
    slug: "primer-kak-se-razpada-edna-manipulaciya",
    title_bg: "Как се разпада една манипулация",
    title_en: "How a piece of manipulation falls apart",
    excerpt_bg:
      "Проследихме един слух от анонимен канал до националния ефир за единадесет дни. Разказваме стъпките, защото следващия път ще изглеждат същите.",
    excerpt_en:
      "We traced a rumour from an anonymous channel to national broadcast in eleven days. We describe the steps, because next time they will look the same.",
    body_bg:
      "## Единадесет дни\n\n**Ден 1.** Твърдението се появява в анонимен канал, без източник и без дата.\n\n**Ден 4.** Три страници го препубликуват, вече със снимка — стара, от друго събитие.\n\n**Ден 11.** Въпрос по темата в национален ефир, зададен така, сякаш твърдението е установен факт.\n\n> Механиката е винаги една и съща. Затова я описваме.",
    body_en:
      "## Eleven days\n\n**Day 1.** The claim appears in an anonymous channel, with no source and no date.\n\n**Day 4.** Three pages repost it, now with a photo — an old one, from a different event.\n\n**Day 11.** A question on the topic on national broadcast, phrased as if the claim were established fact.\n\n> The mechanics are always the same. That is why we describe them.",
    cover_url: "/visuals/news/news-cover-disinformation.png",
    is_sample: true,
    published_at: "2026-05-03T09:00:00Z",
  },
];

const SAMPLE_GALLERY: GalleryRow[] = [
  {
    id: "sample-1",
    image_url: "/sample/placeholder-1.svg",
    caption_bg: "Дискусия „Кой плаща новината“, София",
    caption_en: "Panel: Who pays for the news, Sofia",
    sort_order: 1,
  },
  {
    id: "sample-2",
    image_url: "/sample/placeholder-2.svg",
    caption_bg: "Работилница с учители, Варна",
    caption_en: "Workshop with teachers, Varna",
    sort_order: 2,
  },
  {
    id: "sample-3",
    image_url: "/sample/placeholder-3.svg",
    caption_bg: "Представяне на годишния доклад",
    caption_en: "Presenting the annual report",
    sort_order: 3,
  },
  {
    id: "sample-4",
    image_url: "/sample/placeholder-4.svg",
    caption_bg: "Обучение за ученици, Пловдив",
    caption_en: "Student training, Plovdiv",
    sort_order: 4,
  },
];

/**
 * Ако няма превод, английският сайт показва българското — по-добре от
 * празна страница. Решение на фондацията.
 */
function pick(bg: string | null, en: string | null, locale: Locale): string {
  if (locale === "bg") return bg ?? "";
  return en?.trim() || bg || "";
}

function toNewsItem(row: NewsRow, locale: Locale): NewsItem {
  return {
    slug: row.slug,
    title:
      locale === "bg" ? row.title_bg : row.title_en?.trim() || row.title_bg,
    excerpt: pick(row.excerpt_bg, row.excerpt_en, locale),
    body: pick(row.body_bg, row.body_en, locale),
    coverUrl: row.cover_url || NEWS_COVER_FALLBACK,
    publishedAt: row.published_at,
    isSample: row.is_sample ?? false,
  };
}

function toGalleryImage(row: GalleryRow, locale: Locale): GalleryImage {
  return {
    id: row.id,
    imageUrl: row.image_url,
    caption: pick(row.caption_bg, row.caption_en, locale),
  };
}

/**
 * При проблем с базата не сриваме страницата — връщаме примерните данни и
 * оставяме следа в лога. По-добре сайтът да работи, отколкото да гръмне.
 */
function warn(what: string, error: unknown) {
  console.error(`[content] ${what}:`, error);
}

export async function getNews(locale: Locale, limit?: number): Promise<NewsItem[]> {
  const supabase = getSupabase();

  if (supabase) {
    let query = supabase
      .from("news")
      .select(NEWS_COLUMNS)
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (limit) query = query.limit(limit);

    const { data, error } = await query;
    if (error) warn("не успях да прочета новините", error);
    else return (data as NewsRow[]).map((row) => toNewsItem(row, locale));
  }

  const rows = limit ? SAMPLE_NEWS.slice(0, limit) : SAMPLE_NEWS;
  return rows.map((row) => toNewsItem(row, locale));
}

export async function getLatestNews(locale: Locale, limit = 3) {
  return getNews(locale, limit);
}

export async function getNewsBySlug(
  slug: string,
  locale: Locale,
): Promise<NewsItem | null> {
  const supabase = getSupabase();

  if (supabase) {
    const { data, error } = await supabase
      .from("news")
      .select(NEWS_COLUMNS)
      .eq("published", true)
      .eq("slug", slug)
      .maybeSingle();

    if (error) warn(`не успях да прочета новина ${slug}`, error);
    else return data ? toNewsItem(data as NewsRow, locale) : null;
  }

  const row = SAMPLE_NEWS.find((item) => item.slug === slug);
  return row ? toNewsItem(row, locale) : null;
}

/** Адресите на всички публикувани новини — за generateStaticParams и sitemap. */
export async function getNewsSlugs(): Promise<string[]> {
  const supabase = getSupabase();

  if (supabase) {
    const { data, error } = await supabase
      .from("news")
      .select("slug")
      .eq("published", true);

    if (error) warn("не успях да прочета адресите на новините", error);
    else return (data as { slug: string }[]).map((row) => row.slug);
  }

  return SAMPLE_NEWS.map((row) => row.slug);
}

export async function getGallery(
  locale: Locale,
  limit?: number,
): Promise<GalleryImage[]> {
  const supabase = getSupabase();

  if (supabase) {
    let query = supabase
      .from("gallery")
      .select(GALLERY_COLUMNS)
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (limit) query = query.limit(limit);

    const { data, error } = await query;
    if (error) warn("не успях да прочета галерията", error);
    else return (data as GalleryRow[]).map((row) => toGalleryImage(row, locale));
  }

  const rows = limit ? SAMPLE_GALLERY.slice(0, limit) : SAMPLE_GALLERY;
  return rows.map((row) => toGalleryImage(row, locale));
}

export async function getLatestGallery(locale: Locale, limit = 4) {
  return getGallery(locale, limit);
}

/** Дата в mono стил: 28 ЮЛИ 2026 / 28 JULY 2026. */
export function formatDate(value: string, locale: Locale): string {
  const formatted = new Intl.DateTimeFormat(
    locale === "bg" ? "bg-BG" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  ).format(new Date(value));

  // Българският формат добавя „г.“ накрая — в главни букви стои тежко.
  return locale === "bg" ? formatted.replace(/\s*г\.?$/, "") : formatted;
}
