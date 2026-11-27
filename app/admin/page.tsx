import Link from "next/link";
import { redirect } from "next/navigation";

import { signOut } from "@/app/admin/actions";
import { getEditor, getServerSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

type NewsRow = {
  id: string;
  slug: string;
  title_bg: string;
  title_en: string | null;
  published: boolean;
  published_at: string;
  is_sample: boolean | null;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("bg-BG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(value))
    .replace(/\s*г\.?$/, "");
}

export default async function AdminHome() {
  const editor = await getEditor();
  if (!editor) redirect("/admin/login");

  const supabase = await getServerSupabase();

  // Редакторът вижда и чернови — затова заявката е без филтър по published.
  const { data, error } = await supabase
    .from("news")
    .select("id,slug,title_bg,title_en,published,published_at,is_sample")
    .order("published_at", { ascending: false });

  const news = (data ?? []) as NewsRow[];
  const { count: galleryCount } = await supabase
    .from("gallery")
    .select("id", { count: "exact", head: true });

  return (
    <main className="mx-auto max-w-site px-6 py-12 lg:py-16">
      <header className="flex flex-wrap items-start justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <p className="mono text-signal-deep">Панел</p>
          <h1 className="mt-3 text-h2">Съдържание</h1>
        </div>
        <div className="text-right">
          <p className="mono text-slate">{editor.email}</p>
          <form action={signOut} className="mt-3">
            <button type="submit" className="mono link-underline">
              Изход
            </button>
          </form>
        </div>
      </header>

      {error && (
        <p className="mono mt-8 border border-signal px-4 py-3 text-signal-deep">
          Базата върна грешка: {error.message}
        </p>
      )}

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-h3 text-ink">
            Новини <span className="mono text-slate">({news.length})</span>
          </h2>
          <Link href="/admin/novini/nova" className="btn">
            Нова новина
          </Link>
        </div>

        {news.length === 0 ? (
          <p className="mono mt-8 text-slate">Още няма новини.</p>
        ) : (
          <ul className="mt-8 border-t border-hairline">
            {news.map((item) => (
              <li key={item.id} className="border-b border-hairline">
                <Link
                  href={`/admin/novini/${item.id}`}
                  className="bracketed flex flex-wrap items-center justify-between gap-4 px-2 py-5"
                >
                  <span className="min-w-0">
                    <span className="block text-ink">{item.title_bg}</span>
                    <span className="mono mt-2 block text-slate">
                      {formatDate(item.published_at)} · /{item.slug}
                      {!item.title_en && " · без превод"}
                    </span>
                  </span>

                  <span className="mono shrink-0">
                    {item.is_sample && (
                      <span className="mr-3 border border-hairline px-2 py-1 text-slate">
                        примерна
                      </span>
                    )}
                    {item.published ? (
                      <span className="text-signal-deep">публикувана</span>
                    ) : (
                      <span className="text-slate">чернова</span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-h3 text-ink">
            Галерия <span className="mono text-slate">({galleryCount ?? 0})</span>
          </h2>
          <Link href="/admin/galeria" className="btn">
            Управлявай снимките
          </Link>
        </div>
      </section>
    </main>
  );
}
