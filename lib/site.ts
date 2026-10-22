/** Данни за фондацията, които се повтарят из целия сайт. */
export const CONTACT = {
  email: "info@journalistsquare.com",
  address: "София, България",
} as const;

/** Основният адрес на сайта — ползва се за canonical, OG и sitemap. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://journalistsquare.com";
