import Link from "next/link";
import { redirect } from "next/navigation";

import NewsForm from "@/components/admin/NewsForm";
import { getEditor } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function NewNewsPage() {
  const editor = await getEditor();
  if (!editor) redirect("/admin/login");

  return (
    <main className="mx-auto max-w-site px-6 py-12 lg:py-16">
      <header className="border-b border-hairline pb-8">
        <p className="mono text-signal-deep">Нова новина</p>
        <h1 className="mt-3 text-h2">Напиши новина</h1>
        <p className="mono mt-4 text-slate">
          <Link href="/admin" className="link-underline">
            ← Назад към списъка
          </Link>
        </p>
      </header>

      <div className="mt-12">
        <NewsForm />
      </div>
    </main>
  );
}
