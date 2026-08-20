"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, switchLocalePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";

type Props = {
  locale: Locale;
  labels: Dictionary["langToggle"];
};

/** Двубутонен превключвател БГ | EN, който пази текущата страница. */
export default function LangToggle({ locale, labels }: Props) {
  const pathname = usePathname();

  return (
    <div
      className="mono flex border border-ink"
      role="group"
      aria-label={labels.label}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={switchLocalePath(pathname, code)}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            className={[
              "px-3 py-1.5 transition-colors",
              active
                ? "bg-ink text-paper"
                : "text-ink hover:bg-ink/10",
            ].join(" ")}
          >
            {labels[code]}
          </Link>
        );
      })}
    </div>
  );
}
