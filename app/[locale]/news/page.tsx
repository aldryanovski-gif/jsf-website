import type { Metadata } from "next";

import NewsCard from "@/components/NewsCard";
import { getDictionary } from "@/lib/dictionary";
import { getNews } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

/** Нови публикации се появяват до пет минути, без ново качване на сайта. */
export const revalidate = 300;

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  return {
    title: dict.news.metaTitle,
    description: dict.news.metaDescription,
    alternates: alternates(resolve(locale), "news"),
  };
}

export default async function NewsIndexPage({ params }: Props) {
  const { locale } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  const news = await getNews(active);

  return (
    <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <p className="mono text-signal-deep">{dict.news.label}</p>
      <h1 className="mt-4 text-h2">{dict.news.heading}</h1>

      {news.length === 0 ? (
        <p className="mono mt-16 text-slate">{dict.news.empty}</p>
      ) : (
        <div className="mt-14 grid items-start gap-8 mid:grid-cols-3">
          {news.map((item, index) => (
            <NewsCard
              key={item.slug}
              item={item}
              locale={active}
              readMore={dict.common.readMore}
              coverAlt={dict.news.coverAlt}
              sampleLabel={dict.news.sampleBadge}
              priority={index < 3}
            />
          ))}
        </div>
      )}
    </section>
  );
}
