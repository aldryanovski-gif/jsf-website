import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Клиент за сървърни компоненти и действия, който носи сесията на редактора
 * през бисквитките. Публичните страници не го ползват — те четат с
 * обикновения клиент от lib/supabase.ts.
 */
export async function getServerSupabase() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // В сървърен компонент записването на бисквитки хвърля — сесията
            // се освежава в proxy.ts, затова тук мълчим.
          }
        },
      },
    },
  );
}

/** Влезлият редактор, или null. */
export async function getEditor() {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user;
}
