"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getBrowserSupabase } from "@/lib/supabase-browser";

type Status = "проверка" | "готова" | "невалидна" | "записана";

/**
 * Тук се стига от поканата или от „забравена парола“. Supabase връща
 * еднократен код в адреса, разменя го за сесия, и чак тогава позволява
 * паролата да се смени.
 */
export default function NewPasswordPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("проверка");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = getBrowserSupabase();

    async function openSession() {
      // Нов формат: ?code=... — разменя се за сесия.
      const code = new URLSearchParams(window.location.search).get("code");
      if (code) {
        const { error: exchangeError } =
          await supabase.auth.exchangeCodeForSession(code);
        setStatus(exchangeError ? "невалидна" : "готова");
        return;
      }

      // Стар формат: токените идват след # в адреса.
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = hash.get("access_token");
      const refreshToken = hash.get("refresh_token");
      if (accessToken && refreshToken) {
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        setStatus(sessionError ? "невалидна" : "готова");
        return;
      }

      // Без код — може вече да има отворена сесия (смяна от самия панел).
      const { data } = await supabase.auth.getUser();
      setStatus(data.user ? "готова" : "невалидна");
    }

    openSession();
  }, []);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (password.length < 10) {
      setError("Паролата трябва да е поне 10 знака.");
      return;
    }
    if (password !== repeat) {
      setError("Двете полета не съвпадат.");
      return;
    }

    setBusy(true);
    const supabase = getBrowserSupabase();
    const { error: updateError } = await supabase.auth.updateUser({ password });

    if (updateError) {
      setError("Паролата не беше записана. Опитайте пак или поискайте нова връзка.");
      setBusy(false);
      return;
    }

    setStatus("записана");
    setBusy(false);
    setTimeout(() => {
      router.replace("/admin");
      router.refresh();
    }, 1500);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-[420px] flex-col justify-center px-6 py-16">
      <Image
        src="/brand/jsf-kompaktno-s-fon.svg"
        alt="Площад журналист"
        width={238}
        height={56}
        className="h-11 w-auto"
      />

      <h1 className="mt-10 text-h2">Избери парола</h1>

      {status === "проверка" && (
        <p className="mono mt-6 text-slate">Проверявам връзката…</p>
      )}

      {status === "невалидна" && (
        <>
          <p className="mt-6 text-slate">
            Връзката е изтекла или вече е използвана. Поискай нова от страницата
            за вход.
          </p>
          <p className="mt-8">
            <Link href="/admin/login" className="btn">
              Към входа
            </Link>
          </p>
        </>
      )}

      {status === "записана" && (
        <p className="mt-6 text-lead text-ink">
          Готово. Влизам в панела…
        </p>
      )}

      {status === "готова" && (
        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <p className="text-slate">
            Избери парола, която ползваш само тук. Поне 10 знака.
          </p>

          <div>
            <label htmlFor="password" className="mono block text-slate">
              Нова парола
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
            />
          </div>

          <div>
            <label htmlFor="repeat" className="mono block text-slate">
              Повтори паролата
            </label>
            <input
              id="repeat"
              type="password"
              required
              autoComplete="new-password"
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
              className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
            />
          </div>

          {error && (
            <p className="mono border border-signal px-4 py-3 text-signal-deep">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn disabled:opacity-60">
            {busy ? "Записвам…" : "Запази паролата"}
          </button>
        </form>
      )}
    </main>
  );
}
