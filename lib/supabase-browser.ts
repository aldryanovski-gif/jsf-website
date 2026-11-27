"use client";

import { createBrowserClient } from "@supabase/ssr";

/** Клиент за формите в панела — ползва същата сесия от бисквитките. */
export function getBrowserSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
