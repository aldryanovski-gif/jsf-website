import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import NewsForm from "@/components/admin/NewsForm";
import SampleBadge from "@/components/SampleBadge";
import { getEditor, getServerSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditNewsPage({ params }: Props) {
  const { id } = await params;

  const editor = await getEditor();
  if (!editor) redirect("/admin/login");

  const supabase = await getServerSupabase();
  const { data } = await supabase
    .from("news")
    .select(
      "id,slug,title_bg,title_en,excerpt_bg,excerpt_en,body_bg,body_en,cover_url,published,published_at,is_sample",
    )
    .eq("id", id)
    .maybeSingle();

  if (!data) notFound();

  const row = data as {
    id: string;
    slug: string;
    title_bg: string;
    title_en: string | null;
    excerpt_bg: string | null;
    excerpt_en: string | null;
    body_bg: string | null;
    body_en: string | null;
    cover_url: string | null;
    published: boolean;
    published_at: string;
    is_sample: boolean | null;
  };

  return (
    <main className="mx-auto max-w-site px-6 py-12 lg:py-16">
      <header className="border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-4">
          <p className="mono text-signal-deep">Редактиране</p>
          {row.is_sample && <SampleBadge label="примерно съдържание" />}
          <span className="mono text-slate">
            {row.published ? "публикувана" : "чернова"}
          </span>
        </div>
        <h1 className="mt-3 text-h2">{row.title_bg}</h1>
        <p className="mono mt-4 text-slate">
          <Link href="/admin" className="link-underline">
            ← Назад към списъка
          </Link>
        </p>
      </header>

      <div className="mt-12">
        <NewsForm
          initial={{
            id: row.id,
            slug: row.slug,
            title_bg: row.title_bg,
            title_en: row.title_en ?? "",
            excerpt_bg: row.excerpt_bg ?? "",
            excerpt_en: row.excerpt_en ?? "",
            body_bg: row.body_bg ?? "",
            body_en: row.body_en ?? "",
            cover_url: row.cover_url,
            published: row.published,
            published_at: row.published_at,
          }}
        />
      </div>
    </main>
  );
}
