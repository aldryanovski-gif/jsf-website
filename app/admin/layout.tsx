import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";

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

export const metadata: Metadata = {
  title: "Панел — Площад журналист",
  // Панелът няма работа в търсачките.
  robots: { index: false, follow: false },
};

/**
 * Панелът е отделен корен: собствени <html> и <body>, без хедъра и футъра на
 * сайта. На един език е — редакторите са български.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bg" className={`${manrope.variable} ${plexMono.variable}`}>
      <body className="min-h-screen bg-paper">{children}</body>
    </html>
  );
}
