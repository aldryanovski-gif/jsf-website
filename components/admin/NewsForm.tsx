"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import { deleteNews, saveNews, type NewsInput } from "@/app/admin/novini/actions";
import { slugify } from "@/lib/slug";

type Props = {
  /** Липсва при нова новина. */
  initial?: NewsInput & { id: string };
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

/** Датата от базата идва с час; полето за дата иска само ГГГГ-ММ-ДД. */
function dateOnly(value: string) {
  return value ? value.slice(0, 10) : today();
}

export default function NewsForm({ initial }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [titleBg, setTitleBg] = useState(initial?.title_bg ?? "");
  const [titleEn, setTitleEn] = useState(initial?.title_en ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [excerptBg, setExcerptBg] = useState(initial?.excerpt_bg ?? "");
  const [excerptEn, setExcerptEn] = useState(initial?.excerpt_en ?? "");
  const [bodyBg, setBodyBg] = useState(initial?.body_bg ?? "");
  const [bodyEn, setBodyEn] = useState(initial?.body_en ?? "");
  const [cover, setCover] = useState<string | null>(initial?.cover_url ?? null);
  const [published, setPublished] = useState(initial?.published ?? false);
  const [date, setDate] = useState(dateOnly(initial?.published_at ?? ""));
  const [bodyLang, setBodyLang] = useState<"bg" | "en">("bg");

  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function onTitleBg(value: string) {
    setTitleBg(value);
    // Докато редакторът не е пипал адреса, го водим по заглавието.
    if (!slugTouched) setSlug(slugify(value));
  }

  function submit(nextPublished: boolean) {
    setError(null);
    setSaved(false);

    startTransition(async () => {
      const result = await saveNews({
        id: initial?.id,
        slug,
        title_bg: titleBg,
        title_en: titleEn,
        excerpt_bg: excerptBg,
        excerpt_en: excerptEn,
        body_bg: bodyBg,
        body_en: bodyEn,
        cover_url: cover,
        published: nextPublished,
        published_at: date,
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setPublished(nextPublished);
      setSaved(true);

      if (!initial) {
        router.replace(`/admin/novini/${result.id}`);
      }
      router.refresh();
    });
  }

  function remove() {
    if (!initial) return;
    startTransition(async () => {
      const result = await deleteNews(initial.id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.replace("/admin");
      router.refresh();
    });
  }

  return (
    <div className="space-y-10">
      {/* ---------- Заглавия ---------- */}
      <div className="grid gap-6 mid:grid-cols-2">
        <div>
          <label htmlFor="title-bg" className="mono block text-slate">
            Заглавие · български
          </label>
          <input
            id="title-bg"
            value={titleBg}
            onChange={(e) => onTitleBg(e.target.value)}
            className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
          />
        </div>
        <div>
          <label htmlFor="title-en" className="mono block text-slate">
            Заглавие · английски
          </label>
          <input
            id="title-en"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            className="mt-2 w-full border border-hairline bg-card px-4 py-3 text-ink"
          />
          <p className="mono mt-2 text-slate">
            Празно → английският сайт показва българското.
          </p>
        </div>
      </div>

      {/* ---------- Адрес ---------- */}
      <div>
        <label htmlFor="slug" className="mono block text-slate">
          Адрес на новината
        </label>
        <input
          id="slug"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(slugify(e.target.value));
          }}
          className="mt-2 w-full border border-ink bg-card px-4 py-3 font-mono text-ink"
        />
        <p className="mono mt-2 text-slate">
          journalistsquare.com/bg/novini/{slug || "…"}
        </p>
      </div>

      {/* ---------- Кратък текст ---------- */}
      <div className="grid gap-6 mid:grid-cols-2">
        <div>
          <label htmlFor="excerpt-bg" className="mono block text-slate">
            Кратък текст · български
          </label>
          <textarea
            id="excerpt-bg"
            rows={4}
            value={excerptBg}
            onChange={(e) => setExcerptBg(e.target.value)}
            className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
          />
          <p className="mono mt-2 text-slate">Вижда се в картата на новината.</p>
        </div>
        <div>
          <label htmlFor="excerpt-en" className="mono block text-slate">
            Кратък текст · английски
          </label>
          <textarea
            id="excerpt-en"
            rows={4}
            value={excerptEn}
            onChange={(e) => setExcerptEn(e.target.value)}
            className="mt-2 w-full border border-hairline bg-card px-4 py-3 text-ink"
          />
        </div>
      </div>

      {/* ---------- Текст ---------- */}
      <div>
        <div className="mono flex border border-ink">
          {(["bg", "en"] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setBodyLang(lang)}
              className={[
                "px-4 py-2 transition-colors",
                bodyLang === lang ? "bg-ink text-paper" : "text-ink hover:bg-ink/10",
              ].join(" ")}
            >
              {lang === "bg" ? "Текст · БГ" : "Текст · EN"}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {bodyLang === "bg" ? (
            <MarkdownField
              label="Пълен текст · български"
              value={bodyBg}
              onChange={setBodyBg}
              hint="Бутоните отгоре слагат удебеляване, подзаглавия, списъци и връзки."
            />
          ) : (
            <MarkdownField
              label="Пълен текст · английски"
              value={bodyEn}
              onChange={setBodyEn}
              hint="Празно → английският сайт показва българския текст."
            />
          )}
        </div>
      </div>

      {/* ---------- Корица ---------- */}
      <ImageField
        label="Корица"
        value={cover}
        onChange={setCover}
        hint="Ако няма, сайтът слага резервна. Най-добре широка снимка, 16:9."
      />

      {/* ---------- Дата ---------- */}
      <div className="max-w-xs">
        <label htmlFor="date" className="mono block text-slate">
          Дата на публикуване
        </label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mt-2 w-full border border-ink bg-card px-4 py-3 font-mono text-ink"
        />
      </div>

      {/* ---------- Съобщения ---------- */}
      {error && (
        <p className="mono border border-signal px-4 py-3 text-signal-deep">
          {error}
        </p>
      )}
      {saved && !error && (
        <p className="mono border border-hairline px-4 py-3 text-ink">
          Записано. На сайта се вижда до пет минути.
          {published && slug && (
            <>
              {" "}
              <Link
                href={`/bg/novini/${slug}`}
                className="link-underline"
                target="_blank"
              >
                Виж я
              </Link>
            </>
          )}
        </p>
      )}

      {/* ---------- Бутони ---------- */}
      <div className="flex flex-wrap items-center gap-6 border-t border-hairline pt-8">
        <button
          type="button"
          disabled={pending}
          onClick={() => submit(true)}
          className="btn disabled:opacity-60"
        >
          {pending ? "Записвам…" : published ? "Запази промените" : "Публикувай"}
        </button>

        <button
          type="button"
          disabled={pending}
          onClick={() => submit(false)}
          className="mono link-underline disabled:opacity-60"
        >
          Запази като чернова
        </button>

        <Link href="/admin" className="mono link-underline ml-auto">
          Назад към списъка
        </Link>
      </div>

      {/* ---------- Изтриване ---------- */}
      {initial && (
        <div className="border-t border-hairline pt-8">
          {confirmDelete ? (
            <div className="border border-signal p-6">
              <p className="text-ink">
                Сигурно ли е? Новината изчезва завинаги — няма връщане назад.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  disabled={pending}
                  onClick={remove}
                  className="mono border border-signal px-4 py-2 text-signal-deep disabled:opacity-60"
                >
                  Да, изтрий я
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="mono link-underline"
                >
                  Откажи
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="mono text-slate underline decoration-hairline underline-offset-4"
            >
              Изтрий новината
            </button>
          )}
        </div>
      )}
    </div>
  );
}
