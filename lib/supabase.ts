import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

/**
 * Връща клиента само ако средата е настроена. Докато Supabase го няма,
 * сайтът работи с примерните данни от lib/content.ts вместо да се счупи.
 * Ползва се само anon ключът и само за четене — писането е в Supabase Studio.
 */
export function getSupabase(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  client ??= createClient(url, anonKey, {
    auth: { persistSession: false },
  });
  return client;
}

export const isSupabaseConfigured = Boolean(url && anonKey);
