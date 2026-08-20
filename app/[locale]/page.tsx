import type { Metadata } from "next";
import Link from "next/link";

import GalleryItem from "@/components/GalleryItem";
import NewsCard from "@/components/NewsCard";
import OpenSquare from "@/components/OpenSquare";
import ProgramCard from "@/components/ProgramCard";
import QuoteBand from "@/components/QuoteBand";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { getDictionary } from "@/lib/dictionary";
import { getLatestGallery, getLatestNews } from "@/lib/content";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  return {
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    alternates: alternates(resolve(locale)),
  };
}

/** Второто и третото каре слизат надолу — ехо на разместването в знака. */
const NEWS_OFFSET = ["", "mid:mt-8", "mid:mt-16"];

export const revalidate = 300;

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  const t = dict.home;

  const [news, gallery] = await Promise.all([
    getLatestNews(active, 3),
    getLatestGallery(active, 4),
  ]);

  return (
    <>
      {/* ---------- Герой ---------- */}
      <section className="relative overflow-hidden">
        <OpenSquare className="pointer-events-none absolute -right-24 top-8 w-[520px] text-ink opacity-[0.14] lg:hidden" />

        <div className="relative mx-auto grid max-w-site items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:py-32">
          <div>
            <p className="mono text-slate">{t.eyebrow}</p>
            <h1 className="mt-6 text-display">
              {t.headline.before}
              <span className="text-signal">{t.headline.accent}</span>
              {t.headline.after}
            </h1>
            <p className="mt-8 max-w-xl text-lead">{t.subline}</p>

            <div className="mt-12 flex flex-wrap items-center gap-8">
              <Link href={href(active, "work")} className="btn">
                {t.ctaPrimary}
              </Link>
              <Link
                href={href(active, "news")}
                className="link-underline font-medium"
              >
                {t.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="hidden justify-self-end lg:block">
            <OpenSquare animated className="w-[360px] text-ink xl:w-[420px]" />
          </div>
        </div>
      </section>

      {/* ---------- Програми ---------- */}
      <Reveal as="section" className="border-t border-hairline">
        <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHead
            label={t.programs.label}
            heading={t.programs.heading}
          />
          <div className="mt-14 grid gap-8 mid:grid-cols-3">
            {t.programs.items.map((item) => (
              <ProgramCard
                key={item.number}
                number={item.number}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </Reveal>

      {/* ---------- Цитат ---------- */}
      <QuoteBand text={t.quote.text} attribution={t.quote.attribution} />

      {/* ---------- Новини ---------- */}
      {news.length > 0 && (
        <Reveal as="section">
          <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <SectionHead
              label={t.news.label}
              heading={t.news.heading}
              action={
                <Link
                  href={href(active, "news")}
                  className="link-underline font-medium"
                >
                  {t.news.cta}
                </Link>
              }
            />
            <div className="mt-14 grid items-start gap-8 mid:grid-cols-3">
              {news.map((item, index) => (
                <div key={item.slug} className={NEWS_OFFSET[index] ?? ""}>
                  <NewsCard
                    item={item}
                    locale={active}
                    readMore={dict.common.readMore}
                    coverAlt={dict.news.coverAlt}
                    sampleLabel={dict.news.sampleBadge}
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      )}

      {/* ---------- Галерия ---------- */}
      {gallery.length > 0 && (
        <Reveal as="section" className="border-t border-hairline">
          <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <SectionHead
              label={t.gallery.label}
              heading={t.gallery.heading}
              action={
                <Link
                  href={href(active, "gallery")}
                  className="link-underline font-medium"
                >
                  {t.gallery.cta}
                </Link>
              }
            />
            <div className="mt-14 grid grid-cols-2 gap-8 mid:grid-cols-4">
              {gallery.map((image) => (
                <GalleryItem key={image.id} image={image} />
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </>
  );
}
