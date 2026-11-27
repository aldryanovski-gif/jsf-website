import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import {
  defaultLocale,
  isLocale,
  pageKeys,
  pageKeyFromSegment,
  pages,
} from "@/lib/i18n";

/**
 * Езикът е винаги в адреса: /bg/... и /en/...
 * Сегментите на страниците са преведени (/bg/za-nas, /en/about), а вътрешно
 * се пренаписват към една обща папка (app/[locale]/about), за да не дублираме код.
 *
 * Панелът на редакторите (/admin) стои извън тази логика — той е на един език
 * и вместо пренасочване му освежаваме сесията.
 */
function withLocale(request: NextRequest, locale: string) {
  const headers = new Headers(request.headers);
  headers.set("x-locale", locale);
  return headers;
}

/**
 * Държи сесията на редактора жива. Без това токенът изтича и панелът
 * започва да изхвърля при всяко второ презареждане.
 */
async function refreshEditorSession(request: NextRequest) {
  const response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  await supabase.auth.getUser();
  return response;
}

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return refreshEditorSession(request);
  }

  const segments = pathname.split("/").filter(Boolean);

  // Начало: / -> /bg
  if (segments.length === 0) {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  const [first, second, ...rest] = segments;

  // Липсва език в адреса -> добавяме основния.
  if (!isLocale(first)) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url),
    );
  }

  const locale = first;

  // Езикът пътува като заглавка, за да го намери и страницата за 404,
  // която не получава параметрите на маршрута.
  const pass = () =>
    NextResponse.next({ request: { headers: withLocale(request, locale) } });

  if (!second) return pass();

  // Преведен сегмент -> пренаписваме към каноничната папка.
  const key = pageKeyFromSegment(locale, second);
  if (key) {
    if (pages[key][locale] === key) return pass();
    const url = request.nextUrl.clone();
    url.pathname = ["", locale, key, ...rest].join("/");
    return NextResponse.rewrite(url, {
      request: { headers: withLocale(request, locale) },
    });
  }

  // Някой е отворил каноничния сегмент на грешния език
  // (например /bg/about) -> пращаме го на правилния адрес.
  if ((pageKeys as string[]).includes(second)) {
    const url = request.nextUrl.clone();
    url.pathname = [
      "",
      locale,
      pages[second as (typeof pageKeys)[number]][locale],
      ...rest,
    ].join("/");
    return NextResponse.redirect(url);
  }

  return pass();
}

export const config = {
  matcher: ["/((?!_next|brand|visuals|sample|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
