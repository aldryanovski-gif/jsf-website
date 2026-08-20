import Link from "next/link";

import { formatDate, type NewsItem } from "@/lib/content";
import { href, type Locale } from "@/lib/i18n";

type Props = {
  item: NewsItem;
  locale: Locale;
  readMore: string;
};

export default function NewsCard({ item, locale, readMore }: Props) {
  return (
    <article className="bracketed h-full border border-hairline bg-card">
      <Link
        href={href(locale, "news", item.slug)}
        className="flex h-full flex-col p-8 focus:outline-none"
      >
        <time dateTime={item.publishedAt} className="mono text-signal-deep">
          {formatDate(item.publishedAt, locale)}
        </time>
        <h3 className="mt-6 text-h3 text-ink">{item.title}</h3>
        <p className="mt-4 leading-relaxed">{item.excerpt}</p>
        <span className="mono mt-8 inline-block text-ink">{readMore} →</span>
      </Link>
    </article>
  );
}
