"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { getBrowserSupabase } from "@/lib/supabase-browser";

export default function ForgottenPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);

    const supabase = getBrowserSupabase();
    await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/nova-parola`,
    });

    // Не издаваме дали имейлът съществува — иначе страницата става
    // начин да се проверява кой има акаунт.
    setSent(true);
    setBusy(false);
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

      <h1 className="mt-10 text-h2">Забравена парола</h1>

      {sent ? (
        <>
          <p className="mt-6 text-slate">
            Ако има акаунт с този имейл, писмото е тръгнало. Връзката вътре води
            към страница, на която избираш нова парола. Виж и в спам.
          </p>
          <p className="mt-8">
            <Link href="/admin/login" className="btn">
              Към входа
            </Link>
          </p>
        </>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <p className="text-slate">
            Пиши имейла си и ще получиш връзка за нова парола.
          </p>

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

          <button type="submit" disabled={busy} className="btn disabled:opacity-60">
            {busy ? "Пращам…" : "Изпрати връзка"}
          </button>
        </form>
      )}

      <p className="mono mt-12 text-slate">
        <Link href="/admin/login" className="link-underline">
          ← Назад към входа
        </Link>
      </p>
    </main>
  );
}
