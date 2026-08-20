import Image from "next/image";
import Link from "next/link";

import SampleBadge from "@/components/SampleBadge";
import { formatDate, type NewsItem } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";

type Props = {
  item: NewsItem;
  locale: Locale;
  readMore: string;
  coverAlt: string;
  sampleLabel: string;
  /** Само за първите видими карти — останалите се зареждат при скрол. */
  priority?: boolean;
  sizes?: string;
};

export default function NewsCard({
  item,
  locale,
  readMore,
  coverAlt,
  sampleLabel,
  priority,
  sizes,
}: Props) {
  return (
    <article className="bracketed h-full border border-hairline bg-card">
      <Link
        href={href(locale, "news", item.slug)}
        className="flex h-full flex-col focus:outline-none"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-ink">
          <Image
            src={item.coverUrl}
            alt={coverAlt}
            fill
            sizes={sizes ?? "(min-width: 900px) 33vw, 100vw"}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <time dateTime={item.publishedAt} className="mono text-signal-deep">
              {formatDate(item.publishedAt, locale)}
            </time>
            {item.isSample && <SampleBadge label={sampleLabel} />}
          </div>

          <h3 className="mt-6 text-h3 text-ink">{item.title}</h3>
          <p className="mt-4 leading-relaxed">{item.excerpt}</p>
          <span className="mono mt-auto inline-block pt-8 text-ink">
            {readMore} →
          </span>
        </div>
      </Link>
    </article>
  );
}
