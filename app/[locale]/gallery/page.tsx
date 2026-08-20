import type { Metadata } from "next";

import GalleryItem from "@/components/GalleryItem";
import { getDictionary } from "@/lib/dictionary";
import { getGallery } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 300;

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  return {
    title: dict.gallery.metaTitle,
    description: dict.gallery.metaDescription,
    alternates: alternates(resolve(locale), "gallery"),
  };
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  const images = await getGallery(active);

  return (
    <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <p className="mono text-signal-deep">{dict.gallery.label}</p>
      <h1 className="mt-4 text-h2">{dict.gallery.heading}</h1>

      {images.length === 0 ? (
        <p className="mono mt-16 text-slate">{dict.gallery.empty}</p>
      ) : (
        <div className="mt-14 grid grid-cols-2 gap-8 mid:grid-cols-3">
          {images.map((image, index) => (
            <GalleryItem
              key={image.id}
              image={image}
              sizes="(min-width: 900px) 33vw, 50vw"
              priority={index < 3}
            />
          ))}
        </div>
      )}
    </section>
  );
}
