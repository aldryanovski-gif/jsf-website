"use server";

import { revalidatePath } from "next/cache";

import { getEditor, getServerSupabase } from "@/lib/supabase-server";

export type NewsInput = {
  id?: string;
  slug: string;
  title_bg: string;
  title_en: string;
  excerpt_bg: string;
  excerpt_en: string;
  body_bg: string;
  body_en: string;
  cover_url: string | null;
  published: boolean;
  published_at: string;
};

export type SaveResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

/** Публичните страници се прекешират, затова ги опресняваме след запис. */
function refreshSite() {
  revalidatePath("/", "layout");
}

function validate(input: NewsInput): string | null {
  if (!input.title_bg.trim()) return "Българското заглавие е задължително.";
  if (!input.slug.trim()) return "Адресът е задължителен.";
  if (!/^[a-z0-9-]+$/.test(input.slug))
    return "Адресът може да съдържа само малки латински букви, цифри и тирета.";
  if (!input.published_at) return "Датата е задължителна.";
  return null;
}

export async function saveNews(input: NewsInput): Promise<SaveResult> {
  const editor = await getEditor();
  if (!editor) return { ok: false, error: "Сесията изтече. Влез отново." };

  const problem = validate(input);
  if (problem) return { ok: false, error: problem };

  const supabase = await getServerSupabase();
  const row = {
    slug: input.slug.trim(),
    title_bg: input.title_bg.trim(),
    title_en: input.title_en.trim(),
    excerpt_bg: input.excerpt_bg.trim() || null,
    excerpt_en: input.excerpt_en.trim() || null,
    body_bg: input.body_bg.trim() || null,
    body_en: input.body_en.trim() || null,
    cover_url: input.cover_url,
    published: input.published,
    published_at: input.published_at,
  };

  const query = input.id
    ? supabase.from("news").update(row).eq("id", input.id).select("id").single()
    : supabase.from("news").insert(row).select("id").single();

  const { data, error } = await query;

  if (error) {
    if (error.code === "23505") {
      return { ok: false, error: "Вече има новина с този адрес. Смени го." };
    }
    return { ok: false, error: `Базата отказа записа: ${error.message}` };
  }

  refreshSite();
  return { ok: true, id: (data as { id: string }).id };
}

export async function deleteNews(id: string): Promise<SaveResult> {
  const editor = await getEditor();
  if (!editor) return { ok: false, error: "Сесията изтече. Влез отново." };

  const supabase = await getServerSupabase();
  const { error } = await supabase.from("news").delete().eq("id", id);

  if (error) return { ok: false, error: `Базата отказа изтриването: ${error.message}` };

  refreshSite();
  return { ok: true, id };
}
