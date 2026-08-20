"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import LangToggle from "@/components/LangToggle";
import type { Dictionary } from "@/lib/dictionary";
import { href, pageKeys, type Locale } from "@/lib/i18n";

/**
 * Хедърът е клиентски компонент, затова получава само каквото ползва.
 * Ако му подадем целия речник, React сериализира всичките текстове на
 * сайта в HTML-а на всяка страница.
 */
type Props = {
  locale: Locale;
  siteName: string;
  nav: Dictionary["nav"];
  langToggle: Dictionary["langToggle"];
};

export default function Header({ locale, siteName, nav, langToggle }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = pageKeys.map((key) => ({
    key,
    label: nav[key],
    url: href(locale, key),
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/85 backdrop-blur-md">
      <a
        href="#main"
        className="mono sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {nav.skipToContent}
      </a>

      <div className="mx-auto flex h-20 max-w-site items-center justify-between gap-6 px-4 sm:px-6 lg:h-24 lg:px-8">
        <Link href={href(locale)} aria-label={siteName} className="shrink-0">
          <Image
            src="/brand/jsf-kompaktno-s-fon.svg"
            alt={siteName}
            width={238}
            height={56}
            className="h-9 w-auto sm:h-11 lg:h-14"
          />
        </Link>

        <nav aria-label={nav.menu} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.url}
                  data-active={pathname.startsWith(link.url) ? "true" : "false"}
                  className="nav-link text-[0.95rem] font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle locale={locale} labels={langToggle} />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-10 w-10 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
          >
            <span className="sr-only">{open ? nav.close : nav.menu}</span>
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <path d="M4 4 L16 16" />
                  <path d="M16 4 L4 16" />
                </>
              ) : (
                <>
                  <path d="M2 5 H18" />
                  <path d="M2 10 H18" />
                  <path d="M2 15 H18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={nav.menu}
          className="border-t border-hairline bg-paper lg:hidden"
        >
          <ul className="mx-auto max-w-site px-4 py-2 sm:px-6">
            {links.map((link) => (
              <li key={link.key} className="border-b border-hairline last:border-b-0">
                <Link
                  href={link.url}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg font-bold text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
