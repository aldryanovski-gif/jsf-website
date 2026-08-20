import Image from "next/image";

import type { GalleryImage } from "@/lib/content";

type Props = {
  image: GalleryImage;
  /** Подсказва на браузъра колко широка ще е картинката в мрежата. */
  sizes?: string;
  priority?: boolean;
};

export default function GalleryItem({ image, sizes, priority }: Props) {
  return (
    <figure className="bracketed">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={image.imageUrl}
          alt={image.caption}
          fill
          sizes={sizes ?? "(min-width: 900px) 25vw, 50vw"}
          priority={priority}
          className="object-cover"
        />
      </div>
      <figcaption className="mono mt-3 text-slate">{image.caption}</figcaption>
    </figure>
  );
}
