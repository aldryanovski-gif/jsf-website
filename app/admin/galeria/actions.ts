"use server";

import { revalidatePath } from "next/cache";

import { getEditor, getServerSupabase } from "@/lib/supabase-server";

export type GalleryInput = {
  id?: string;
  image_url: string;
  caption_bg: string;
  caption_en: string;
  sort_order: number;
  published: boolean;
};

export type Result = { ok: true } | { ok: false; error: string };

function refreshSite() {
  revalidatePath("/", "layout");
}

export async function saveImage(input: GalleryInput): Promise<Result> {
  const editor = await getEditor();
  if (!editor) return { ok: false, error: "Сесията изтече. Влез отново." };
  if (!input.image_url) return { ok: false, error: "Няма снимка." };
  if (!input.caption_bg.trim())
    return { ok: false, error: "Българският надпис е задължителен — ползва се и от екранните четци." };

  const supabase = await getServerSupabase();
  const row = {
    image_url: input.image_url,
    caption_bg: input.caption_bg.trim(),
    caption_en: input.caption_en.trim() || null,
    sort_order: input.sort_order,
    published: input.published,
  };

  const { error } = input.id
    ? await supabase.from("gallery").update(row).eq("id", input.id)
    : await supabase.from("gallery").insert(row);

  if (error) return { ok: false, error: `Базата отказа записа: ${error.message}` };

  refreshSite();
  return { ok: true };
}

export async function deleteImage(id: string): Promise<Result> {
  const editor = await getEditor();
  if (!editor) return { ok: false, error: "Сесията изтече. Влез отново." };

  const supabase = await getServerSupabase();
  const { error } = await supabase.from("gallery").delete().eq("id", id);

  if (error) return { ok: false, error: `Базата отказа изтриването: ${error.message}` };

  refreshSite();
  return { ok: true };
}
