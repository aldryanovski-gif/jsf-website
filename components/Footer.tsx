import Image from "next/image";
import Link from "next/link";

import { CONTACT } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionary";
import { href, pageKeys, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Footer({ locale, dict }: Props) {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto grid max-w-site gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-24">
        <div>
          <Link href={href(locale)} aria-label={dict.site.name}>
            <Image
              src="/brand/jsf-horizontalno.svg"
              alt={dict.site.name}
              width={298}
              height={54}
              className="h-12 w-auto"
            />
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">{dict.footer.mission}</p>
        </div>

        <div>
          <h2 className="mono text-paper">{dict.footer.navHeading}</h2>
          <ul className="mt-6 space-y-3">
            {pageKeys.map((key) => (
              <li key={key}>
                <Link
                  href={href(locale, key)}
                  className="transition-colors hover:text-signal-soft"
                >
                  {dict.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mono text-paper">{dict.footer.contactHeading}</h2>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-signal-soft"
              >
                {CONTACT.email}
              </a>
            </li>
            <li>{dict.contact.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-site flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="mono">
            © {new Date().getFullYear()} {dict.site.legalName}. {dict.footer.rights}
          </p>
          <p className="mono text-paper/50">BG / EN</p>
        </div>
      </div>
    </footer>
  );
}
