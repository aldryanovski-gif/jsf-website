import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

import "../globals.css";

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

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.site.name,
      template: dict.site.titleTemplate,
    },
    description: dict.site.tagline,
    icons: {
      icon: [
        { url: "/brand/jsf-favicon.svg", type: "image/svg+xml" },
        { url: "/brand/jsf-favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/jsf-favicon-16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/brand/jsf-favicon-180.png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      siteName: dict.site.name,
      locale: locale === "bg" ? "bg_BG" : "en_GB",
      images: [{ url: "/brand/og-image-1200x630.png", width: 1200, height: 630 }],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${manrope.variable} ${plexMono.variable}`}>
      <head>
        {/* Без JavaScript секциите трябва да се виждат веднага, а не да останат скрити. */}
        <noscript>
          <style>{`.reveal { opacity: 1; transform: none; }`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <Header
          locale={locale}
          siteName={dict.site.name}
          nav={dict.nav}
          langToggle={dict.langToggle}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
