import { headers } from "next/headers";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import OpenSquare from "@/components/OpenSquare";
import { getDictionary } from "@/lib/dictionary";
import { defaultLocale, href, isLocale, type Locale } from "@/lib/i18n";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

/**
 * Next хваща непознатите адреси само тук, в корена — затова страницата носи
 * собствени <html> и <body>, вместо да разчита на оформлението на [locale].
 * Езикът идва от заглавката, която proxy.ts слага на всяка заявка.
 */
export default async function NotFound() {
  const value = (await headers()).get("x-locale") ?? "";
  const locale: Locale = isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${manrope.variable} ${plexMono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header
          locale={locale}
          siteName={dict.site.name}
          nav={dict.nav}
          langToggle={dict.langToggle}
        />

        <main id="main" className="flex-1">
          <section className="relative overflow-hidden">
            <OpenSquare className="pointer-events-none absolute -right-24 top-0 w-[420px] text-ink opacity-[0.08]" />

            <div className="relative mx-auto max-w-site px-4 py-28 sm:px-6 lg:px-8 lg:py-40">
              <p className="mono text-signal-deep">404</p>
              <h1 className="mt-4 text-h2">{dict.common.notFoundTitle}</h1>
              <p className="mt-8 max-w-[560px] text-lead">
                {dict.common.notFoundText}
              </p>
              <p className="mt-12">
                <Link href={href(locale)} className="btn">
                  {dict.common.backHome}
                </Link>
              </p>
            </div>
          </section>
        </main>

        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
