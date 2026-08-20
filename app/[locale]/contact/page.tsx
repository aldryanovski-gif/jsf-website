import type { Metadata } from "next";

import OpenSquare from "@/components/OpenSquare";
import Reveal from "@/components/Reveal";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  return {
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: alternates(active, "contact"),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  const t = dict.contact;

  return (
    <>
      <section className="relative overflow-hidden">
        <OpenSquare className="pointer-events-none absolute -right-32 -top-16 w-[460px] text-ink opacity-[0.08]" />

        <div className="relative mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="mono text-signal-deep">{t.label}</p>
          <h1 className="mt-4 text-h2">{t.heading}</h1>
          <p className="mt-8 max-w-[680px] text-lead">{t.lead}</p>

          <dl className="mt-16 grid max-w-[760px] gap-12 sm:grid-cols-2">
            <div>
              <dt className="mono text-slate">{t.emailLabel}</dt>
              <dd className="mt-4">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="link-underline text-h3"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono text-slate">{t.addressLabel}</dt>
              <dd className="mt-4 text-h3 text-ink">{t.address}</dd>
            </div>
          </dl>

          <p className="mt-16">
            <a href={`mailto:${CONTACT.email}`} className="btn">
              {t.writeCta}
            </a>
          </p>
        </div>
      </section>

      <Reveal as="section" className="border-t border-hairline">
        <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 mid:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2">{t.pressHeading}</h2>
            <p className="max-w-[680px] text-lead">{t.pressText}</p>
          </div>
        </div>
      </Reveal>
    </>
  );
}
