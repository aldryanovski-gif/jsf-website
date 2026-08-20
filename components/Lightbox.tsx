"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

import type { GalleryImage } from "@/lib/content";

export type ViewerLabels = {
  open: string;
  close: string;
  prev: string;
  next: string;
  counter: string;
  viewer: string;
};

type Props = {
  images: GalleryImage[];
  index: number;
  labels: ViewerLabels;
  onClose: () => void;
  onMove: (next: number) => void;
};

/**
 * Пълноекранен преглед на снимка. Написан на ръка — без библиотека.
 * Затваря се с Escape, с щракване извън снимката и с бутона; стрелките
 * местят напред и назад; фокусът остава вътре, докато е отворен.
 */
export default function Lightbox({
  images,
  index,
  labels,
  onClose,
  onMove,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const image = images[index];
  const many = images.length > 1;

  const move = useCallback(
    (step: number) => {
      onMove((index + step + images.length) % images.length);
    },
    [index, images.length, onMove],
  );

  // Клавиатура: Escape затваря, стрелките местят, Tab не излиза навън.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (many && event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
        return;
      }
      if (many && event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [many, move, onClose]);

  // Фокус вътре, страницата отдолу не се плъзга.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels.viewer}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink/[0.96] p-4 sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-paper transition-colors hover:text-signal-soft sm:right-8 sm:top-8"
      >
        {/* Затварящият знак повтаря скобите от картите. */}
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 9 V3 H9" />
          <path d="M15 3 H21 V9" />
          <path d="M21 15 V21 H15" />
          <path d="M9 21 H3 V15" />
          <path d="M8 8 L16 16" />
          <path d="M16 8 L8 16" />
        </svg>
      </button>

      <figure
        className="flex max-h-full flex-col items-center gap-5"
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          key={image.imageUrl}
          src={image.imageUrl}
          alt={image.caption}
          width={1200}
          height={900}
          sizes="90vw"
          priority
          className="max-h-[70vh] w-auto object-contain"
        />
        <figcaption className="mono max-w-[60ch] text-center text-paper/70">
          {image.caption}
        </figcaption>
      </figure>

      {many && (
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={labels.prev}
            className="mono border border-paper/30 px-4 py-2 text-paper transition-colors hover:border-signal hover:text-signal-soft"
          >
            ←
          </button>
          <p className="mono text-paper/50">
            {labels.counter
              .replace("{n}", String(index + 1))
              .replace("{total}", String(images.length))}
          </p>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={labels.next}
            className="mono border border-paper/30 px-4 py-2 text-paper transition-colors hover:border-signal hover:text-signal-soft"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
