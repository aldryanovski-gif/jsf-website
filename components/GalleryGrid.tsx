"use client";

import { useState } from "react";

import GalleryItem from "@/components/GalleryItem";
import Lightbox, { type ViewerLabels } from "@/components/Lightbox";
import type { GalleryImage } from "@/lib/content";

type Props = {
  images: GalleryImage[];
  labels: ViewerLabels;
};

/** Решетката на страница „Галерия“ — всеки кадър се отваря в голям размер. */
export default function GalleryGrid({ images, labels }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 mid:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`${labels.open}: ${image.caption}`}
            className="block cursor-zoom-in text-left"
          >
            <GalleryItem
              image={image}
              sizes="(min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw"
              priority={index < 3}
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          labels={labels}
          onClose={() => setOpenIndex(null)}
          onMove={setOpenIndex}
        />
      )}
    </>
  );
}
