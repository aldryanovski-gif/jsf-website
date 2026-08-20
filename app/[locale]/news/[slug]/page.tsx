import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Markdown from "@/components/Markdown";
import SampleBadge from "@/components/SampleBadge";
import { getDictionary } from "@/lib/dictionary";
import { formatDate, getNewsBySlug, getNewsSlugs } from "@/lib/content";
import { href, isLocale, locales, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const revalidate = 300;

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

/** Социалните мрежи искат пълен адрес, не относителен. */
function absolute(url: string): string {
  return url.startsWith("http") ? url : SITE_URL + url;
}

export async function generateStaticParams() {
  const slugs = await getNewsSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const active = resolve(locale);
  const item = await getNewsBySlug(slug, active);
  if (!item) return {};

  const cover = absolute(item.coverUrl);

  return {
    title: item.title,
    description: item.excerpt,
    alternates: alternates(active, "news", slug),
    openGraph: {
      type: "article",
      title: item.title,
      description: item.excerpt,
      publishedTime: item.publishedAt,
      images: [{ url: cover, width: 1600, height: 900 }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.excerpt,
      images: [cover],
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  const item = await getNewsBySlug(slug, active);

  if (!item) notFound();

  return (
    <article className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[760px]">
        <div className="flex flex-wrap items-center gap-4">
          <time dateTime={item.publishedAt} className="mono text-signal-deep">
            {formatDate(item.publishedAt, active)}
          </time>
          {item.isSample && <SampleBadge label={dict.news.sampleBadge} />}
        </div>

        <h1 className="mt-6 text-h2">{item.title}</h1>

        {item.excerpt && (
          <p className="mt-8 text-lead text-ink">{item.excerpt}</p>
        )}

        <div className="relative mt-12 aspect-[16/9] bg-ink">
          <Image
            src={item.coverUrl}
            alt={dict.news.coverAlt}
            fill
            sizes="(min-width: 900px) 760px, 100vw"
            priority
            className="object-cover"
          />
        </div>

        {item.body && (
          <div className="mt-12">
            <Markdown>{item.body}</Markdown>
          </div>
        )}

        <p className="mt-20 border-t border-hairline pt-8">
          <Link href={href(active, "news")} className="link-underline font-medium">
            ← {dict.news.backToNews}
          </Link>
        </p>
      </div>
    </article>
  );
}
