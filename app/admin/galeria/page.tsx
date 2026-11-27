import Link from "next/link";
import { redirect } from "next/navigation";

import GalleryManager, { type GalleryRow } from "@/components/admin/GalleryManager";
import { getEditor, getServerSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const editor = await getEditor();
  if (!editor) redirect("/admin/login");

  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("gallery")
    .select("id,image_url,caption_bg,caption_en,sort_order,published")
    .order("sort_order", { ascending: true });

  return (
    <main className="mx-auto max-w-site px-6 py-12 lg:py-16">
      <header className="border-b border-hairline pb-8">
        <p className="mono text-signal-deep">Галерия</p>
        <h1 className="mt-3 text-h2">Снимки</h1>
        <p className="mono mt-4 text-slate">
          <Link href="/admin" className="link-underline">
            ← Назад към списъка
          </Link>
        </p>
      </header>

      {error && (
        <p className="mono mt-8 border border-signal px-4 py-3 text-signal-deep">
          Базата върна грешка: {error.message}
        </p>
      )}

      <div className="mt-12">
        <GalleryManager rows={(data ?? []) as GalleryRow[]} />
      </div>
    </main>
  );
}
