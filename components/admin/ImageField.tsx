"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { getBrowserSupabase } from "@/lib/supabase-browser";

type Props = {
  label: string;
  value: string | null;
  onChange: (url: string | null) => void;
  hint?: string;
};

const MAX_MB = 8;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

/** Име без кирилица и интервали, за да не чупи адреса в хранилището. */
function safeName(name: string) {
  const dot = name.lastIndexOf(".");
  const ext = (dot > -1 ? name.slice(dot + 1) : "jpg").toLowerCase();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
}

export default function ImageField({ label, value, onChange, hint }: Props) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [over, setOver] = useState(false);

  async function upload(file: File) {
    setError(null);

    if (!ALLOWED.includes(file.type)) {
      setError("Приемам само JPG, PNG, WebP или AVIF.");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Файлът е над ${MAX_MB} MB. Смали го и опитай пак.`);
      return;
    }

    setBusy(true);
    const supabase = getBrowserSupabase();
    const path = safeName(file.name);

    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(path, file, { cacheControl: "31536000", upsert: false });

    if (uploadError) {
      setError("Качването не стана. Провери връзката и опитай пак.");
      setBusy(false);
      return;
    }

    const { data } = supabase.storage.from("gallery").getPublicUrl(path);
    onChange(data.publicUrl);
    setBusy(false);
  }

  return (
    <div>
      <p className="mono text-slate">{label}</p>

      {value ? (
        <div className="mt-2">
          <div className="relative aspect-[16/9] border border-hairline bg-ink">
            <Image
              src={value}
              alt=""
              fill
              sizes="(min-width: 900px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="mono link-underline mt-3"
          >
            Махни снимката
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file) upload(file);
          }}
          className={[
            "mono mt-2 flex min-h-[9rem] cursor-pointer items-center justify-center border border-dashed px-6 text-center",
            over ? "border-signal text-signal-deep" : "border-hairline text-slate",
          ].join(" ")}
        >
          {busy ? "Качвам…" : "Пусни снимка тук или щракни, за да избереш"}
          <input
            id={id}
            type="file"
            accept={ALLOWED.join(",")}
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file);
              e.target.value = "";
            }}
          />
        </label>
      )}

      {error && (
        <p className="mono mt-2 border border-signal px-4 py-2 text-signal-deep">
          {error}
        </p>
      )}
      {hint && !error && <p className="mono mt-2 text-slate">{hint}</p>}
    </div>
  );
}
