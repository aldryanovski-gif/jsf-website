"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import ImageField from "@/components/admin/ImageField";
import { deleteImage, saveImage } from "@/app/admin/galeria/actions";

export type GalleryRow = {
  id: string;
  image_url: string;
  caption_bg: string | null;
  caption_en: string | null;
  sort_order: number;
  published: boolean;
};

/** Един ред от галерията: снимка вляво, надписи и настройки вдясно. */
function Row({ row, onDone }: { row: GalleryRow; onDone: () => void }) {
  const [pending, startTransition] = useTransition();
  const [bg, setBg] = useState(row.caption_bg ?? "");
  const [en, setEn] = useState(row.caption_en ?? "");
  const [order, setOrder] = useState(row.sort_order);
  const [published, setPublished] = useState(row.published);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(false);

  function save() {
    setError(null);
    setSaved(false);
    startTransition(async () => {
      const res = await saveImage({
        id: row.id,
        image_url: row.image_url,
        caption_bg: bg,
        caption_en: en,
        sort_order: order,
        published,
      });
      if (!res.ok) setError(res.error);
      else {
        setSaved(true);
        onDone();
      }
    });
  }

  function remove() {
    startTransition(async () => {
      const res = await deleteImage(row.id);
      if (!res.ok) setError(res.error);
      else onDone();
    });
  }

  return (
    <li className="border-b border-hairline py-8">
      <div className="grid gap-6 mid:grid-cols-[220px_1fr]">
        <div className="relative aspect-[4/3] border border-hairline bg-ink">
          <Image
            src={row.image_url}
            alt={bg || ""}
            fill
            sizes="220px"
            className="object-cover"
          />
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 mid:grid-cols-2">
            <div>
              <label className="mono block text-slate">Надпис · български</label>
              <input
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="mt-2 w-full border border-ink bg-card px-3 py-2 text-ink"
              />
            </div>
            <div>
              <label className="mono block text-slate">Надпис · английски</label>
              <input
                value={en}
                onChange={(e) => setEn(e.target.value)}
                className="mt-2 w-full border border-hairline bg-card px-3 py-2 text-ink"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-6">
            <div className="w-28">
              <label className="mono block text-slate">Ред</label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="mt-2 w-full border border-ink bg-card px-3 py-2 font-mono text-ink"
              />
            </div>

            <label className="mono flex items-center gap-2 text-ink">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-signal)]"
              />
              показва се на сайта
            </label>

            <button
              type="button"
              disabled={pending}
              onClick={save}
              className="mono border border-ink px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-60"
            >
              {pending ? "Записвам…" : saved ? "Записано" : "Запази"}
            </button>

            {confirm ? (
              <span className="mono flex items-center gap-4">
                <button
                  type="button"
                  disabled={pending}
                  onClick={remove}
                  className="border border-signal px-3 py-2 text-signal-deep"
                >
                  Наистина изтрий
                </button>
                <button type="button" onClick={() => setConfirm(false)} className="link-underline">
                  откажи
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirm(true)}
                className="mono ml-auto text-slate underline decoration-hairline underline-offset-4"
              >
                Изтрий
              </button>
            )}
          </div>

          {error && (
            <p className="mono border border-signal px-4 py-2 text-signal-deep">{error}</p>
          )}
        </div>
      </div>
    </li>
  );
}

export default function GalleryManager({ rows }: { rows: GalleryRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [newUrl, setNewUrl] = useState<string | null>(null);
  const [newBg, setNewBg] = useState("");
  const [newEn, setNewEn] = useState("");
  const [error, setError] = useState<string | null>(null);

  const nextOrder = rows.length
    ? Math.max(...rows.map((r) => r.sort_order)) + 1
    : 1;

  function add() {
    setError(null);
    startTransition(async () => {
      const res = await saveImage({
        image_url: newUrl ?? "",
        caption_bg: newBg,
        caption_en: newEn,
        sort_order: nextOrder,
        published: true,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setNewUrl(null);
      setNewBg("");
      setNewEn("");
      router.refresh();
    });
  }

  return (
    <>
      <section className="border border-hairline bg-card/60 p-8">
        <h2 className="text-h3 text-ink">Добави снимка</h2>

        <div className="mt-6 space-y-6">
          <ImageField
            label="Снимка"
            value={newUrl}
            onChange={setNewUrl}
            hint="Най-добре широка снимка. Сайтът я реже на 4:3."
          />

          <div className="grid gap-4 mid:grid-cols-2">
            <div>
              <label className="mono block text-slate">Надпис · български</label>
              <input
                value={newBg}
                onChange={(e) => setNewBg(e.target.value)}
                className="mt-2 w-full border border-ink bg-card px-3 py-2 text-ink"
              />
              <p className="mono mt-2 text-slate">
                Ползва се и от екранните четци — опиши какво се вижда.
              </p>
            </div>
            <div>
              <label className="mono block text-slate">Надпис · английски</label>
              <input
                value={newEn}
                onChange={(e) => setNewEn(e.target.value)}
                className="mt-2 w-full border border-hairline bg-card px-3 py-2 text-ink"
              />
            </div>
          </div>

          {error && (
            <p className="mono border border-signal px-4 py-3 text-signal-deep">{error}</p>
          )}

          <button
            type="button"
            disabled={pending || !newUrl}
            onClick={add}
            className="btn disabled:opacity-60"
          >
            {pending ? "Добавям…" : "Добави в галерията"}
          </button>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-h3 text-ink">
          В галерията <span className="mono text-slate">({rows.length})</span>
        </h2>

        {rows.length === 0 ? (
          <p className="mono mt-8 text-slate">Още няма снимки.</p>
        ) : (
          <ul className="mt-8 border-t border-hairline">
            {rows.map((row) => (
              <Row key={row.id} row={row} onDone={() => router.refresh()} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
