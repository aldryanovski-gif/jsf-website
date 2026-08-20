import Image from "next/image";

import type { GalleryImage } from "@/lib/content";

type Props = {
  image: GalleryImage;
  /** Подсказва на браузъра колко широка ще е картинката в мрежата. */
  sizes?: string;
  priority?: boolean;
};

/**
 * Един кадър от галерията. Само външен вид — отварянето в голям размер
 * се поема от GalleryGrid, за да остане този компонент сървърен.
 */
export default function GalleryItem({ image, sizes, priority }: Props) {
  return (
    <figure className="bracketed group">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={image.imageUrl}
          alt={image.caption}
          fill
          sizes={sizes ?? "(min-width: 900px) 25vw, 50vw"}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover transition-transform duration-[400ms] ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="mono mt-3 text-slate">{image.caption}</figcaption>
    </figure>
  );
}
