"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { getBrowserSupabase } from "@/lib/supabase-browser";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const supabase = getBrowserSupabase();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      // Не издаваме кое от двете е сгрешено.
      setError("Грешен имейл или парола.");
      setBusy(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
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

      <h1 className="mt-10 text-h2">Вход за редактори</h1>
      <p className="mt-4 text-slate">
        Акаунтите се създават от администратора. Няма регистрация.
      </p>

      <form onSubmit={onSubmit} className="mt-10 space-y-6">
        <div>
          <label htmlFor="email" className="mono block text-slate">
            Имейл
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
          />
        </div>

        <div>
          <label htmlFor="password" className="mono block text-slate">
            Парола
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-ink bg-card px-4 py-3 text-ink"
          />
        </div>

        {error && (
          <p className="mono border border-signal px-4 py-3 text-signal-deep">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className="btn disabled:opacity-60">
          {busy ? "Влизане…" : "Влез"}
        </button>
      </form>

      <p className="mono mt-8">
        <Link href="/admin/zabravena-parola" className="link-underline">
          Забравена парола
        </Link>
      </p>

      <p className="mono mt-12 text-slate">
        <Link href="/bg" className="link-underline">
          ← Към сайта
        </Link>
      </p>
    </main>
  );
}
